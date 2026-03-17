/**
 * Prompt Engine — Claude Opus 4.6
 *
 * Reads style + reference files at runtime and uses Claude Opus to synthesize
 * them into a creative, scene-written image prompt for Gemini.
 *
 * This is the quality bottleneck. Never hardcode prompts in scripts.
 *
 * Usage:
 *   import { buildPrompt } from './prompt-engine.js';
 *   const prompt = await buildPrompt({ content, styleName: 'stitchflow-social', lane: 'jay' });
 */

import Anthropic from '@anthropic-ai/sdk';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const ROOT = new URL('..', import.meta.url).pathname;

function read(relativePath) {
  return readFileSync(resolve(ROOT, relativePath), 'utf8');
}

/**
 * Extract the canonical prompt template from a style file.
 * Looks for <!-- CANONICAL TEMPLATE START --> / <!-- CANONICAL TEMPLATE END --> markers.
 * Falls back to the full file if markers not found.
 */
function extractTemplate(styleContent) {
  const start = styleContent.indexOf('<!-- CANONICAL TEMPLATE START -->');
  const end = styleContent.indexOf('<!-- CANONICAL TEMPLATE END -->');
  if (start !== -1 && end !== -1) {
    return styleContent.slice(start + '<!-- CANONICAL TEMPLATE START -->'.length, end).trim();
  }
  return styleContent;
}

/**
 * Build the meta-prompt that asks Claude Opus to write the image generation prompt.
 */
function buildMetaPrompt({ content, styleTemplate, hooks, composition, knowledge, rules, lane }) {
  const laneContext = {
    jay: 'Jay Lane is a CEO writing thought leadership about AI and IT operations. His posts are conceptual and data-driven — abstract metaphors, salary data, industry trends. NO product screenshots, NO Stitchflow branding.',
    jayanth: 'Jayanth is a co-founder. Bold, punchy content. High-contrast comparisons, dramatic before/after. Direct and confident.',
    shankar: 'Shankar is the CTO. Technical authority. Architecture flows, data structures, technical diagrams. Clean, precise, not cluttered.',
    valli: 'Valli is in Marketing. Field intelligence from talking to customers. Quote cards, conversational scenes, warm and approachable. Objects and text.',
    company: 'Company lane. Product-forward. Stitchflow product UI mockups, before/after with real evidence, outcomes visible.',
  };

  return `You are writing an image generation prompt for a LinkedIn marketing image.

Your output will be sent directly to an AI image generation model (Gemini). Write ONLY the final prompt — no explanation, no preamble, no "here is the prompt".

---

## LANE CONTEXT

${laneContext[lane] || `Lane: ${lane}`}

---

## CONTENT TO VISUALIZE

${typeof content === 'string' ? content : JSON.stringify(content, null, 2)}

---

## VISUAL RULES (follow exactly)

${rules}

---

## HOOK STRATEGIES (identify mechanism first)

${hooks}

---

## COMPOSITION PRINCIPLES

${composition}

---

## PRODUCT KNOWLEDGE (exact stats and app names — never invent data)

${knowledge}

---

## CANONICAL PROMPT FORMAT (use this structure)

${styleTemplate}

---

## YOUR TASK

1. Identify the hook mechanism for this content (contradiction, specificity, timeframe, POV, insider secret, self-awareness, anti-hook)
2. Choose the visual format that best carries this hook (object metaphor, data viz, product UI mockup, flow diagram, single stat hero, diverging paths, etc.)
3. Find the specific physical object or scene that makes the abstract idea concrete and visual
4. Write the prompt following the canonical format above

The prompt must:
- Be a SCENE DESCRIPTION, not a layout spec. Write spatially, like a film director's shot notes.
- Have ONE dominant element, 30-50% empty canvas, maximum 3 visual elements
- Use EXACT hex colors (never just "blue" or "green")
- Default background: warm cream (#f7f5f2). Text color: warm brown (#2d201d).
- Specify "outlines on illustration objects only — NEVER on text elements"
- Include "Text has no outlines, no strokes, no shadows" explicitly
- Only include data/numbers that appear in the source content — never invent values
- NOT use structural labels (COMPOSITION:, CARD 1:, PANEL A:) — they leak into the image
- NOT use forbidden metaphors (iceberg, puzzle pieces, lightbulbs, shields, gears, handshakes)

Write ONLY the prompt. Nothing else.`;
}

/**
 * Build a high-quality image generation prompt using Claude Opus 4.6.
 *
 * @param {Object} params
 * @param {string|Object} params.content - Post content (string or structured object with title, hook, keyStats, body)
 * @param {string} params.styleName - Style file name without extension (e.g. 'stitchflow-social')
 * @param {string} params.lane - Lane name: 'jay', 'jayanth', 'shankar', 'valli', 'company'
 * @returns {Promise<string>} Image generation prompt ready to send to Gemini
 */
export async function buildPrompt({ content, styleName, lane }) {
  const styleContent = read(`styles/${styleName}.md`);
  const styleTemplate = extractTemplate(styleContent);
  const hooks = read('references/hook-strategies.md');
  const composition = read('references/composition-principles.md');
  const knowledge = read('references/stitchflow-knowledge.md');
  const rules = read('references/rules-distilled.md');

  const metaPrompt = buildMetaPrompt({ content, styleTemplate, hooks, composition, knowledge, rules, lane });

  const model = process.env.PROMPT_MODEL || 'claude-opus-4-6';
  const client = new Anthropic();

  const response = await client.messages.create({
    model,
    max_tokens: 1500,
    messages: [{ role: 'user', content: metaPrompt }],
  });

  const prompt = response.content[0].text.trim();
  console.log(`  Prompt built by ${model} (${prompt.length} chars)`);
  return prompt;
}
