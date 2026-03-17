/**
 * Campaign Runner
 *
 * Orchestrates generation for a campaign:
 *   1. Reads pre-saved prompts from prompts/{campaign}/{lane}/{postId}-a.md
 *      (Prompts are written by Claude Code in the conversation — no API key needed)
 *   2. Generates 2 image variants per post via Gemini
 *   3. Saves images + session state after each image
 *
 * Workflow:
 *   1. Ask Claude Code to generate prompts → saved to prompts/{campaign}/{lane}/
 *   2. node run.js --campaign week1 --lane jay
 *   3. Only GEMINI_API_KEY needed
 */

import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { generateImage } from '../ai/generate.js';
import { loadCampaign } from './content-loader.js';

/**
 * Extract the style anchor (2-line opening) from a style file.
 * Reads between <!-- STYLE ANCHOR START --> and <!-- STYLE ANCHOR END --> markers.
 */
function extractStyleAnchor(styleFile) {
  const content = readFileSync(styleFile, 'utf8');
  const match = content.match(/<!-- STYLE ANCHOR START -->([\s\S]*?)<!-- STYLE ANCHOR END -->/);
  if (!match) throw new Error(`No <!-- STYLE ANCHOR START/END --> markers in: ${styleFile}`);
  return match[1].trim();
}

/**
 * Extract the injectable style rules block from a style file.
 * Reads between <!-- STYLE RULES START --> and <!-- STYLE RULES END --> markers.
 */
function extractStyleRules(styleFile) {
  const content = readFileSync(styleFile, 'utf8');
  const match = content.match(/<!-- STYLE RULES START -->([\s\S]*?)<!-- STYLE RULES END -->/);
  if (!match) throw new Error(`No <!-- STYLE RULES START/END --> markers in: ${styleFile}`);
  return match[1].trim();
}

/**
 * Assemble the full Gemini prompt:
 *   [style anchor]
 *   [concept]
 *   [style rules]
 */
function assemblePrompt({ concept, styleAnchor, styleRules }) {
  return `${styleAnchor}\n\n${concept}\n\n${styleRules}`;
}

const ROOT = new URL('..', import.meta.url).pathname;
const SESSION_FILE = resolve(ROOT, 'sessions/active_session.json');

function saveSession(session) {
  mkdirSync(resolve(ROOT, 'sessions'), { recursive: true });
  writeFileSync(SESSION_FILE, JSON.stringify(session, null, 2));
}

function loadSession() {
  if (existsSync(SESSION_FILE)) {
    try {
      return JSON.parse(readFileSync(SESSION_FILE, 'utf8'));
    } catch {
      return null;
    }
  }
  return null;
}

function outDir(campaign, lane) {
  const base = resolve(ROOT, 'generated', campaign, lane);
  mkdirSync(base, { recursive: true });
  let run = 1;
  while (existsSync(resolve(base, `run-${run}`))) run++;
  const dir = resolve(base, `run-${run}`);
  mkdirSync(dir, { recursive: true });
  return { dir, run };
}

/**
 * Run a full campaign.
 *
 * @param {Object} params
 * @param {string} params.campaign - e.g. 'week1'
 * @param {string} params.lane - e.g. 'jay'
 * @param {boolean} [params.resume] - Resume from saved session
 * @param {number} [params.variants] - Number of image variants per post (default: 2)
 */
export async function runCampaign({ campaign, lane, resume = false, variants = 2 }) {
  const posts = loadCampaign(campaign, lane);
  const sessionId = `${campaign}-${lane}-${Date.now()}`;

  // Load existing session for resume
  const existingSession = resume ? loadSession() : null;
  const completedKeys = new Set(existingSession?.completed || []);

  if (resume && existingSession) {
    console.log(`Resuming session: ${existingSession.sessionId}`);
    console.log(`Already completed: ${completedKeys.size} images\n`);
  }

  const session = {
    sessionId: existingSession?.sessionId || sessionId,
    campaign,
    lane,
    startedAt: existingSession?.startedAt || new Date().toISOString(),
    completedAt: null,
    completed: [...completedKeys],
    errors: existingSession?.errors || [],
    totalPosts: posts.length,
    totalImages: posts.length * variants,
  };

  saveSession(session);

  const { dir: out, run } = outDir(campaign, lane);
  console.log(`  Output: generated/${campaign}/${lane}/run-${run}/\n`);
  let generated = 0;

  for (const content of posts) {
    const postId = content.postId;

    console.log(`\n━━━ ${postId} (${content.date}): "${content.title}" ━━━`);

    // Pre-check: at least the -a prompt must exist
    const basePromptFile = resolve(ROOT, 'prompts', campaign, lane, `${postId}-a.md`);
    if (!existsSync(basePromptFile)) {
      console.error(`  ✗ No prompt file found: prompts/${campaign}/${lane}/${postId}-a.md`);
      console.error(`    Ask Claude Code to generate prompts for this campaign first.`);
      session.errors.push({ postId, step: 'prompt', error: 'No prompt file found' });
      saveSession(session);
      continue;
    }

    // Inject style rules from the style file
    const styleName = content.style || 'stitchflow-social';
    const styleFile = resolve(ROOT, 'styles', `${styleName}.md`);
    const styleAnchor = extractStyleAnchor(styleFile);
    const styleRules = extractStyleRules(styleFile);

    // Generate variants — each variant loads its own prompt file
    const variantLabels = ['a', 'b', 'c', 'd'].slice(0, variants);

    for (const v of variantLabels) {
      const imageKey = `${postId}-${v}`;
      if (completedKeys.has(imageKey)) {
        console.log(`  ${imageKey}.png already done, skipping...`);
        continue;
      }

      // Load variant-specific prompt, fall back to -a if not found
      const variantPromptFile = resolve(ROOT, 'prompts', campaign, lane, `${postId}-${v}.md`);
      const activePromptFile = existsSync(variantPromptFile) ? variantPromptFile : basePromptFile;
      const raw = readFileSync(activePromptFile, 'utf8');
      const usedPrompt = activePromptFile === variantPromptFile ? `${postId}-${v}.md` : `${postId}-a.md (fallback)`;

      // Parse optional logos: metadata line — load PNGs to pass as referenceImages
      const logosMatch = raw.match(/^logos:\s*(.+)$/m);
      let referenceImages;
      if (logosMatch) {
        const logoNames = logosMatch[1].split(',').map(s => s.trim());
        referenceImages = logoNames
          .map(name => {
            const p = resolve(ROOT, 'assets/logos', `logo-${name}.png`);
            if (existsSync(p)) return readFileSync(p);
            console.warn(`  Logo not found: logo-${name}.png`);
            return null;
          })
          .filter(Boolean);
        if (referenceImages.length) console.log(`  Loaded ${referenceImages.length} logo(s): ${logoNames.join(', ')}`);
      }

      const concept = raw
        .replace(/^# Prompt:[^\n]*\n\n?/, '')
        .replace(/^logos:[^\n]*\n?/m, '')
        .trim();

      const prompt = assemblePrompt({ concept, styleAnchor, styleRules });

      // Save assembled prompt for verification
      const assembledDir = resolve(ROOT, 'prompts', campaign, lane);
      mkdirSync(assembledDir, { recursive: true });
      writeFileSync(resolve(assembledDir, `${postId}-${v}-assembled.md`), `# Assembled Prompt: ${postId}-${v}\n\n${prompt}\n`);

      console.log(`  ${imageKey}: ${usedPrompt} → ${concept.length} chars → Assembled: ${prompt.length} chars`);
      console.log(`  Generating ${imageKey}...`);

      let attempt = 0;
      const maxAttempts = 5;
      let success = false;

      while (attempt < maxAttempts && !success) {
        try {
          const buffer = await generateImage({ prompt, referenceImages });

          const filename = `${imageKey}.png`;
          writeFileSync(resolve(out, filename), buffer);
          console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);

          session.completed.push(imageKey);
          saveSession(session);
          generated++;
          success = true;
        } catch (err) {
          attempt++;
          const retryable = err.message?.includes('503') || err.message?.includes('429') || err.message?.includes('500');

          if (retryable && attempt < maxAttempts) {
            const wait = Math.pow(2, attempt) * 1000;
            console.log(`  Retry ${attempt}/${maxAttempts} in ${wait / 1000}s...`);
            await new Promise(r => setTimeout(r, wait));
          } else {
            console.error(`  ✗ ${imageKey} failed: ${err.message}`);
            session.errors.push({ postId, variant: v, attempt, error: err.message });
            saveSession(session);
            break;
          }
        }
      }
    }
  }

  session.completedAt = new Date().toISOString();
  saveSession(session);

  const errorCount = session.errors.length;
  console.log(`\nDone! ${generated} images in generated/${campaign}/${lane}/run-${run}/`);
  if (errorCount > 0) {
    console.log(`${errorCount} error(s) — check sessions/active_session.json`);
  }
  console.log(`Next: Review images, pick winner per post`);

  return session;
}
