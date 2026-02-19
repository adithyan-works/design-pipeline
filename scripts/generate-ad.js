/**
 * Jay Posts Round 3 — Creative direction reset
 *
 * Post 1 (beige): "Your context is your moat" — detailed technical blueprint
 * Post 3 (dark): "2x-8x on real work" — dramatic scale/prism visualization
 *
 * Layout: Structured split — text panel + visual zone (no scrim hack)
 * Usage: node generate-ad.js
 */

import 'dotenv/config';
import { generateVariations } from './ai/generate.js';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'fs';
import { loadFonts } from './templates/fonts.js';

const DIMS = { width: 1200, height: 627 };

const RULES = `
ABSOLUTE RULES:
- NO human characters, people, faces, hands, body parts
- NO cartoony or playful styling
- NO pure black (#000000) — use warm dark brown #1a1210 or warm beige #f7f5f2
- NO text, typography, labels, numbers, or letters anywhere
- NO rounded corner frames, card-like containers, or device mockups
- NO clichés: puzzle pieces, lightbulbs, handshakes, icebergs, shields, locks, keys
- NO PowerPoint-style diagrams or flowchart software aesthetics
- NO network/node/constellation art (overused, means nothing)`;

// ============================================================
// POST 1 — BEIGE MODE: "Your context is your moat"
// Emotion: ownership, specificity, "I know things AI doesn't"
// Visual: A rich technical blueprint — organizational knowledge made tangible
// ============================================================
const post1Visual = `A warm-toned, highly detailed technical blueprint on warm beige (#f7f5f2) background.

This is a bird's-eye view of a rich, intricate system architecture — the kind of document only someone deeply embedded in an organization would create. It looks like a real infrastructure map, not a generic diagram.

The blueprint fills the entire canvas and contains:
- Layered rectangular zones representing different departments or systems, each with a slightly different warm tint (#72a5cf at 15% opacity, #618d57 at 15%, #9d88cc at 15%)
- Thin precise connection lines between zones in warm brown (#2d201d), some solid, some dashed
- Small annotation marks and reference indicators (dots, tiny squares, tick marks — NO text)
- Clusters of small geometric elements inside zones representing processes, tools, integrations
- A few elements highlighted with stronger accent colors (#f07e10, #eb6548) as if someone marked critical paths
- The overall density is HIGH — this feels like months of accumulated knowledge, not a quick sketch

The right side should be denser and more detailed than the left (leaving the left slightly sparser for text overlay).

Style: Technical, precise, warm. Like an architect's blueprint but for IT infrastructure. Rendered in warm browns and beige tones with selective color accents. The warmth makes it feel human-created, not machine-generated. Think: Dieter Rams meets IT documentation.

Clean lines, flat fills, no shadows, no gradients, no 3D. Edge-to-edge, 16:9 landscape.
${RULES}`;

// ============================================================
// POST 3 — DARK MODE: "2x-8x on real work"
// Emotion: awe at disproportionate output, "this is a different category"
// Visual: Prism/amplification — small precise input → massive structured output
// ============================================================
const post3Visual = `A dramatic scale visualization on deep warm dark brown (#1a1210).

CENTER-LEFT of the canvas: a small, precise, tightly-packed geometric cluster — a compact hexagonal or rectangular arrangement of 4-5 elements in warm blue (#72a5cf) and green (#618d57). This represents a small amount of focused input — knowledge, context, expertise. It's dense, intentional, crafted. About 10% of the canvas area.

From this small cluster, clean geometric rays or structured paths EXPAND outward to the RIGHT, filling the right two-thirds of the canvas with a vast, organized array of output elements. These outputs are:
- Multiple parallel horizontal bands or lanes of geometric shapes
- Each lane a different accent color (#72a5cf, #618d57, #eb6548, #f07e10, #9d88cc, #d66b99)
- The lanes get wider and more numerous as they spread right
- Clean, structured, architectural — NOT organic or biological
- The shapes within each lane are varied (rectangles, small squares, diamonds) suggesting different types of output

The RATIO is the point — the input cluster is visibly tiny compared to the sprawling output field. Like looking at a city grid that grew from a single intersection.

A subtle warm glow (#f07e10 at very low opacity) emanates from where the input meets the first expansion point.

Style: Premium, geometric, architectural. Think: Stripe's data visualization aesthetic or Linear's dark UI. Clean vector shapes, precise alignment. The geometry should feel intentional and designed, not random.

No organic curves, no biological forms, no tree/branch metaphors. Purely geometric expansion. Warm dark brown background (#1a1210). Edge-to-edge, 16:9 landscape.
${RULES}`;

// ============================================================
// TEXT OVERLAY via Satori — structured panel, not floating text
// ============================================================

async function renderTextPanel({ headline, subtext, mode }) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#1a1210' : '#f7f5f2';
  const textColor = isDark ? '#f7f5f2' : '#2d201d';
  const subtextColor = isDark ? '#a89f9a' : '#7a6f6a';

  // Semi-transparent panel on the left side for text readability
  const panelBg = isDark
    ? 'rgba(26, 18, 16, 0.75)'
    : 'rgba(247, 245, 242, 0.8)';

  const jsx = {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        fontFamily: 'Geist',
        background: 'transparent',
      },
      children: [
        // Left text panel — semi-transparent over the visual
        {
          type: 'div',
          props: {
            style: {
              width: '48%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '56px 52px 56px 56px',
              background: panelBg,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: 54,
                    fontWeight: 700,
                    color: textColor,
                    lineHeight: 1.12,
                    letterSpacing: '-0.02em',
                  },
                  children: headline,
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: 20,
                    fontWeight: 400,
                    color: subtextColor,
                    marginTop: '16px',
                    lineHeight: 1.45,
                  },
                  children: subtext,
                },
              },
            ],
          },
        },
      ],
    },
  };

  const svg = await satori(jsx, {
    width: DIMS.width,
    height: DIMS.height,
    fonts: loadFonts(),
  });

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: DIMS.width } });
  return resvg.render().asPng();
}

async function compositeImage(aiBuffer, post) {
  const textOverlay = await renderTextPanel(post);

  const resizedAi = await sharp(aiBuffer)
    .resize(DIMS.width, DIMS.height, { fit: 'cover', position: 'centre' })
    .toBuffer();

  return sharp(resizedAi)
    .composite([{ input: textOverlay, top: 0, left: 0 }])
    .png({ compressionLevel: 6 })
    .toBuffer();
}

// ============================================================
// POSTS
// ============================================================

const posts = [
  {
    name: 'post1-beige',
    prompt: post1Visual,
    headline: 'Your context is your moat.',
    subtext: 'AI is powerful. But generic. The person who combines what they know with what AI can do becomes 10x more valuable.',
    mode: 'beige',
  },
  {
    name: 'post3-dark',
    prompt: post3Visual,
    headline: '2x–8x on real work.',
    subtext: 'Not productivity improvement. Capability amplification. A different job entirely.',
    mode: 'dark',
  },
];

const outputDir = './generated/jay-round3';

async function main() {
  mkdirSync(outputDir, { recursive: true });
  console.log('=== Jay Round 3 — Blueprint + Prism ===\n');

  for (const post of posts) {
    console.log(`\n--- ${post.name}: "${post.headline}" ---`);
    const aiBuffers = await generateVariations({ prompt: post.prompt, count: 3, model: 'gemini' });

    for (let i = 0; i < aiBuffers.length; i++) {
      const final = await compositeImage(aiBuffers[i], post);
      const filename = `${outputDir}/${post.name}-v${i + 1}.png`;
      writeFileSync(filename, final);
      console.log(`  Saved: ${filename} (${(final.length / 1024).toFixed(0)} KB)`);
    }
  }

  console.log('\n=== Done! ===');
  console.log(`Output: ${outputDir}/`);
}

main().catch(console.error);
