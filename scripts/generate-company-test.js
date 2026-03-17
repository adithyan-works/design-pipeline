import 'dotenv/config';
import { generateImage } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/company-test';

// Style: Anthropic Editorial — Visual Storytelling
// Strategy: Match concept to visual format (object metaphor, flow diagram, product UI)
// Reference: styles/anthropic-editorial.md + learnings from jay-v6

function makeStyleSuffix(bgColor, bgName) {
  const textColor = bgColor === '#1e1614' ? '#f7f5f2' : '#2d201d';
  const subtleLineColor = bgColor === '#1e1614' ? '#2a2220' :
                          bgColor === '#f7f5f2' ? '#ede8e2' :
                          bgColor === '#d4ddd4' ? '#c4cdc4' :
                          bgColor === '#d5cee0' ? '#c5bed0' : '#cbb8a8';

  return `
Style: Premium SaaS editorial marketing image inspired by Anthropic and Claude marketing materials. ${bgName} (${bgColor}) background fills the entire canvas edge-to-edge. Very subtle organic curved lines in ${subtleLineColor} add minimal texture — barely visible, like Anthropic's materials.

Typography: Clean modern sans-serif (Geist or Inter). ${textColor} for all text — never pure black. Headlines bold, sentence case only. Labels LARGE and HIGH CONTRAST — must be legible at thumbnail size.

Colors: ${textColor} text, blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills.

The image must tell a story through VISUAL OBJECTS or VISUAL FLOW — not text layouts. Someone scrolling LinkedIn should understand the message from the SHAPES before reading text.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects, circuit line patterns, crossed-out elements, footer separator lines, cartoon elements, puzzle pieces, lightbulbs, shields, icebergs.`;
}

// Background variants per post
const bgVariants = {
  post1: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#eb6548', name: 'Alert coral' }, // Pain = urgency color
  ],
  post10: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#d4ddd4', name: 'Sage green' }, // Before/After = transformation
  ],
  post45: [
    { color: '#f7f5f2', name: 'Warm cream' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#618d57', name: 'Success green' }, // Outcome = success
  ],
};

function makePrompt(postId, bgColor, bgName) {
  const style = makeStyleSuffix(bgColor, bgName);
  const textColor = bgColor === '#1e1614' ? 'warm cream (#f7f5f2)' : 'warm brown (#2d201d)';

  if (postId === 'post1') {
    // Pain Post - Visual Object Metaphor: Browser tab chaos vs. automation
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: A CASCADE OF BROWSER TABS as a physical visual metaphor for offboarding chaos.

On a ${bgName} (${bgColor}) background:

CENTER-LEFT — A messy cascade of browser tabs spilling downward like falling dominoes or stacked cards about to collapse:
- Each tab rendered as a small browser-tab-shaped rectangle with recognizable app names
- Tabs labeled: "Figma", "ChatGPT", "Google Drive", "Slack", "Jira", "Adobe", "GitHub", "Notion", etc. (30 visible tabs total)
- The tabs are chaotic — overlapping, tilted at different angles, some partially visible
- Colors match real app brand colors (Figma purple/orange, ChatGPT teal, Slack purple, etc.)
- The cascade looks unstable, overwhelming, about to topple

BOTTOM-RIGHT — A tiny calendar icon or clock showing "3 months later" in muted gray (#a89f9a)
- Small, pathetic, showing that time passed while this chaos remained

TOP-LEFT — A small checkmark or "ticket closed" icon in green (#618d57)
- Shows IT "closed the ticket" but the problem persists

The VISUAL STORY: IT closed 30 tabs manually, thought they were done, but 3 months later the access still exists. The cascade of tabs is the overwhelming manual work. The tiny "3 months" marker is the scary aftermath.

Headline above: "Your offboarding process:" in bold sentence case, ${textColor}.
Below the visual: "Three months later, they still have access." in smaller regular weight.

The browser tabs should look premium — not cartoon browser windows, but clean flat-illustrated tab shapes with real app brand colors and legible app names.
${style}`;
  }

  if (postId === 'post10') {
    // Before/After - Flow Diagram Contrast
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: BEFORE/AFTER FLOW CONTRAST showing old manual process vs. new automated flow.

On a ${bgName} (${bgColor}) background:

LEFT SIDE (40% of canvas) — "BEFORE" — Manual chaos flow in muted colors:
A vertical flow of 7 steps, each represented by a small rectangle or rounded pill shape in muted gray/beige (#a89f9a):
1. "HR ticket" (envelope icon)
2. "30 browser tabs" (cascade icon)
3. "Manual checks" (checklist icon)
4. "Screenshots" (camera icon)
5. "Missed apps" (question mark icon)
6. "Close ticket" (checkmark icon)
7. "2 days later..." (clock showing 48h)

Steps connected by dotted lines (not arrows — this is chaotic, not streamlined). The flow looks messy and fragile.

Label above: "Before" in small ${textColor}.

RIGHT SIDE (60% of canvas) — "AFTER" — Automated flow in vibrant brand colors:
A clean horizontal flow of 3 steps, each a clean rounded rectangle:
1. "Slack form" in purple (#9d88cc) with Slack icon
2. "Automated workflow" in blue (#72a5cf) with gear/automation icon
3. "Completeness report" in green (#618d57) with document/checkmark icon

Below the flow: "2 minutes" in large bold orange (#f07e10) numbers.

Steps connected by solid arrows pointing right — clean, confident, automated.

Label above: "After" in small ${textColor}.

The CONTRAST between the messy 7-step vertical flow (left) and the clean 3-step horizontal flow (right) IS the visual story. Old = chaos. New = streamlined automation.

Headline at top center: "Seven steps and two days. Or one form and two minutes." in bold sentence case, ${textColor}.

${style}`;
  }

  if (postId === 'post45') {
    // Outcome Shot - Product UI Mockup: Slack message
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Visual concept: PRODUCT UI MOCKUP — Actual Slack completeness report message.

On a ${bgName} (${bgColor}) background:

CENTER — A large floating white card (#ffffff) showing a realistic Slack message:

The card looks like a real Slack message with:
- TOP: Small purple (#4A154B) Slack icon + "Stitchflow Bot" in bold
- TIMESTAMP: "2 minutes ago" in small gray
- MESSAGE HEADER: "Offboarding completed for Alex Chen" in bold black

MAIN CONTENT (inside the white card):
A clean, structured report with:

✅ "47 apps checked" — green checkmark, bold number
✅ "44 deprovisioned" — green checkmark, bold number
⚠️ "3 flagged for review" — orange warning triangle, bold number

Below that, a small collapsible section:
"📎 Evidence attached (3 files)" in smaller text

At the bottom of the card:
Two Slack-style action buttons:
- "View full report" (outlined button in blue #72a5cf)
- "Review exceptions" (outlined button in orange #f07e10)

The Slack message card should look REAL — like an actual Slack bot message with proper spacing, hierarchy, and Slack's characteristic clean UI design.

Headline above the card: "This landed in Slack 2 minutes after someone filled out a form." in bold sentence case, ${textColor}.

Below the card in smaller text: "This replaces 2 days of manual work and a spreadsheet nobody trusts."

${style}`;
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log('Company Posts Test — Anthropic Editorial Visual Storytelling');
  console.log('Model: gemini-3-pro-image-preview');
  console.log('Strategy: Match concept to visual format\n');

  const posts = [
    { id: 'post1', title: 'Your offboarding process (browser tab chaos)' },
    { id: 'post10', title: 'Before/After (flow contrast)' },
    { id: 'post45', title: 'Slack completeness report (product UI)' },
  ];

  for (const post of posts) {
    const variants = bgVariants[post.id];
    console.log(`\n━━━ ${post.id}: "${post.title}" ━━━`);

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
