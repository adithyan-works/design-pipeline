import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { concepts } from './company-concepts.js';

const OUT = 'generated/week1/company';
mkdirSync(OUT, { recursive: true });

const PROMPT_DIR = 'prompts/week1/company';

const STYLE_LIGHT = `Background: warm cream (#f7f5f2) fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly darker warm beige (#ede8e2) — barely visible texture.

Style: Premium SaaS editorial. Flat illustration with warm brown (#2d201d) outlines on all objects. Flat fills — no gradients, no drop shadows, no 3D effects. Objects feel grounded and present. White (#ffffff) for any card or panel fills.

Typography: Geist only. Warm brown (#2d201d) for all text. Bold sentence case headlines only. No ALL CAPS.

Colors: warm brown (#2d201d) text plus accents — blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). Accents on objects and data only.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, drop shadows, 3D effects, rounded corner frames, circuit patterns, puzzle pieces, lightbulbs, shields, icebergs.`;

const STYLE_DARK = `Background: deep warm brown (#1e1614) fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly lighter warm brown (#2a2220) — barely visible texture.

Style: Premium SaaS editorial. Flat illustration with warm brown (#2d201d) outlines on all objects. Flat fills — no gradients, no drop shadows, no 3D effects. Objects feel grounded and present. White (#ffffff) for any card or panel fills.

Typography: Geist only. Warm cream (#f7f5f2) for all text. Bold sentence case headlines only. No ALL CAPS.

Colors: warm cream (#f7f5f2) text plus accents — blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). Accents on objects and data only.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, drop shadows, 3D effects, rounded corner frames, circuit patterns, puzzle pieces, lightbulbs, shields, icebergs.`;

function getStyleBlock(background) {
  return background.includes('#1e1614') ? STYLE_DARK : STYLE_LIGHT;
}

function readSelection(postId) {
  const filepath = `${PROMPT_DIR}/${postId}.md`;
  try {
    const content = readFileSync(filepath, 'utf-8');
    const match = content.match(/^SELECTED:\s*([ABC])/im);
    if (!match) { console.warn(`  ⚠ No SELECTED: A/B/C found in ${filepath}`); return null; }
    return match[1].toLowerCase();
  } catch {
    console.error(`  ✗ Could not read ${filepath} — run concept-week1-company.js first`);
    return null;
  }
}

function buildPrompt(postId, selectedKey) {
  const data = concepts[postId];
  if (!data) { console.error(`  ✗ No concept data for ${postId}`); return null; }
  const opt = data.options[selectedKey];
  if (!opt) { console.error(`  ✗ No option "${selectedKey}" in ${postId}`); return null; }

  const style = getStyleBlock(opt.background);
  const headlineLine = `Headline at top: ${opt.headline}.`;
  const supportingLine = opt.supporting ? `\nOne supporting line below: ${opt.supporting}.` : '';

  return `A premium editorial marketing image for LinkedIn (landscape 16:9).

${opt.scene}

${opt.argument}

${headlineLine}${supportingLine}

${style}`;
}

const posts = [
  { id: 'post-70', date: '2026-02-24', title: '42% scrapped AI + context problem' },
  { id: 'post-71', date: '2026-02-25', title: 'SCIM tax with specific examples' },
  { id: 'post-72', date: '2026-02-26', title: 'Buy vs build with Stitchflow positioning' },
  { id: 'post-73', date: '2026-02-27', title: 'Admin console IS the API (3 app examples)' },
];

async function main() {
  console.log('Week 1 — Company Lane (Stitchflow) — Curated Route (selected concepts)');
  console.log('Style: stitchflow-social (scene-writing, objects only, cream/dark)');
  console.log('Model: gemini-3-pro-image-preview\n');

  for (const post of posts) {
    console.log(`\n━━━ ${post.id} (${post.date}): "${post.title}" ━━━`);
    const selectedKey = readSelection(post.id);
    if (!selectedKey) { console.log(`  ↩ Skipped — no selection made yet`); continue; }
    console.log(`  Selected: Option ${selectedKey.toUpperCase()}`);
    const prompt = buildPrompt(post.id, selectedKey);
    if (!prompt) continue;
    try {
      const buffer = await generateImage({ prompt });
      const filename = `${post.id}.png`;
      writeFileSync(`${OUT}/${filename}`, buffer);
      console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.error(`  ✗ ${post.id} failed: ${err.message}`);
    }
  }

  console.log(`\nDone! Selected images saved to ${OUT}/`);
  console.log('Next: Copy winners to stitchflow-social/images/company/post-{N}.png');
}

main().catch(console.error);
