import 'dotenv/config';
import { generateImage } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/sales-test';
mkdirSync(OUT, { recursive: true });

// Style: Anthropic Editorial with Hook Mechanisms
// Reference: styles/anthropic-editorial.md, references/hook-strategies.md

function makeStyleSuffix(bgColor, bgName) {
  const textColor = bgColor === '#1e1614' ? '#f7f5f2' : '#2d201d';
  const subtleLineColor = bgColor === '#1e1614' ? '#2a2220' :
                          bgColor === '#f7f5f2' ? '#ede8e2' :
                          bgColor === '#dcc8b8' ? '#cbb8a8' : '#ede8e2';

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
    { color: '#dcc8b8', name: 'Warm clay' }, // Finance = warmth
  ],
  post11: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#618d57', name: 'Success green' }, // Outcome = success
  ],
  post21: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#72a5cf', name: 'Trust blue' }, // Transformation = trust
  ],
};

function makePrompt(postId, bgColor, bgName) {
  const style = makeStyleSuffix(bgColor, bgName);
  const textColor = bgColor === '#1e1614' ? 'warm cream (#f7f5f2)' : 'warm brown (#2d201d)';

  if (postId === 'post3') {
    // Hook: Insider Secret + Scale Contrast + Specificity
    // Format: Data visualization
    // Content: "200 Zoom licenses" → "How many host meetings?" → Silence
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: SCALE CONTRAST showing license waste through dramatic size difference.

On a ${bgName} (${bgColor}) background:

CENTER — Two visual elements showing the gap:

LEFT SIDE (60% of space) — A large, bold "200" in massive orange (#f07e10) numbers
- Below it: "Zoom Pro licenses" in medium ${textColor}
- Below that: Small text "$2,940/month" in muted gray (#a89f9a)
- This number is HUGE, dominant, impossible to miss

RIGHT SIDE (40% of space) — A tiny, pathetic number
- Small "?" or "~15" in muted gray (#a89f9a)
- Below it: "actually host meetings" in small ${textColor}
- This number is TINY compared to 200 — visibly sad and small
- Maybe with a small Zoom blue (#2D8CFF) video camera icon

The SIZE CONTRAST is the entire story. 200 is massive and bold. The usage number is tiny and uncertain. The visual gap between them IS the waste.

BOTTOM CENTER — Small text in muted gray: "Long silence."

Headline above: "How many people actually host meetings?" in bold sentence case, ${textColor}.
Below the visual: "That silence is the entire pitch. Every single time." in smaller regular weight.

The visual story: They're paying for 200. They don't know who uses it. The silence reveals they never looked. Scale contrast = waste revealed.

${style}`;
  }

  if (postId === 'post11') {
    // Hook: Specificity + Product UI + Timeframe Tension
    // Format: Product UI mockup (Slack message)
    // Content: Slack completeness report with 47/44/3 numbers, "Two minutes"
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: PRODUCT UI MOCKUP — Actual Slack completeness report message after offboarding.

On a ${bgName} (${bgColor}) background:

CENTER — A large floating white card (#ffffff) showing a realistic Slack message:

The card looks like a real Slack message with:
- TOP: Small Slack logo (purple #4A154B colorful hashtag shape) + "Stitchflow Bot" in bold
- TIMESTAMP: "2 minutes ago" in small gray (#a89f9a)
- MESSAGE HEADER: "Offboarding completed for Alex Chen" in bold black

MAIN CONTENT (inside the white card):
A clean, structured report with LARGE numbers:

✅ "47 apps checked" — green checkmark (#618d57), number "47" in BOLD LARGE orange (#f07e10)
✅ "44 deprovisioned" — green checkmark (#618d57), number "44" in BOLD LARGE green (#618d57)
⚠️ "3 flagged for review" — orange warning triangle, number "3" in BOLD LARGE orange (#f07e10)

Below that, a small collapsible section:
"📎 Evidence attached (3 files)" in smaller text with gray file icons

At the bottom of the card:
Two Slack-style action buttons:
- "View full report" (outlined button in blue #72a5cf)
- "Review exceptions" (outlined button in orange #f07e10)

The Slack message card should look REAL — like an actual Slack bot message with proper spacing, hierarchy, and Slack's characteristic clean UI design. The numbers (47, 44, 3) should be LARGE and immediately visible at thumbnail size.

Headline above the card: "This landed in Slack 2 minutes after someone left." in bold sentence case, ${textColor}.

Below the card in smaller text: "No screenshots. No spreadsheet. Just evidence across every app."

The visual story: Real output. Specific numbers. Complete evidence. Two minutes. This is what actually lands in their Slack.

${style}`;
  }

  if (postId === 'post21') {
    // Hook: Timeframe Tension + Contradiction (hope → evidence)
    // Format: Flow diagram - Before/After
    // Content: "7 steps, 3 hours, hope" vs "1 form, 2 minutes, evidence"
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: BEFORE/AFTER FLOW CONTRAST showing old manual chaos vs new automated completeness.

On a ${bgName} (${bgColor}) background:

LEFT SIDE (40% of canvas) — "BEFORE" — Manual chaos flow in muted colors:

Label above: "Before" in small ${textColor}

A vertical flow of 7 small rounded rectangles in muted gray/beige (#a89f9a), stacked vertically:
1. "Open browser" (browser icon)
2. "Check app 1" (small app icon)
3. "Screenshot" (camera icon)
4. "Check app 2" (small app icon)
5. "Forget apps" (question mark icon)
6. "Hope it's done" (uncertain icon)
7. "Close ticket" (checkmark icon)

Steps connected by dotted lines (not solid — this is fragile). The flow looks messy, uncertain, manual labor.

Below the flow: "3 hours" in small muted gray, with a small clock icon showing time wasted.

At bottom: Small text "Hope for the best" in italics, muted gray.

RIGHT SIDE (60% of canvas) — "AFTER" — Automated flow in vibrant brand colors:

Label above: "After" in small ${textColor}

A clean horizontal arrow or single large rounded rectangle:
1. "Fill form" in purple (#9d88cc) with form icon
   ↓ (big arrow)
2. "Automated check" in blue (#72a5cf) with automation/gear icon
   ↓ (big arrow)
3. "Evidence report" in green (#618d57) with document/checkmark icon

Below the flow: "2 minutes" in HUGE BOLD orange (#f07e10) numbers — dominant, impossible to miss.

At bottom: Bold text "Evidence across every app" in ${textColor}.

The CONTRAST between messy 7-step vertical chaos (left, muted, uncertain) and clean 3-step automated flow (right, colorful, confident) IS the visual story. Old = fragile hope. New = complete evidence.

Headline at top: "Seven steps became one. Three hours became two minutes." in bold sentence case, ${textColor}.

Below the visual: "Not faster. Fundamentally different." in smaller regular weight.

The visual story: Not just speed. A paradigm shift. Manual hope becomes automated evidence. 7 steps → 3 steps. 3 hours → 2 minutes. Chaos → clarity.

${style}`;
  }
}

async function main() {
  console.log('Sales Test — Hook Evaluation + Anthropic Editorial');
  console.log('Model: gemini-3-pro-image-preview');
  console.log('Hook mechanisms applied per post\n');

  const posts = [
    {
      id: 'post3',
      title: 'Zoom licenses silence (Data viz)',
      hook: 'Insider Secret + Scale Contrast'
    },
    {
      id: 'post11',
      title: 'Slack completeness report (Product UI)',
      hook: 'Specificity + Product UI'
    },
    {
      id: 'post21',
      title: 'Before/After transformation (Flow diagram)',
      hook: 'Timeframe Tension + Contradiction'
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
