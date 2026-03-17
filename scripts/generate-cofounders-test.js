import 'dotenv/config';
import { generateImage } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/cofounders-test';
mkdirSync(OUT, { recursive: true });

// Style: Anthropic Editorial with Hook Mechanisms
// Reference: styles/anthropic-editorial.md, references/hook-strategies.md

function makeStyleSuffix(bgColor, bgName) {
  const textColor = bgColor === '#1e1614' ? '#f7f5f2' : '#2d201d';
  const subtleLineColor = bgColor === '#1e1614' ? '#2a2220' :
                          bgColor === '#f7f5f2' ? '#ede8e2' :
                          bgColor === '#d5cee0' ? '#c5bee0' :
                          bgColor === '#eb6548' ? '#db5538' :
                          bgColor === '#d4ddd4' ? '#c4cdc4' : '#ede8e2';

  return `
Style: Premium SaaS editorial marketing image inspired by Anthropic and Claude marketing materials. Premium flat illustration matching v6 Swiss Army knife quality — product-photography-grade rendering, NOT clipart or stock illustration.

${bgName} (${bgColor}) background fills the entire canvas edge-to-edge. Very subtle organic curved lines in ${subtleLineColor} add minimal texture — barely visible, like Anthropic's materials.

Typography: Clean modern sans-serif (Geist or Inter). ${textColor} for all text — never pure black. Headlines bold, sentence case only. Labels LARGE and HIGH CONTRAST — must be legible at thumbnail size.

Colors: ${textColor} text, blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills.

The image must tell a story through VISUAL OBJECTS or VISUAL DATA — not text layouts. Someone scrolling LinkedIn should understand the message from the SHAPES or NUMBERS before reading text.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects, circuit line patterns, crossed-out elements, footer separator lines, cartoon elements, puzzle pieces, lightbulbs, shields, icebergs, random colored squares for app icons.`;
}

// Background variants per post
const bgVariants = {
  post3: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#d5cee0', name: 'Soft lavender' }, // Intelligence/strategy topic
  ],
  post5: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#eb6548', name: 'Alert coral' }, // Problems/alerts
  ],
  post7: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#d4ddd4', name: 'Sage green' }, // Capability/growth
  ],
};

function makePrompt(postId, bgColor, bgName) {
  const style = makeStyleSuffix(bgColor, bgName);
  const textColor = bgColor === '#1e1614' ? 'warm cream (#f7f5f2)' : 'warm brown (#2d201d)';

  if (postId === 'post3') {
    // Hook: Specificity + Weaponized Self-Awareness
    // Format: Product UI mockup showing identity reconciliation chaos
    // Content: Same person across 4 apps with different naming formats
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: IDENTITY RECONCILIATION CHAOS — showing the same person across 4 different app UIs with different naming formats.

On a ${bgName} (${bgColor}) background:

CENTER — Four white card panels (#ffffff) arranged in a 2x2 grid, each showing a different app's user record for the SAME person:

TOP LEFT — BambooHR card:
- Small BambooHR logo (green leaf or "B" icon)
- Label "BambooHR" below logo
- User field: "Name: Jane Smith"
- Clean HR software aesthetic

TOP RIGHT — Okta card:
- Small Okta logo (blue "O" icon)
- Label "Okta" below logo
- User field: "Email: jsmith@company.com"
- Identity platform aesthetic

BOTTOM LEFT — GitHub card:
- Small GitHub octocat silhouette (dark gray)
- Label "GitHub" below logo
- User field: "Username: j.smith"
- Developer platform aesthetic

BOTTOM RIGHT — Salesforce card:
- Small Salesforce cloud logo (blue)
- Label "Salesforce" below logo
- User field: "User: jane.smith"
- CRM platform aesthetic

BETWEEN THE CARDS — Dotted uncertain lines connecting them with small question marks (?), showing the reconciliation problem. The connections look fragile and uncertain.

BELOW the grid — A small alert badge in coral (#eb6548):
"1 in 5 records wrong" in white text

The visual story: Four different formats for the SAME person. The uncertain dotted lines show this is the problem — you can't trust the reconciliation. The apps don't match.

Headline at top: "Jane Smith, jsmith@company.com, j.smith, jane.smith." in bold sentence case, ${textColor}.

Below the visual: "Same person. Four formats. 1 in 5 records wrong." in smaller regular weight.

The hook: Hyper-specific example everyone in IT recognizes. Shows the messy reality of identity reconciliation.

${style}`;
  }

  if (postId === 'post5') {
    // Hook: Insider Secret + Specificity
    // Format: Data viz OR app cards showing "No API" states with prices
    // Content: 40% without APIs, specific expensive apps
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: THE 40% GAP — showing expensive apps without APIs where worst problems live.

On a ${bgName} (${bgColor}) background:

LEFT SIDE (35%) — Large "40%" number in HUGE coral (#eb6548) bold text
- Below it: "No API" in medium ${textColor}
- Below that: Small text "Where the worst problems live" in muted gray (#a89f9a)

RIGHT SIDE (65%) — Four white app cards (#ffffff) stacked vertically, each showing:

CARD 1 — Adobe Creative Cloud:
- Adobe "A" logo shape (red)
- "Adobe Creative Cloud" label
- "$55/seat/month" in orange (#f07e10) bold
- Small badge: "No usage API" in coral
- Small badge: "No deprovisioning API" in coral

CARD 2 — ChatGPT Enterprise:
- ChatGPT teal circle logo
- "ChatGPT Enterprise" label
- "$30/seat/month" in orange (#f07e10) bold
- Small badge: "No usage API" in coral

CARD 3 — Kandji:
- Kandji logo (if recognizable) or "K" icon
- "Kandji" label
- Small badge: "No device lock API" in coral

CARD 4 — Figma:
- Figma overlapping colorful shapes (purple/green/orange)
- "Figma" label
- Small badge: "No deprovisioning API" in coral

Each card shows the app logo/icon, name label, price (if applicable), and "No API" limitation badges. The cards are clean, aligned, and each limitation is immediately visible.

The 40% number on the left is MASSIVE and dominant. The app cards on the right show the specifics.

Headline at top: "3 out of 4 use cases hit an app without an API." in bold sentence case, ${textColor}.

Below the visual: "These aren't edge cases. This is where the problems live." in smaller regular weight.

The hook: Reveals the forbidden knowledge — the 40% everyone ignores is where the expensive licenses and biggest gaps are.

${style}`;
  }

  if (postId === 'post7') {
    // Hook: Timeframe/Scale Tension + Contradiction
    // Format: Data viz showing multiplier range with twist
    // Content: 2x-8x range, deepest context > most technical
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: CAPABILITY AMPLIFICATION RANGE — showing 2x-8x multiplier scale with unexpected insight.

On a ${bgName} (${bgColor}) background:

CENTER — A horizontal scale/bar graphic showing the amplification range:

LEFT END (2x):
- Small "2x" in medium ${textColor}
- Below: "Baseline" in small muted gray

MIDDLE (growing bars):
- Progressive arrow-shaped bars growing from left to right
- Colors transition: blue (#72a5cf) → green (#618d57) → orange (#f07e10)
- Each bar slightly larger than the previous

RIGHT END (8x):
- HUGE "8x" in massive orange (#f07e10) bold — dominant, impossible to miss
- Below: "Peak" in small muted gray

The bars create a visual crescendo from 2x (small, left) to 8x (massive, right). The scale contrast IS the story.

BELOW the scale — Two contrasting labels:

LEFT label in muted gray (#a89f9a), crossed out or faded:
"Most technical"

RIGHT label in bold ${textColor}:
"Deepest context about what needs to happen"

This creates the contradiction: technical skill ≠ highest amplification. Context knowledge = highest amplification.

Headline at top: "We measured capability amplification internally." in bold sentence case, ${textColor}.

Below the visual: "The range: 2x-8x. The surprise: not who you'd think." in smaller regular weight.

The hook: Dramatic scale (8x!) with unexpected twist (deepest context > most technical).

${style}`;
  }
}

async function main() {
  console.log('Cofounders Test — Hook Evaluation + Anthropic Editorial');
  console.log('Model: gemini-3-pro-image-preview');
  console.log('Hook mechanisms applied per post\n');

  const posts = [
    {
      id: 'post3',
      title: 'Identity graph reconciliation chaos (Product UI)',
      hook: 'Specificity + Self-Awareness'
    },
    {
      id: 'post5',
      title: '40% without APIs (Data viz + App cards)',
      hook: 'Insider Secret + Specificity'
    },
    {
      id: 'post7',
      title: '2x-8x amplification range (Data viz)',
      hook: 'Timeframe/Scale + Contradiction'
    },
  ];

  for (const post of posts) {
    const variants = bgVariants[post.id];
    console.log(`\n━━━ ${post.id}: "${post.title}" ━━━`);
    console.log(`    Hook: ${post.hook}`);

    for (let i = 0; i < variants.length; i++) {
      const { color, name } = variants[i];
      const variantLabel = i === 0 ? 'beige' : i === 1 ? 'dark' : 'accent';
      console.log(`  Generating v${i + 1} (${name})...`);

      try {
        const prompt = makePrompt(post.id, color, name);
        const buffer = await generateImage({ prompt });
        const filename = `${post.id}-${variantLabel}.png`;
        writeFileSync(`${OUT}/${filename}`, buffer);
        console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
      } catch (err) {
        console.error(`  ✗ ${post.id} ${variantLabel} failed: ${err.message}`);
      }
    }
  }

  console.log(`\nDone! 9 images in ${OUT}/`);
}

main().catch(console.error);
