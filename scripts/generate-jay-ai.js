import 'dotenv/config';
import { generateVariations } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/jay-ai';

const posts = [
  {
    id: 'post1',
    title: 'Your context is your moat',
    prompt: `A professional, modern SaaS marketing image for LinkedIn (landscape 16:9).

The image shows a dramatic visual split-screen comparison.

LEFT SIDE — labeled "What AI Knows": A clean, generic AI chat interface showing standard responses. It looks polished but clearly generic — the same thing everyone gets. Cool, muted tones. A simple chatbot window with generic text like "Here are some best practices..." and "Based on common patterns...". Everything feels sterile and impersonal.

RIGHT SIDE — labeled "What Only You Know": A rich, detailed organizational knowledge board. Sticky notes with specific text: "Q3 migration plan", "Sarah's onboarding process", "Why we use that workaround". A small org chart. A process flow diagram. Connected SaaS app representations (Slack hashtag logo, Google Workspace icons, Jira board). This side is warm, vibrant, alive — clearly more valuable. Blue (#72a5cf) and orange (#f07e10) accent colors.

Bold headline text across the top: "AI IS GENERIC. YOU'RE NOT."
Small text at bottom right: "Your context is your moat."

Style: Clean, premium graphic design. Warm color palette — warm brown (#2d201d) tones and warm beige (#f7f5f2). Modern, editorial quality. Think Apple keynote or ElevenLabs.io marketing material. No people, no characters. Fill the entire canvas edge-to-edge, no rounded corner borders.

Do not include: people, characters, robots, pure black, drop shadows, 3D effects, cartoonish elements.`,
  },
  {
    id: 'post2',
    title: 'The Upgrade',
    prompt: `A professional, modern SaaS marketing image for LinkedIn (landscape 16:9).

The image shows a dramatic transformation — the old IT role versus the new one.

LEFT SIDE — faded, crossed out with subtle red strikethrough lines:
An old-school IT help desk dashboard showing:
- "Tickets closed: 847"
- "Accounts provisioned: 234"
- "Average response time: 4.2 hrs"
Simple queue numbers, basic metrics. This side looks outdated, routine, replaceable.
Red label: "BEFORE — Throughput"

RIGHT SIDE — bold, vibrant, clearly the focus:
A modern strategic planning interface showing:
- System architecture diagram
- Workflow automation builder
- Decision matrix with connected nodes
This side looks sophisticated, high-value, irreplaceable.
Green label: "AFTER — 10x Value"

Bold headline text at top: "AI IS BETTER AT THROUGHPUT THAN YOU."
Subtext below headline: "So what's left? Everything that matters."
Bottom text: "That's not a consolation prize. That's the upgrade."

Style: Clean, premium SaaS marketing design. Dark warm background (#2d201d) with warm beige (#f7f5f2) UI elements. Blue (#72a5cf), green (#618d57), red (#eb6548) accents. Modern, editorial quality. No people. Edge-to-edge, no rounded borders.

Do not include: people, characters, robots, pure black (#000000), cartoonish elements.`,
  },
  {
    id: 'post3',
    title: '2x-8x Capability Amplification',
    prompt: `A professional, modern SaaS marketing image for LinkedIn (landscape 16:9).

The image shows a powerful data visualization comparing two paradigms.

LEFT SIDE — small, modest, labeled "Productivity Improvement":
A simple progress bar moving from 100% to 110%. Label: "Same work, 10% faster."
This side is small and unimpressive. Muted colors.

RIGHT SIDE — dramatic, dominant, labeled "Capability Amplification":
A bold horizontal bar chart showing multiplied output:
- "End-to-end workflow: 8x" (long orange bar, #f07e10)
- "System architecture: 6x" (red bar, #eb6548)
- "Process automation: 5x" (purple bar, #9d88cc)
- "Cross-tool integration: 3x" (blue bar, #72a5cf)
- "Task delegation: 2x" (green bar, #618d57)
This side visually dominates — the bars are bold, colorful, impressive.

Bold headline at top: "NOT 10% FASTER. 2x–8x MORE CAPABLE."
Bottom text: "Real engineering and operations work. Not demos."

Style: Clean data visualization meets premium marketing design. Dark warm background (#2d201d). Bold, modern typography. The bar chart should look like it belongs on a premium SaaS dashboard. No people. Edge-to-edge, no rounded borders.

Do not include: people, characters, robots, pure black (#000000), cartoonish elements, abstract shapes.`,
  },
];

async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log('Jay Post Style Test — AI Generation');
  console.log('Model: gemini-3-pro-image-preview\n');

  for (const post of posts) {
    console.log(`\n━━━ ${post.id}: "${post.title}" ━━━`);

    try {
      const buffers = await generateVariations({
        prompt: post.prompt,
        count: 3,
      });

      buffers.forEach((buf, i) => {
        const filename = `${post.id}-v${i + 1}.png`;
        writeFileSync(`${OUT}/${filename}`, buf);
        console.log(`  ✓ ${filename} (${(buf.length / 1024).toFixed(0)} KB)`);
      });
    } catch (err) {
      console.error(`  ✗ ${post.id} failed: ${err.message}`);
    }
  }

  console.log(`\nDone! Images in ${OUT}/`);
}

main().catch(console.error);
