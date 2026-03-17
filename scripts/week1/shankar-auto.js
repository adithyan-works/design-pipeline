import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/week1/shankar';
mkdirSync(OUT, { recursive: true });

// Lane: Shankar (CTO / Technical Co-founder)
// Visual tone: Technical authority, calm, measured. Architecture diagrams, data flow, system diagrams. Not cluttered.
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

  // ━━━ POST 33: Context failure architecture ━━━
  // Hook: Insider Secret (why 95% fail — technical diagnosis, context not technology)

  if (postId === 'post-33' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two vertical flow paths stand side by side on a warm cream background, each showing a sequence of steps from top to bottom with thin arrows between them. The left path is muted and smaller: a series of three small gray rectangles connected by thin gray arrows, labeled from top to bottom — "Pick tool," "Demo," "Deploy," and finally a coral (#eb6548) terminal rectangle labeled "Hit wall." The path feels short, thin, and blocked. The right path is taller, bolder, and dominant: four clean white (#ffffff) rectangles with warm brown (#2d201d) outlines, connected by solid green (#618d57) arrows, labeled from top to bottom — "Document your process," "Every rule and exception," "AI builds workflow," and a final green (#618d57) filled rectangle labeled "Deploys." Between the two paths at their starting points, a small label: "Same starting point." The paths diverge immediately from there. Generous empty cream space above and below both flows.

The visual argument: the architectural decision at the start — tool first vs context first — determines the entire outcome.

Headline at top: "95% of AI projects hit the same wall. We built from the other direction." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-33' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A dense grid of app name tiles occupies the center of a deep warm brown canvas, arranged in roughly five rows and eight columns. Each tile is a small white (#ffffff) rectangular card with the app name in small warm cream text: Okta, Google Workspace, Slack, GitHub, Jira, Zoom, Adobe, ChatGPT, Kandji, Figma, Navan, Salesforce, HubSpot, Dropbox, and others. Approximately half the tiles have a small orange (#f07e10) "No API" badge in their top-right corner. The grid feels dense and impenetrable. A thin solid warm cream horizontal line runs across the bottom edge of the grid. Below the line, in small warm cream text: "Where most projects stop." Above the grid at the top of the canvas in small warm cream: "60+ apps. Every environment looks like this." Generous dark space on the left and right sides of the grid.

The visual argument: the wall isn't a metaphor — it's 60+ apps, half without APIs, and it's real.

Headline at top: "The wall is always the same. Context." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 34: Build-time vs run-time architecture ━━━
  // Hook: Insider Secret (CISOs approve this because runtime is deterministic)

  if (postId === 'post-34' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two rectangular white (#ffffff) boxes with warm brown (#2d201d) outlines sit side by side on a warm cream background, separated by a clear gap. The left box (about 40% of canvas width) has a purple (#9d88cc) header bar at top labeled "Build time" in white text. Inside: "AI / LLM" as a small purple badge, "Workflow synthesis" in warm brown below, "Every rule. Every edge case." in smaller warm brown. At the bottom of the box: "Intelligence here." in small warm brown. The right box (about 50% of canvas width — slightly larger) has a green (#618d57) header bar labeled "Run time" in white text. Inside: "Deterministic execution" in large bold warm brown, "Same result every time" below in medium warm brown, "Logged evidence trail" in smaller warm brown, "No LLM inference at runtime" in even smaller warm brown. At the bottom: "Reliability here." in bold green text. Between the two boxes, a solid orange (#f07e10) arrow pointing right, labeled "Build once. Run forever." in small warm brown above the arrow.

The visual argument: intelligence lives in build time; reliability lives in run time. Keeping them separate is the architecture.

Headline at top: "AI builds the workflow. Determinism runs it." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-34' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A large semicircular gauge or dial is centered on a deep warm brown canvas, occupying the central 60% of the canvas width and about 50% of the canvas height. The dial face is divided into two distinct zones by a clean vertical line through the center. The left zone is labeled "Build time" in small warm cream text and filled with a subtle purple (#9d88cc) tint — its label beneath reads "Variability — expected." The right zone is labeled "Run time" in small warm cream text and filled with a subtle green (#618d57) tint — its label beneath reads "Predictability — required." A single bold needle arrow points decisively to the RIGHT zone (run time), rendered in orange (#f07e10), thick and unambiguous. Below the entire dial, in medium warm cream: "CISOs approve this. Auditors verify it." Generous dark space above the dial.

The visual argument: we made a deliberate architectural decision — put all variance in build time, lock run time to predictability. The needle shows where we landed.

Headline at top: "The hardest decision: keeping AI out of the runtime." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 35: SCIM tax + browser automation ━━━
  // Hook: Insider Secret (systematic SCIM paywalling — you're paying to manage your own users)

  if (postId === 'post-35' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A clean pricing comparison table sits centered on a warm cream background, floating with generous empty space on all sides. The table has four columns: "App," "Base price," "With SCIM," and "Markup." Five rows of data, each row clean and clearly separated: GitHub | $4/user/mo | $21/user/mo | 5.25x — the "5.25x" in large bold orange (#f07e10). HubSpot | $800/mo | $3,200/mo | 4.0x — in bold orange. Figma | $16/user/mo | $55/user/mo | 3.4x — in bold orange. Dropbox | $12/user/mo | $36/user/mo | 3.0x — in bold orange. Slack | $8.75/user/mo | $19/user/mo | 2.2x — in bold orange. The markup column numbers are the visual dominant — large, orange, impossible to ignore. A warm brown header above the table reads "The SCIM tax (per 100 users)" in bold. Below the table in small warm brown: "You're paying 2-5x to manage your own users."

The visual argument: the numbers speak for themselves. The orange markup column is the entire story.

Headline at top: "42% of SaaS apps paywall SCIM. The markup: 2-5x." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-35' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two white (#ffffff) cards with warm brown (#2d201d) outlines sit side by side on a deep warm brown canvas, separated by a clear central gap. The left card (about 40% of canvas width) shows a browser window mockup — browser chrome at top with address bar showing an admin console URL, and inside the browser: a user management table with rows of user names, role labels, and "Remove" buttons visible in each row. Below the left card: "Admin console." in small warm cream, and a small green (#618d57) badge: "No enterprise upgrade required." The right card (about 40% of canvas width) shows a code/API schema mockup — a clean dark (#2d201d) code block with: "DELETE /users/{id}" in white (#ffffff) monospace text with a green (#618d57) checkmark, and below it: "SCIM — requires enterprise tier." in small coral (#eb6548) text. A large bold "=" in orange (#f07e10) sits centered between the two cards — prominent, taking up most of the gap height. Below both cards in medium warm cream: "Same action. Same outcome. Different channel."

The visual argument: the admin console and the SCIM API achieve identical results — one just doesn't require a 5x upgrade.

Headline at top: "The admin console is the API." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 36: Trust architecture / 3 layers / blast radius separation ━━━
  // Hook: Insider Secret (security architecture most vendors don't have)

  if (postId === 'post-36' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Three horizontal rectangular bands stack vertically on a warm cream background, centered in the canvas with each band slightly narrower than the one below it — forming a subtle pyramid structure. The bottom band (widest) is filled with blue (#72a5cf) and labeled in white (#ffffff) bold text on the left: "Layer 1 — Browser automation." Smaller white text inside: "Runs locally. Uses existing SSO. No credentials stored." On the right end of the band, a small white badge: "Blast radius: browser access only." The middle band (slightly narrower) is filled with green (#618d57), labeled in white bold: "Layer 2 — API integrations." Smaller white text: "OAuth, scoped per-connection. Minimum access." Right badge: "Blast radius: one app's API scope." The top band (narrowest) is filled with purple (#9d88cc), labeled in white bold: "Layer 3 — Orchestration." Smaller white text: "Coordinates actions. Holds no credentials." Right badge: "Blast radius: none." Generous empty cream space above and below the stack.

The visual argument: each layer is isolated — a breach in one doesn't reach the others. The pyramid shape makes the isolation visual.

Headline at top: "When you automate 50+ apps, blast radius separation is the architecture." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-36' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two distinct compositions sit side by side on a deep warm brown canvas. On the left (about 35% of canvas width, smaller): a single large white (#ffffff) rectangular box with a coral (#eb6548) outline border, labeled "Central credential vault" in small warm cream text at the top. Inside the box: a dense cluster of small app name labels — Okta, Figma, GitHub, Slack, and others — packed together. A thin coral ring surrounds the entire box. Below the box: "Single point of compromise." in small coral text. An "×" mark in coral sits above the box. On the right (about 55% of canvas width, dominant): three separate small circles, well-spaced from each other, each containing a single short label. Blue circle: "Browser session." Green circle: "API token." Purple circle: "Orchestration — no credentials." The circles do not touch each other. A green checkmark floats above this arrangement. Below all three circles in medium warm cream: "No single component can access everything." Generous dark space in the background around both compositions.

The visual argument: the vault is dangerous; isolated components are safe. Separation IS the security model.

Headline at top: "A compromise in browser automation doesn't expose API credentials." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }
}

const posts = [
  { id: 'post-33', date: '2026-02-24', title: 'Context failure architecture' },
  { id: 'post-34', date: '2026-02-25', title: 'Build-time vs run-time' },
  { id: 'post-35', date: '2026-02-26', title: 'SCIM tax + browser automation' },
  { id: 'post-36', date: '2026-02-27', title: 'Trust architecture / 3 layers' },
];

async function main() {
  console.log('Week 1 — Shankar Lane (CTO) — Auto Route');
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
  console.log('Next: Review images, pick winner per post, copy to stitchflow-social/images/shankar/');
}

main().catch(console.error);
