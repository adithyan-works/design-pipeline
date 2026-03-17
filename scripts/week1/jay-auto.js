import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/week1/jay';
mkdirSync(OUT, { recursive: true });

// Lane: Jay (CEO)
// Visual tone: Abstract data viz, conceptual metaphors. No product screenshots. No Stitchflow branding.
// Style: stitchflow-social.md — scene-writing, objects only, cream/dark backgrounds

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

function makePrompt(postId, variant) {

  // ━━━ POST 46: K-shape salary split ━━━
  // Hook: Specificity (exact BLS data — $55K gap, -2.3%, +16% since 2019)

  if (postId === 'post-46' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two vertical bars stand side by side on a deep warm brown background, generous empty space around them on all sides. The left bar is short — roughly one-quarter the canvas height — filled with muted gray (#a89f9a), labeled "Help desk" in small warm cream text directly below, with "-2.3% since 2021" in even smaller warm cream beneath that. The right bar is tall — reaching three-quarters of the canvas height — filled with blue (#72a5cf), labeled "Cloud / DevOps" in small warm cream directly below, with "+16% since 2019" in even smaller warm cream. Between the two bars, at the midpoint of their height gap, the number "$55,000" floats in massive orange (#f07e10) bold text — roughly 2x the width of the bars, impossible to miss. The height difference between the bars and the floating number together make the salary gap unmistakable.

The visual argument: the salary data has already split. The number shows the gap; the bars show the direction.

Headline at top: "IT salaries are telling us something." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  if (postId === 'post-46' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two horizontal lines originate from the same starting point on the left side of a warm cream canvas and diverge dramatically toward the right edge. The upper line curves boldly upward in green (#618d57), thick and confident, ending near the top-right quadrant. It is labeled "System-builders" in small green text beside a subtle upward arrow indicator near the right end. The lower line curves gently downward in muted gray (#a89f9a), thin and receding, ending near the bottom-right. It is labeled "Task-executors" in small muted gray text with a downward arrow. At the exact divergence point — roughly one-third from the left — a small solid orange (#f07e10) circle marker sits between the two lines, labeled "AI" in tiny warm brown text below it. The widening gap between the two lines at the right edge is the visual argument. Generous empty cream space above and below the lines.

The visual argument: one starting point, one moment of divergence, two completely different trajectories. The fork already happened.

Headline at top left: "The K-shape is already in the salary data." in bold Geist, sentence case, warm brown (#2d201d).
One line below: "BLS data. This is already happening." in regular weight.

${STYLE_LIGHT}`;
  }

  // ━━━ POST 47: 95% AI projects fail / context first ━━━
  // Hook: Insider Secret (why 95% fail — context, not technology)

  if (postId === 'post-47' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A single enormous "95%" is centered on a deep warm brown background, rendered in bold orange (#f07e10) — the number takes up roughly 40% of the canvas height. It floats in generous dark empty space on all sides, completely isolated. Below the number in small warm cream Geist: "of AI projects produce no measurable return." Slightly smaller below that in warm cream: "MIT Sloan, 2024." Even smaller at the very bottom, barely legible but present: "Not a technology failure. A context failure." Nothing else occupies the canvas — the number is the entire story, surrounded by intentional darkness.

The visual argument: the failure rate is so overwhelming it needs no decoration. Isolation is emphasis.

Headline at top: "95% of AI projects produce no measurable return." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  if (postId === 'post-47' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two rectangular white (#ffffff) panels sit on a warm cream background, separated by a clear gap in the center. The left panel is noticeably smaller — about 35% of the canvas width — with a solid green (#618d57) header bar across its top labeled "Demo environment" in small white text. Inside the panel: five clean rows, each showing a short app name label with a green checkmark to its right. Neat, perfect, ordered. A small warm brown label below the panel: "5 apps. Clean data." The right panel is larger — about 55% of the canvas width — with a coral (#eb6548) header bar labeled "Your environment" in small white text. Inside: a denser list of fifteen or more app name rows, packed slightly closer together. Roughly half the rows have a small orange (#f07e10) tag on the right edge reading "No API". A few rows show a gray question mark. A small warm brown label below: "60+ apps. Half no API." The panels float with generous empty space above and below them.

The visual argument: the size difference between the two panels communicates the gap before a single word is read.

Headline at top: "Every demo runs on clean data." in bold Geist, sentence case, warm brown (#2d201d).
One line below: "Your environment doesn't." in regular weight.

${STYLE_LIGHT}`;
  }

  // ━━━ POST 48: Buy vs build equation flipped ━━━
  // Hook: Contradiction (decades of "buy first" now reversed)

  if (postId === 'post-48' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A balance scale sits centered on a warm cream background, with generous empty space surrounding it. The scale is tipped decisively to the right — the right pan sits conspicuously low and heavy while the left pan floats high and light. The scale beam is rendered as a thick warm brown (#2d201d) horizontal bar with a solid triangular fulcrum beneath its center point. On the heavy right pan, the word "Build" in large bold warm brown text. Directly below the right pan in small warm brown text: "days · specific · yours." On the floating left pan, the word "Buy" in medium muted gray (#a89f9a) text. Directly below the left pan in smaller muted gray: "months · generic · locked in." The scale's visible tilt to the right is dramatic and immediate — the right pan sits at least twice as far below the beam's center as the left pan rises above it.

The visual argument: the balance of the buy vs build decision has permanently shifted. The scale says everything without words.

Headline at top: "The buy vs build equation just flipped." in bold Geist, sentence case, warm brown (#2d201d).
One line below: "The default changed." in regular weight.

${STYLE_LIGHT}`;
  }

  if (postId === 'post-48' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two horizontal equation flows stack vertically on a deep warm brown background, separated by generous empty space between them. The top equation is small and muted — occupying about 15% of the canvas height: "Buy tool" followed by a thin gray arrow, "80% right" followed by another thin gray arrow, "months of config" followed by another arrow, "still 80%." All in muted gray (#a89f9a) text with thin gray arrows. It feels tired, small, and receding. The bottom equation is large and dominant — roughly 2.5x taller than the top one: "Describe process" followed by a bold solid orange (#f07e10) arrow, "AI builds" followed by another orange arrow, "days" followed by another orange arrow, "100% yours." In bold warm cream (#f7f5f2) text. The bottom equation commands the canvas; the top equation is a shadow of the old thinking.

The visual argument: the new math has replaced the old. Size contrast makes the argument without words.

Headline at top: "The buy vs build equation just flipped." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 49: Three types of teams / specificity converts ━━━
  // Hook: POV Disguise — "which group are you?"

  if (postId === 'post-49' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Three clean vertical rectangular columns stand side by side on a warm cream background, equal in width, with clear gaps between them. Each column has a solid colored header bar at the very top and a white (#ffffff) content area below. Left column: green (#618d57) header bar, bold warm brown text below — "Already building." in large text. Smaller warm brown descriptor below: "Why can't AI handle my specific apps?" Center column: orange (#f07e10) header bar, bold warm brown text — "Want to start." Smaller warm brown descriptor: "Can't find the starting point." Right column: blue (#72a5cf) header bar, bold warm brown text — "Need proof first." Smaller warm brown descriptor: "Burned before. 60% coverage, called it done." All three columns have generous empty cream space above them and below them. No other elements compete with the columns.

The visual argument: three groups exist — the colors and headers communicate each group's energy before the words are read.

Headline at top: "We talked to IT teams about AI. They fell into 3 groups." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-49' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A horizontal spectrum bar stretches across the center of a deep warm brown canvas, spanning about 70% of the canvas width. The bar itself is a simple solid dark strip. Three labeled sections sit along the bar: "Already building" on the left in small green (#618d57) text above the bar, "Want to start" in the center in small orange (#f07e10) text above, and "Need proof first" on the right with noticeably larger, bolder warm cream (#f7f5f2) text — approximately 2x the font size of the other two labels. Behind the "Need proof first" text and extending slightly into the bar, a very subtle circular warm glow (a slightly lighter shade of the dark background) creates a soft spotlight effect. Below the entire spectrum bar, clearly separated by empty space: "They move the fastest." in medium warm cream. Smaller still below that: "The skeptics become the builders." in regular weight warm cream.

The visual argument: the right-most group — the skeptics who need proof — is the most important. Size and spotlight make this unmistakable.

Headline at top: "The most skeptical teams move fastest once they see it." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }
}

const posts = [
  { id: 'post-46', date: '2026-02-24', title: 'K-shape salary split' },
  { id: 'post-47', date: '2026-02-25', title: '95% AI projects fail' },
  { id: 'post-48', date: '2026-02-26', title: 'Buy vs build flipped' },
  { id: 'post-49', date: '2026-02-27', title: 'Three types of teams' },
];

async function main() {
  console.log('Week 1 — Jay Lane (CEO) — Auto Route');
  console.log('Style: stitchflow-social (scene-writing, objects only, cream/dark)');
  console.log('Model: gemini-3-pro-image-preview\n');

  for (const post of posts) {
    console.log(`\n━━━ ${post.id} (${post.date}): "${post.title}" ━━━`);

    for (const v of ['a', 'b']) {
      console.log(`  Generating ${post.id}-${v}...`);
      try {
        const prompt = makePrompt(post.id, v);
        const buffer = await generateImage({ prompt });
        const filename = `${post.id}-${v}.png`;
        writeFileSync(`${OUT}/${filename}`, buffer);
        console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
      } catch (err) {
        console.error(`  ✗ ${post.id}-${v} failed: ${err.message}`);
      }
    }
  }

  console.log(`\nDone! 8 images in ${OUT}/`);
  console.log('Next: Review images, pick winner per post, copy to stitchflow-social/images/jay/');
}

main().catch(console.error);
