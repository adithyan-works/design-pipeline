import 'dotenv/config';
import { generateVariations } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/jay-v4';

// Style: Anthropic Editorial
// Reference: styles/anthropic-editorial.md
// Key: unified background, floating UI cards, sentence case, massive whitespace

const STYLE_SUFFIX = `
Style: Premium SaaS editorial marketing design inspired by Anthropic and Claude marketing materials. One unified background color fills the entire canvas edge-to-edge. Content floats on the background as clean white cards with very subtle rounded corners and soft elevation. Massive whitespace — 60% of the canvas is breathing room. Think Apple keynote or Anthropic product page quality.

Typography: All text uses clean modern sans-serif font (like Geist or Inter). Warm brown (#2d201d) for all text — never pure black. Headlines in bold, sentence case only. Subtext in regular weight, smaller. Numbers and stats in extra-large bold.

Colors: Warm brown text (#2d201d), blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills. Background uses the specified muted warm color.

Do not include: people, characters, robots, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects, circuit line patterns, split-screen with two different background colors, crossed-out or strikethrough elements, footer separator lines, cluttered text, cartoon elements.`;

const posts = [
  {
    id: 'post1',
    title: 'Your context is your moat',
    prompt: `A premium editorial marketing image for LinkedIn (landscape 16:9).

Background: Sage green (#d4ddd4) fills the entire canvas edge-to-edge. Very subtle organic curved lines in slightly darker (#c5cfc5) add minimal texture, barely visible.

Center of the image: a large floating white card with soft rounded corners showing an organizational knowledge hub. Inside the card:
- Top-left area: A small Slack-like interface snippet — purple sidebar (#4A154B) with channel names "#eng-team" and "#product", white message area with a couple of short message previews
- Top-right area: A Jira-like board snippet — blue header bar (#0052CC), three columns labeled "To do", "In progress", "Done" with small ticket cards
- Bottom area: A Google Docs-like document snippet — clean white page with a blue cursor, some paragraph lines, and a "Q3 Migration Plan" title

These three snippets are connected by thin warm brown (#2d201d) curved lines suggesting data flow between them. Each snippet is labeled below in small text.

Above the card, headline: "Your context is your moat" in bold sentence case, warm brown (#2d201d).
Below the card, subtext: "What only your organization knows." in regular weight, smaller.
${STYLE_SUFFIX}`,
  },
  {
    id: 'post2',
    title: 'The Upgrade',
    prompt: `A premium editorial marketing image for LinkedIn (landscape 16:9).

Background: Dusty lavender (#d5cee0) fills the entire canvas edge-to-edge. Very subtle organic curved lines in slightly darker (#c8c0d3) add minimal texture, barely visible.

Center of the image: a large floating white card with soft rounded corners showing a modern strategic command center dashboard. Inside the card:
- A clean system architecture diagram in the upper portion — boxes connected by lines, labeled "Identity Provider", "Automation Engine", "App Layer" in small text, using blue (#72a5cf) and purple (#9d88cc) fills
- Below it, a workflow automation builder — a horizontal flow of connected nodes/steps with green (#618d57) checkmarks on completed steps and orange (#f07e10) on the active step
- A small decision matrix in the corner — a 3x3 grid with colored cells (green for high value, orange for medium, coral for low)

The dashboard looks sophisticated, like a real enterprise planning tool.

Above the card, headline: "That's not a consolation prize. That's the upgrade." in bold sentence case, warm brown (#2d201d).
Below the card, subtext: "AI handles throughput. You handle everything that matters." in regular weight, smaller.
${STYLE_SUFFIX}`,
  },
  {
    id: 'post3',
    title: '2x-8x Capability Amplification',
    prompt: `A premium editorial marketing image for LinkedIn (landscape 16:9).

Background: Warm cream (#f7f5f2) fills the entire canvas edge-to-edge. Very subtle organic curved lines in slightly darker (#ede8e2) add minimal texture, barely visible.

Center of the image: a large floating white card with soft rounded corners containing a clean horizontal bar chart. The chart title inside the card reads "Capability amplification" in bold warm brown (#2d201d).

Five horizontal bars, each a different brand color with rounded ends:
- "End-to-end workflow" with "8x" label — long orange bar (#f07e10)
- "System architecture" with "6x" label — coral bar (#eb6548)
- "Process automation" with "5x" label — purple bar (#9d88cc)
- "Cross-tool integration" with "3x" label — blue bar (#72a5cf)
- "Task delegation" with "2x" label — green bar (#618d57)

Category labels on the left in regular weight, multiplier numbers on the right in bold. Clean axis lines in light gray. The chart looks like a premium SaaS analytics dashboard.

Above the card, headline: "Not 10% faster. 2x–8x more capable." in bold sentence case, warm brown (#2d201d).
Below the card, subtext: "Real engineering and operations work. Not demos." in regular weight, smaller.
${STYLE_SUFFIX}`,
  },
];

async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log('Jay Post Style Test — Round 4 (Anthropic Editorial)');
  console.log('Model: gemini-3-pro-image-preview');
  console.log('Style: anthropic-editorial\n');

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
