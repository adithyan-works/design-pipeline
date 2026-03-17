import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/week1/jay';
mkdirSync(OUT, { recursive: true });

// Jay Week 1 — v2 concepts (fresh direction, Feb 24 2026)
// Selected by user via AskUserQuestion:
//   post-46: The letter K is the chart (dark bg)
//   post-47: Notion table — demo vs reality (light bg)
//   post-48: Contractor's estimate — same brief, 2019 vs 2024 (dark bg)
//   post-49: Three sales call openers — Team C converts fastest (light bg)

const STYLE_DARK = `Background: deep warm brown (#1e1614) fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly lighter warm brown (#2a2220) — barely visible texture.

Style: Premium SaaS editorial. Flat illustration with warm brown (#2d201d) outlines on all objects. Flat fills — no gradients, no drop shadows, no 3D effects. Objects feel grounded and present. White (#ffffff) for any card or panel fills.

Typography: Geist only. Warm cream (#f7f5f2) for all text. Bold sentence case headlines only. No ALL CAPS.

Colors: warm cream (#f7f5f2) text plus accents — blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). Accents on objects and data only.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, drop shadows, 3D effects, rounded corner frames, circuit patterns, puzzle pieces, lightbulbs, shields, icebergs.`;

const STYLE_LIGHT = `Background: warm cream (#f7f5f2) fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly darker warm beige (#ede8e2) — barely visible texture.

Style: Premium SaaS editorial. Flat illustration with warm brown (#2d201d) outlines on all objects. Flat fills — no gradients, no drop shadows, no 3D effects. Objects feel grounded and present. White (#ffffff) for any card or panel fills.

Typography: Geist only. Warm brown (#2d201d) for all text. Bold sentence case headlines only. No ALL CAPS.

Colors: warm brown (#2d201d) text plus accents — blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). Accents on objects and data only.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, drop shadows, 3D effects, rounded corner frames, circuit patterns, puzzle pieces, lightbulbs, shields, icebergs.`;

const prompts = {

  // ━━━ POST 46: K-shape salary split ━━━
  // Hook: Specificity — the letter K rendered as actual salary data
  'post-46-v2': `A premium editorial marketing image for LinkedIn (landscape 16:9).

A massive letter "K" occupies the center of a deep warm brown canvas, taking up roughly half the canvas height. The vertical stem is a thick, confident warm cream (#f7f5f2) bar. From the midpoint of the stem, two diagonals fork outward to the right: the upper-right diagonal angles boldly upward, thick and solid, rendered in green (#618d57), ending near the right edge with a label in small green text — "Cloud / DevOps  +16% since 2019  $98,500." The lower-right diagonal recedes downward and to the right, rendered thinner and in muted gray (#a89f9a), ending near the lower-right with a label in small muted gray text — "Help desk  −2.3% since 2021  $43,200." At the fork point where the two diagonals split from the stem, a small solid orange (#f07e10) dot marks the divergence. The letter fills the center of the canvas with generous empty dark space on all sides — at least 20% margin from every edge.

The ascending and descending arms of the K communicate the salary divergence before any text is read.

Headline at top left: "IT careers are splitting. The data makes a letter." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`,

  // ━━━ POST 47: 95% AI projects fail — context gap ━━━
  // Hook: Insider Secret — the demo data vs real org data horror
  'post-47-v2': `A premium editorial marketing image for LinkedIn (landscape 16:9).

A clean Notion-style database table floats centered on a warm cream canvas, taking up roughly 65% of the canvas width and 60% of the canvas height. Three columns separated by thin warm brown (#2d201d) lines. First column header "App" in bold warm brown, rows listing: "Workday," "BambooHR," "SAP SuccessFactors," "Netsuite," "Okta." Second column header "In demo" in bold green (#618d57) with a pale green header fill — every row below shows a clean solid green checkmark, neat and identical. Third column header "In your org" in bold coral (#eb6548) with a pale coral header fill — rows show: "?" in muted gray (#a89f9a), then "Last updated Mar 2023" in coral, then "No API — requires manual export" in coral, then "Access revoked Q1" in coral, then "3 conflicting records" in coral. The green column is serene; the coral column is chaos. The contrast between the two is the entire story. Generous empty cream space above and below the table — at least 12% margin.

The pristine green column vs the broken coral column communicates the demo-vs-reality gap before any text is read.

Headline at top: "Every demo runs on clean data." in bold Geist, sentence case, warm brown (#2d201d).
One supporting line below: "Your org doesn't." in smaller regular weight.

${STYLE_LIGHT}`,

  // ━━━ POST 48: Buy vs build equation flipped ━━━
  // Hook: Contradiction — same document, same brief, 2019 vs 2024 incomprehensible
  'post-48-v2': `A premium editorial marketing image for LinkedIn (landscape 16:9).

A formal project estimate document floats centered on a deep warm brown canvas. The document is a clean white (#ffffff) rectangle — about 55% of canvas width and 60% of canvas height — with a thin warm brown (#2d201d) border and a header line reading "Project estimate — IT workflow build" in small bold warm brown. Inside the document, a thin horizontal rule divides it into two sections. The top section is labeled "2019" in small muted gray (#a89f9a) in the left margin: three line items below in small muted gray text — "Engineering: 6 months," "Development cost: $280,000," "Estimated delivery: Q3 2019." This section feels quiet, small, occupying roughly the top one-third of the document interior. The bottom section is labeled "2024" in bold orange (#f07e10) in the left margin: three line items in larger, bolder warm brown (#2d201d) — "Describe your workflow to AI: 30 minutes," "Development cost: $0," "Delivery: Wednesday." The bottom section is visually heavier — larger text, more presence, occupying roughly the lower two-thirds of the document. Same format, same structure, the numbers are incomprehensible side by side. Generous dark space surrounds the document.

The top section shrinks away while the bottom section commands the document — the weight difference communicates the magnitude of change before any line is read.

Headline at top: "The build estimate changed." in bold Geist, sentence case, warm cream (#f7f5f2).
One supporting line: "Same brief. 2019 vs 2024." in regular weight.

${STYLE_DARK}`,

  // ━━━ POST 49: Three types of teams — skeptics move fastest ━━━
  // Hook: POV Disguise — the question you ask reveals your conversion speed
  'post-49-v2': `A premium editorial marketing image for LinkedIn (landscape 16:9).

Three small rectangular message cards sit side by side on a warm cream canvas, each showing a short one-line conversation excerpt in a text-message visual format. The cards are compact and clean, equal in height, separated by breathing room, with generous empty cream space above and below all three. Left card (thin green #618d57 border): the excerpt reads "— We've already started, just need help connecting the right systems." Center card (thin orange #f07e10 border): "— We want to start but can't find the entry point." Right card (slightly wider, slightly more visual weight, thin blue #72a5cf border): "— We tried automation twice before. Show me exactly how yours handles the data gaps differently." Below all three cards, separated by a generous empty gap, a single centered line of bold warm brown (#2d201d) text — "Team C is live within 6 weeks. Every time." The punchline sits in isolation below the setup. The right card's specificity makes it visually distinct before the punchline is read.

Three questions, three different levels of skepticism — the most specific question reveals the fastest mover.

Headline at top: "The question tells you everything." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`,

};

async function main() {
  console.log('Week 1 — Jay Lane (CEO) — v2 fresh concepts');
  console.log('Model: gemini-3-pro-image-preview\n');

  for (const [postId, prompt] of Object.entries(prompts)) {
    console.log(`\n━━━ ${postId} ━━━`);
    try {
      const buffer = await generateImage({ prompt });
      const filename = `${postId}.png`;
      writeFileSync(`${OUT}/${filename}`, buffer);
      console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.error(`  ✗ ${postId} failed: ${err.message}`);
    }
  }

  console.log(`\nDone! 4 images in ${OUT}/`);
}

main().catch(console.error);
