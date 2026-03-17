import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/week1/jayanth';
mkdirSync(OUT, { recursive: true });

// Lane: Jayanth (Co-founder)
// Visual tone: Bold, high-contrast. Dramatic size contrasts, before/after, comparison/"vs" layouts. Sharp, punchy.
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

  // ━━━ POST 14: K-shape salary + teams jump in weeks ━━━
  // Hook: Contradiction (same people, radically different trajectories, in weeks not years)

  if (postId === 'post-14' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two vertical bars stand side by side on a deep warm brown background. The left bar is short and muted gray (#a89f9a) — roughly one-quarter the canvas height — labeled "Help desk" in small warm cream below, with "-2.3% since 2021" even smaller below that. The right bar is tall — roughly three-quarters of the canvas height — filled in blue (#72a5cf), labeled "Cloud / DevOps" in small warm cream below, with "+16% since 2019" below that. A bold, thick orange (#f07e10) curved arrow sweeps from just above the top of the left bar, arching upward and landing at the top of the right bar. On the arc of the arrow, in small warm cream text: "Teams make the jump in weeks." Between the two bars, the number "$55,000" appears in medium orange, indicating the salary gap. The arrow is the story — it bridges the gap and makes the jump feel possible.

The visual argument: the gap exists, but it's crossable — and the crossing happens fast.

Headline at top: "IT careers are splitting. The jump takes weeks, not years." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  if (postId === 'post-14' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A horizontal timeline line runs across the center of a warm cream background. On the left side of the timeline, clustered closely together: four small task labels in muted gray (#a89f9a) — "Manual offboarding," "Spreadsheet tracking," "Tab-juggling," "Ticket by ticket." Stacked vertically, compact, feeling heavy. A small warm brown label beneath: "The same team." On the right side of the timeline, also clustered: the same team's new work, now in bold larger text — "Workflow design," "Automation," "System building" — in warm brown (#2d201d), feeling open and spacious. A small orange (#f07e10) label beneath: "4 weeks later." Between the two clusters along the timeline line, a small label directly on the line: "4 weeks." Generous empty cream space above and below the timeline.

The visual argument: same people, same team, radically different work — the distance is weeks.

Headline at top: "Same team. Different category of work. 4 weeks." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  // ━━━ POST 15: Build in a week / infrastructure gap ━━━
  // Hook: Insider Secret (vendors skip the infrastructure — that's the gap)

  if (postId === 'post-15' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two text elements sit on a warm cream background, positioned with extreme size contrast. On the left side, small and visually receding: "6 months" in muted gray (#a89f9a) text at roughly 6% of the canvas height — small, quiet, belonging to a different era. On the right side, enormous and dominant: "Days." in bold orange (#f07e10) text at roughly 35% of the canvas height — approximately 5x the visual size of "6 months." The right word commands most of the canvas. Below both elements, in medium warm brown text centered beneath them: "Workflow: days. Infrastructure: years. Vendors skip step 2." This single line is the entire argument.

The visual argument: time to build has collapsed — but only for the workflow. What's underneath took years. The size contrast between "6 months" and "Days." tells the first half; the line below tells the rest.

Headline at top: "Build in a week. Vendors don't mention what's underneath." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-15' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A small, clean white (#ffffff) card floats in the upper portion of a deep warm brown canvas, labeled "Workflow: built in days." in small warm cream text with a green (#618d57) check indicator beside it. The card is clean, minimal, achievable-looking — and it occupies only about 15% of the vertical canvas space. Below it, taking up the remaining 60% of the canvas height, are three stacked solid color bands — each wider than the one above, creating a foundation structure that dwarfs the card above. The top band is blue (#72a5cf), labeled "100+ deep integrations" in white (#ffffff) bold text. The middle band is orange (#f07e10), labeled "Browser automation — 40% of apps have no API" in white bold text. The bottom band is purple (#9d88cc), labeled "Identity graph — reconciliation across every app" in white bold text. A small warm cream label on the right side of the bands: "Years to build. Vendors don't have this." The three foundation bands together are visually 4x heavier than the tiny card above.

The visual argument: the workflow is the easy part. The foundation it requires is enormous.

Headline at top: "The workflow is the easy part." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 16: 95% fail / demo vs reality ━━━
  // Hook: Weaponized Self-Awareness (the demo lie everyone recognizes)

  if (postId === 'post-16' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A single enormous "95%" is perfectly centered on a deep warm brown background, rendered in bold orange (#f07e10) — the number takes up roughly 40% of the canvas height, floating alone in intentional darkness. Below the number in medium warm cream: "of AI projects. Zero measurable return." Slightly smaller below that in warm cream: "MIT Sloan, 2024." Below that in small warm cream, the sharp reframe: "Not a technology failure. A context failure." And even smaller at the very bottom: "Your environment has 60 apps. The demo had 5." The number draws the eye; the last line delivers the argument.

The visual argument: the failure rate is massive and the reason is specific — not the technology, the gap between demo and reality.

Headline at top: "95% of AI projects produce no measurable return. The reason isn't what you think." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  if (postId === 'post-16' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two rectangular white (#ffffff) panels sit side by side on a warm cream background. Left panel (about 35% of canvas width): green (#618d57) header bar across the top labeled "Demo" in white text. Inside, a neat checklist — four rows with green checkmarks: "5 apps," "Clean data," "Standard flows," "No edge cases." Perfectly ordered. Right panel (about 55% of canvas width — noticeably larger): coral (#eb6548) header bar labeled "Your environment" in white text. Inside, a denser list — seven rows in warm brown: "60+ apps," "40% without APIs," "Identity format mismatches," "Processes in someone's head," "Edge cases nobody documented." No checkmarks — just facts. Below both panels centered, in bold warm brown: "Every vendor demos on the left. Every team deploys on the right." The size difference between panels makes the argument before the text is read.

The visual argument: the demo is curated; the reality is messy. The size difference is the lie.

Headline at top: "Every AI demo runs on demo data." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  // ━━━ POST 17: Tuesday afternoon demo call (specificity) ━━━
  // Hook: Specificity + POV Disguise (you recognize this exact scenario)

  if (postId === 'post-17' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A browser window mockup floats on a warm cream background, centered slightly to the left, occupying about 65% of the canvas width and 60% of the canvas height. The browser chrome at the top shows a row of twenty-three narrow packed tabs — dense and claustrophobic. Several tab labels are legible: "offboarding-checklist.xlsx" with a green spreadsheet favicon, "Okta — deactivate user" with a blue Okta favicon, "Kandji MDM" with a teal favicon, "Navan — travel" with an orange favicon, "Google Workspace admin" with Google's multicolor favicon, "Jira #4821" with a blue Jira favicon. Additional tabs are packed in, labels mostly cut off. Inside the browser window: a spreadsheet grid is visible with column headers "App | Offboarded | Last checked" and several rows of app names with checkbox columns. To the right of the browser window, in warm brown text: "Tuesday afternoon." and below that: "Fourth sales call this week." Below the browser window in small warm brown: "23 browser tabs. A spreadsheet. Manual deprovisioning."

The visual argument: this is the prospect's actual screen — the specificity creates recognition before any explanation.

Headline at top: "Prospect shares screen. This is what we saw." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-17' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A horizontal timeline bar runs across the center of a deep warm brown canvas, marked at four evenly-spaced points with small circular markers. The progression from left to right grows in emphasis. First marker (leftmost): a small warm cream circle, label below in muted small text: "Min 5 — Skepticism. Arms crossed." Second marker: slightly larger circle, label in medium warm cream: "Min 10 — 'Wait, that's our Navan setup.'" Third marker: medium circle with label in warm cream, slightly larger: "Min 15 — 'Can you also handle...'" Fourth marker (rightmost): a prominent orange (#f07e10) filled circle, visibly larger than the others, with label below in bold warm cream at 2x the font size of the first: "Min 20 — Designing their second workflow." The entire timeline reads left-to-right as a crescendo — skeptic to builder in twenty minutes.

The visual argument: the most skeptical prospects become the most engaged builders. The timeline shows the transformation.

Headline at top: "The most skeptical teams move fastest once they see their environment." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }
}

const posts = [
  { id: 'post-14', date: '2026-02-24', title: 'K-shape salary + team jump' },
  { id: 'post-15', date: '2026-02-25', title: 'Build in a week / infrastructure gap' },
  { id: 'post-16', date: '2026-02-26', title: '95% fail / demo vs reality' },
  { id: 'post-17', date: '2026-02-27', title: 'Tuesday afternoon demo call' },
];

async function main() {
  console.log('Week 1 — Jayanth Lane (Co-founder) — Auto Route');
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
  console.log('Next: Review images, pick winner per post, copy to stitchflow-social/images/jayanth/');
}

main().catch(console.error);
