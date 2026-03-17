import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/week1/valli';
mkdirSync(OUT, { recursive: true });

// Lane: Valli (Marketing / Field Intelligence)
// Visual tone: Warm, conversational, field-notes aesthetic. Quote cards, recognizable scenarios.
// No characters — objects, quote cards, data, recognizable UI elements only.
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

  // ━━━ POST 15: Three IT directors stuck ━━━
  // Hook: POV Disguise — they see themselves in this quote

  if (postId === 'post-15' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A centered quote card floats on a warm cream background with generous empty space on all sides. The card is white (#ffffff) with a warm brown (#2d201d) thin outline border. At the top of the card, a large opening quotation mark in orange (#f07e10) — decorative, prominent. Inside the card in large bold warm brown text, the exact quote: "We know AI is changing things. We just don't know where to start." Below the closing quotation mark, three attribution lines in smaller regular warm brown text, each separated by a thin dot: "IT Director, SaaS startup · IT Director, logistics company · IT Director, healthcare." At the very bottom of the card in small warm brown regular weight: "Three conversations. Same words." The quote card occupies roughly 55% of the canvas width and 45% of the canvas height, centered with deliberate breathing room around it.

The visual argument: the exact same words from three completely different industries — the universality of the stuck feeling is the hook.

Headline at top: "Three IT directors. Different companies. Different sizes. Same words." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-15' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A bold horizontal arrow spans most of the canvas width on a dark background, positioned in the center vertically. The arrow is thick and solid orange (#f07e10), pointing to the right. At the left end of the arrow, a small warm cream label above: "Knowing it matters." At the right tip of the arrow, a small clean white (#ffffff) card with a green (#618d57) header bar, labeled "First workflow." in warm cream text. Below the first card, a tiny warm cream label: "Start with the process that annoys you most." Along the top of the arrow shaft, in medium bold warm cream: "Smaller than you think." Generous dark space above and below the arrow. The arrow itself dominates — it's the path from awareness to action, and it's shorter than expected.

The visual argument: the distance between knowing and starting is a single arrow. It's not complicated.

Headline at top: "The gap between knowing it matters and starting is smaller than you think." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 16: Demo vs reality vendor question ━━━
  // Hook: Insider Secret + POV Disguise (the question that exposes demo theater)

  if (postId === 'post-16' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A Slack-style message card floats centered on a warm cream background. The card is white (#ffffff) with a thin warm brown outline. On the left side of the card, a deep purple (#4A154B) sidebar strip — the Slack visual signature. In the message area on the right side of the card: a single message bubble in light gray, containing the text in warm brown: "Did you build that demo on your environment or ours?" The text is large enough to read clearly. Below the message bubble: a "..." typing indicator — three small warm brown dots in a row — suggesting the pause, the hesitation, the lack of an immediate answer. Below the Slack card, in bold warm brown text: "Watch the pause." Generous empty cream space above and below the card.

The visual argument: the question sits there unanswered. The "..." is the moment of exposure.

Headline at top: "Ask this on your next vendor call." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-16' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two white (#ffffff) rectangular panels sit side by side on a deep warm brown canvas. The left panel (about 35% of canvas width) has a clean green (#618d57) header bar labeled "Demo environment" in white text. Inside: five neat rows, each showing a simple app name with a green checkmark. Clean, ordered, minimal. A small warm cream label below: "5 apps. Clean data." The right panel (about 55% of canvas width) has a coral (#eb6548) header bar labeled "Your environment" in white text. Inside: twelve or more app name rows, visibly messier. Half the rows have small orange (#f07e10) "No API" badges on the right. A few rows show question marks. The panel feels real and complicated. A small warm cream label below: "60+ apps. Half without APIs." Below both panels centered, in bold warm cream: "95% of AI projects. Same gap."

The visual argument: the demo and reality are two completely different worlds. The size difference between panels says it all.

Headline at top: "Every AI demo runs on demo data. Your environment doesn't." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 17: $55K salary gap from field perspective ━━━
  // Hook: Specificity + Timeframe (the shift happens in weeks, not years)

  if (postId === 'post-17' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A single enormous "$55,000" dominates the center of a warm cream background in bold orange (#f07e10) text — taking up roughly 35% of the canvas height. This number is the salary gap between declining and rising IT roles. Below the number, in small warm brown, two rows side by side: on the left, "Help desk: -2.3% since 2021" in muted gray (#a89f9a). On the right, "Cloud / DevOps: +16% since 2019" in green (#618d57). The gap between these two data points is visible and intentional. Below both rows, in even smaller warm brown: "Bureau of Labor Statistics. This is already in the data." Generous empty cream space above the number and below the data rows.

The visual argument: this isn't a prediction — it's already in the published salary data. The number is the answer to "what does my team need to know?"

Headline at top: "$55,000. That's the gap between the IT roles declining and rising." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-17' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two trajectory lines originate from the same starting point on the left side of a deep warm brown canvas and diverge toward the right. The upper line curves boldly upward in green (#618d57) — thick, confident, rising — labeled "System building" in small green text, with "+16% since 2019" at its right end. The lower line curves downward in muted gray (#a89f9a) — thinner, receding — labeled "Task execution" in small muted gray, with "-2.3% since 2021" at its right end. At the shared starting point on the left, a small warm cream circular marker labeled "Same team." in tiny orange (#f07e10) text. Below the two lines, well-separated: "The shift happens in weeks. Not years." in medium bold warm cream. Generous dark space above and around the trajectory lines.

The visual argument: same people, diverging trajectories — and the shift between them happens faster than anyone expects.

Headline at top: "Same people. Different category of work. The shift happens in weeks." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 18: 8 IT teams / 3 groups / dividing line ━━━
  // Hook: Specificity + Contradiction (the skeptics become the builders)

  if (postId === 'post-18' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Three white (#ffffff) rectangular columns with warm brown outlines sit side by side on a warm cream background, equal in width, with gaps between them. Left column: green (#618d57) solid header bar, bold warm brown text below — "Already building." Small warm brown descriptor: "Writing scripts. Frustrated: why can't AI handle all their apps?" Center column: orange (#f07e10) solid header bar, bold warm brown text — "Want to start." Small descriptor: "Leadership pushing. Seen demos. No concrete first step." Right column: blue (#72a5cf) solid header bar, bold warm brown text — "Need proof first." Small descriptor: "Burned before. 60% coverage, called it done." At the bottom of the right column, a small orange (#f07e10) badge: "Moves fastest after seeing it." The badge distinguishes the right column subtly — the columns otherwise feel equal. Generous empty cream space above and below.

The visual argument: three groups exist — but the one you'd least expect (the skeptics) is the most valuable.

Headline at top: "8 IT teams. 3 groups. One dividing line." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-18' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A bold vertical line runs down the exact center of a deep warm brown canvas — thick, solid orange (#f07e10), prominent. The entire composition is organized around this dividing line. On the left side of the line, the text is muted and smaller: "Haven't seen it on their environment." in medium muted gray (#a89f9a) text. Below that in smaller gray: "Skeptical." and "Arms crossed." The left side recedes. On the right side, the text is dominant and bold: "Have seen it on their environment." in medium warm cream (#f7f5f2). Below that in large bold warm cream: "They move the fastest." And below that in very large bold orange (#f07e10): "Every time." The right side commands the canvas through size and contrast. At the very bottom, centered: "The skeptics become the builders." in small regular weight warm cream.

The visual argument: the single line separating the two groups is the only variable that matters. Not budget, not team size, not skill.

Headline at top: "The dividing line isn't budget, team size, or technical skill." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }
}

const posts = [
  { id: 'post-15', date: '2026-02-24', title: 'Three IT directors stuck' },
  { id: 'post-16', date: '2026-02-25', title: 'Demo vs reality question' },
  { id: 'post-17', date: '2026-02-26', title: '$55K salary gap (field)' },
  { id: 'post-18', date: '2026-02-27', title: '8 teams / 3 groups / dividing line' },
];

async function main() {
  console.log('Week 1 — Valli Lane (Marketing / Field Intelligence) — Auto Route');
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
  console.log('Next: Review images, pick winner per post, copy to stitchflow-social/images/valli/');
}

main().catch(console.error);
