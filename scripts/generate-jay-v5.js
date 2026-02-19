import 'dotenv/config';
import { generateImage } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/jay-v5';

// Style: Anthropic Editorial + Stitchflow Storytelling
// Visual style from anthropic-editorial (unified bg, floating cards, whitespace)
// Storytelling from stitchflow-editorial (concrete data, visual metaphors, real app names)
// Each post: 3 bg variants — beige, dark beige, secondary brand color

function makeStyleSuffix(bgColor, bgName) {
  return `
Style: Premium SaaS editorial marketing image inspired by Anthropic and Claude marketing materials. ${bgName} (${bgColor}) background fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly darker shade of the background add minimal texture — barely visible. Content floats as clean elements on the background — spacious, intentional, premium. But with the storytelling energy of a bold infographic — specific numbers, real app names, visual metaphors that land instantly.

Typography: Clean modern sans-serif (like Geist or Inter). Warm brown (#2d201d) for all text — never pure black. Headlines bold, sentence case only. Body text regular weight. Numbers and stats extra-large and bold — they should POP.

Colors: Warm brown text (#2d201d), blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills.

The image must tell a STORY at a glance — someone scrolling LinkedIn should immediately understand the message and feel compelled to stop. Specific data, real app names, surprising juxtapositions.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects, circuit line patterns, crossed-out or strikethrough elements, footer separator lines, cartoon elements.`;
}

// Background variants per post
const bgVariants = {
  post1: [
    { color: '#f7f5f2', name: 'Warm beige' },
    { color: '#e0d5c8', name: 'Dark warm beige' },
    { color: '#d5cee0', name: 'Soft lavender' },   // purple-ish for "knowledge/intelligence"
  ],
  post2: [
    { color: '#f7f5f2', name: 'Warm beige' },
    { color: '#e0d5c8', name: 'Dark warm beige' },
    { color: '#d4ddd4', name: 'Sage green' },       // green for "growth/upgrade"
  ],
  post3: [
    { color: '#f7f5f2', name: 'Warm beige' },
    { color: '#e0d5c8', name: 'Dark warm beige' },
    { color: '#dcc8b8', name: 'Warm clay' },         // warm orange-ish for "energy/capability"
  ],
};

function makePrompt(postId, bgColor, bgName) {
  const style = makeStyleSuffix(bgColor, bgName);

  if (postId === 'post1') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

The image shows two AI chat response bubbles on a ${bgName} (${bgColor}) background, telling a clear story about the difference between generic AI and context-aware AI.

LEFT RESPONSE (smaller, muted, clearly the "bad" example):
A pale gray chat bubble, slightly faded. Inside, visible text reads:
"Based on industry best practices, you should review your SaaS stack quarterly and implement a standard onboarding process."
Below the bubble, a small muted label: "AI without your context"
This response feels generic, unhelpful — the kind of answer anyone gets.

RIGHT RESPONSE (larger, vibrant, clearly the "good" example, the hero):
A clean white chat bubble with a subtle warm border, clearly more prominent. Inside, visible text reads:
"23 Figma licenses unused since December. Sarah's team finished the Q3 migration — safe to deprovision staging access. 4 Jira tickets blocked by the Salesforce integration you paused in October."
Below the bubble, a small label in blue (#72a5cf): "AI with your context"
This response feels shockingly specific, actionable — it knows YOUR organization.

The SIZE difference between the two bubbles should be dramatic — the contextual response is 2-3x larger, clearly more valuable. A thin warm brown (#2d201d) arrow or line connects the two, showing the transformation.

Small headline above both: "Same AI. Different context." in bold sentence case.

The contrast between the vague left and the hyper-specific right IS the entire hook. The viewer should think: "my AI gives me the left one... it COULD give me the right one."
${style}`;
  }

  if (postId === 'post2') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

The image shows a software update dialog — a visual metaphor that every tech professional instantly recognizes — floating on a ${bgName} (${bgColor}) background.

Center of the image: a large floating white card designed to look like a system update notification or a macOS-style update dialog. Clean, modern UI.

At the top of the card, a small update icon (circular arrows or a refresh symbol) in blue (#72a5cf), and the title:
"IT Role — Update available"

Below, two columns inside the card:

LEFT COLUMN labeled "v1.0 (current)" in muted gray text:
- "Close 847 tickets/month"
- "Provision 234 accounts"
- "Reset 89 passwords"
- "Avg response time: 4.2 hrs"
These items are in regular weight, slightly muted — they feel routine, replaceable.

RIGHT COLUMN labeled "v2.0 (available)" in green (#618d57) text:
- "Design system architecture"
- "Build automation workflows"
- "Own cross-tool integration"
- "Strategic capacity planning"
These items are in medium weight, clearly more impressive and valuable.

At the bottom of the card, a prominent button in green (#618d57) with white text: "Update now"

Below the card, small subtext: "AI handles throughput. You handle everything that matters."

The software update metaphor reframes "AI replacing your job" into "AI upgrading your role." The specific numbers (847 tickets, 234 accounts) make v1.0 feel real and mundane. The v2.0 features feel aspirational.
${style}`;
  }

  if (postId === 'post3') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

The image shows a dramatic data visualization on a ${bgName} (${bgColor}) background that makes the viewer feel the SCALE of capability amplification.

Top-left area: a deliberately tiny, unimpressive element — a small thin progress bar showing "100% → 110%" with a tiny label "Productivity improvement" in muted gray. This should look pathetic and insignificant.

Dominating the center and right: a large floating white card containing bold horizontal bars — a capability multiplier chart. Title inside the card: "Capability amplification" in bold warm brown (#2d201d).

Five thick horizontal bars with rounded ends, each a different brand color:
- "End-to-end workflows" — very long orange bar (#f07e10) — "8x" in large bold text at the end
- "System architecture" — long coral bar (#eb6548) — "6x"
- "Process automation" — medium-long purple bar (#9d88cc) — "5x"
- "Cross-tool integration" — medium blue bar (#72a5cf) — "3x"
- "Task delegation" — shorter green bar (#618d57) — "2x"

The bars should be THICK and bold — not thin corporate chart lines. The multiplier numbers (8x, 6x, etc.) should be large and prominent. The longest bar (8x) should stretch dramatically across the card.

The visual story: the tiny "10% faster" progress bar in the corner is DWARFED by the massive capability bars. The contrast in SCALE between "slightly faster" and "8x more capable" is the entire hook.

Small headline above: "Not 10% faster. 2x–8x more capable." in bold sentence case.
Below the card: "Real engineering and operations work. Not demos." in smaller regular weight.

The chart should look premium — like it belongs on an annual report or a top-tier SaaS analytics dashboard. Clean, bold, data-driven.
${style}`;
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log('Jay Post Style Test — Round 5 (Storytelling + Anthropic Editorial)');
  console.log('Model: gemini-3-pro-image-preview');
  console.log('Style: anthropic-editorial + stitchflow storytelling');
  console.log('Variants: beige / dark beige / secondary brand color per post\n');

  const postIds = ['post1', 'post2', 'post3'];
  const postTitles = {
    post1: 'Your context is your moat',
    post2: 'The Upgrade',
    post3: '2x-8x Capability Amplification',
  };

  for (const postId of postIds) {
    const variants = bgVariants[postId];
    console.log(`\n━━━ ${postId}: "${postTitles[postId]}" ━━━`);

    for (let i = 0; i < variants.length; i++) {
      const { color, name } = variants[i];
      const variantLabel = i === 0 ? 'beige' : i === 1 ? 'dark-beige' : 'accent';
      console.log(`  Generating v${i + 1} (${name})...`);

      try {
        const prompt = makePrompt(postId, color, name);
        const buffer = await generateImage({ prompt });
        const filename = `${postId}-${variantLabel}.png`;
        writeFileSync(`${OUT}/${filename}`, buffer);
        console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
      } catch (err) {
        console.error(`  ✗ ${postId} ${variantLabel} failed: ${err.message}`);
      }
    }
  }

  console.log(`\nDone! 9 images in ${OUT}/`);
  console.log('Variants per post: beige, dark-beige, accent (unique color per post)');
}

main().catch(console.error);
