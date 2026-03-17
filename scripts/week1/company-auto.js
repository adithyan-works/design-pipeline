import 'dotenv/config';
import { generateImage } from '../../ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/week1/company';
mkdirSync(OUT, { recursive: true });

// Lane: Company (Stitchflow account)
// Visual tone: Product-forward. Screenshots, before/after, Stitchflow branding welcome.
// Outcomes visible: evidence trails, seat savings, automation logs.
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

  // ━━━ POST 70: 42% scrapped AI + context problem ━━━
  // Hook: Specificity (42% stat) + Self-Awareness (the pattern everyone recognizes)

  if (postId === 'post-70' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A single enormous "42%" is centered on a deep warm brown background in bold coral (#eb6548) — the number takes up roughly 35% of the canvas height. It floats in intentional dark space. Below the number in medium warm cream: "of companies scrapped their AI initiatives in 2025." Below that in smaller warm cream: "95% produced no measurable return." Below that in very small warm cream, the reframe: "Not the technology. The context gap." The two stacked statistics together create a picture of scale — and the last line names the real cause.

The visual argument: the failure rate is overwhelming and consistent. The two numbers together establish credibility before the cause is named.

Headline at top: "42% of companies scrapped AI in 2025. The reason isn't the technology." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  if (postId === 'post-70' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A horizontal flow diagram sits on a warm cream background, centered vertically, spanning about 80% of the canvas width. Seven rectangular steps are connected by solid warm brown arrows pointing right. The steps read left to right: "Buy tool" in a green (#618d57) box, "Pilot on clean data" in a muted gray box, "Deploy to real environment" in a muted gray box, "Hit apps without APIs" in an orange (#f07e10) box with slightly larger size, "Undocumented processes" in a coral (#eb6548) box, "Stall" in a coral box, and "Cancel." in a large coral (#eb6548) box — the final box is noticeably larger than the others and feels like a wall. Below the flow, in bold warm brown: "Same pattern. Every time." Generous empty cream space above and below the diagram.

The visual argument: the failure isn't random — it's a predictable sequence that happens every time. The "Cancel." box being largest makes the endpoint feel inevitable.

Headline at top: "42% of companies scrapped their AI initiatives in 2025. The pattern is always the same." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  // ━━━ POST 71: SCIM tax with specific examples ━━━
  // Hook: Insider Secret (you're paying to manage your own users)

  if (postId === 'post-71' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

A clean pricing table sits centered on a warm cream background with generous empty space on all sides. The table has three columns: "App," "Base tier," and "To get SCIM." Three rows of data: First row — Atlassian | Standard plan | "+$4.20/user/month for Atlassian Guard" — the price in bold orange (#f07e10). Second row — Figma | Professional plan | "Enterprise tier (~5x markup)" — in bold orange. Third row — Monday.com | Any plan | "Enterprise only — contact sales" — in bold orange. A warm brown table header above: "The SCIM tax — paying to manage your own users." Below the table, in small bold warm brown: "Browser automation reaches the same admin consoles. No enterprise upgrade required." The orange pricing in the right column dominates the table visually.

The visual argument: specific vendors, specific markups — the tax is systematic, not accidental.

Headline at top: "42% of SaaS apps paywall SCIM. The markup is real." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-71' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two paths to the same outcome sit side by side on a deep warm brown canvas. On the left (about 35% of canvas width, smaller): a vertical sequence showing the SCIM upgrade path — "Upgrade to enterprise tier" in small warm cream, then "Figma: 5x markup" and "Atlassian: +$4.20/user" in small coral (#eb6548) text, then a coral (#eb6548) price tag shape: "+$46,800/year." labeled "Figma alone." The left path feels expensive and heavy. A large bold orange (#f07e10) "OR" sits centered between the two paths, vertically centered. On the right (about 55% of canvas width, dominant): a white (#ffffff) browser window card showing an admin console — a clean user management table visible inside, with user rows and action buttons. Below the browser card: "Admin console." in bold warm cream. A green (#618d57) badge beneath: "No enterprise upgrade required." Below the right panel in medium warm cream: "Stitchflow bypasses the SCIM tax entirely."

The visual argument: two paths to the same action — one costs $46,800/year more. The OR is the entire argument.

Headline at top: "Your vendor is charging you 5x to manage your own users." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 72: Buy vs build (with Stitchflow positioning) ━━━
  // Hook: Contradiction (the default flipped) — Stitchflow provides the infrastructure

  if (postId === 'post-72' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two horizontal equation flows stack vertically on a warm cream background, separated by generous space. The top equation is small and muted (about 15% of canvas height): "Buy tool" followed by a thin gray arrow, "80% right" followed by another arrow, "months of config" followed by another arrow, "still not yours" — all in muted gray (#a89f9a) text. It feels tired and small. The bottom equation is large and dominant (roughly 2.5x taller): "Describe process" followed by a bold solid green (#618d57) arrow, "AI builds in days" followed by another green arrow, "100% yours" — in bold warm brown (#2d201d) text. Below the bottom equation in small warm brown: "Stitchflow provides what you can't build: 100+ integrations, browser automation, identity graph." The size contrast between the two equations makes the shift visual.

The visual argument: new math has replaced old math. The size difference makes it undeniable.

Headline at top: "The buy vs build equation changed. Here's the new math." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-72' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Three overlapping circles in a Venn diagram arrangement are centered on a deep warm brown canvas, each circle rendered as a flat-filled shape with warm brown outlines. The circles overlap in the center, with a small white (#ffffff) intersection area at the center. Left circle in blue (#72a5cf), labeled "AI capability" in white text inside, with small white text below the label: "Builds workflows from context. Public. Available to anyone." Right circle in orange (#f07e10), labeled "Your context" in warm cream text inside, with small text: "Your rules. Your edge cases. Your tribal knowledge. Unique to you." Bottom circle in green (#618d57), labeled "Infrastructure" in white text inside, with small text: "100+ integrations, browser automation, identity graph." At the center overlap of all three circles: a small white (#ffffff) area with tiny bold warm brown text: "Automated workflow." Below all three circles, well-separated: "Remove any one. It breaks." in large bold warm cream.

The visual argument: three ingredients, all required. The Venn diagram makes the dependency visual.

Headline at top: "Three ingredients. Remove any one and it breaks." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }

  // ━━━ POST 73: Admin console IS the API (3 app examples) ━━━
  // Hook: Specificity (3 named apps, exact workflow, real prices)

  if (postId === 'post-73' && variant === 'a') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Three white (#ffffff) rectangular app cards with warm brown outlines sit side by side on a warm cream background, equal in width, with clean gaps between them. Each card has a colored header bar at the top. First card: a red (#CC0000 — slightly muted) header bar. App label: "Adobe Creative Cloud" in small warm brown. Price in orange (#f07e10): "$55/seat/month." Below: a short flow in small warm brown: "Admin Console → search user → remove." Time badge in green (#618d57): "45 seconds." Below that: a small coral badge "No API" and a green badge "Browser automation ✓". Second card: a teal header bar. App label: "ChatGPT Enterprise" in small warm brown. Price: "$30/seat/month" in orange. Flow: "Admin → Usage → export data." Coral badge: "No usage API" and green badge: "Browser automation ✓". Third card: a purple header bar. App label: "Figma" in small warm brown. Flow: "Admin → Members → verify access." Coral badge: "No deprovisioning API" and green badge: "Browser automation ✓". Cards float with generous cream space above and below.

The visual argument: three specific apps, all without APIs, all automated. The consistency across the three cards makes the point.

Headline at top: "3 apps without APIs. All automated. Same evidence trail." in bold Geist, sentence case, warm brown (#2d201d).

${STYLE_LIGHT}`;
  }

  if (postId === 'post-73' && variant === 'b') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

Two white (#ffffff) rectangular panels sit side by side on a deep warm brown canvas, with a bold orange (#f07e10) arrow pointing from left to right between them. The left panel (about 40% of canvas width) has a coral (#eb6548) header bar at the top labeled "Before — Adobe Creative Cloud, $55/seat." Inside the panel in small warm cream: "IT admin logs in manually." Below that: "Searches for user." Below: "Clicks Remove." Below: "Hopes it worked." Below: "No record." At the bottom of the left panel, a small coral badge: "Compliance gap." The right panel (about 50% of canvas width — slightly larger) has a green (#618d57) header bar labeled "After — Stitchflow." Inside in small warm cream: "Trigger fires." Below: "Browser agent opens admin console." Below: "Navigates to user." Below: "Removes access." Below: "Evidence logged automatically." Two green badges at the bottom: "Evidence: ✓" and "$55/seat reclaimed" in orange (#f07e10). The arrow between panels is the transformation.

The visual argument: the before is manual, undocumented, risky. The after is automated, logged, and recovers $55/seat. Specific app, specific price, specific outcome.

Headline at top: "Adobe Creative Cloud has no API. That's not an excuse anymore." in bold Geist, sentence case, warm cream (#f7f5f2).

${STYLE_DARK}`;
  }
}

const posts = [
  { id: 'post-70', date: '2026-02-24', title: '42% scrapped AI + context problem' },
  { id: 'post-71', date: '2026-02-25', title: 'SCIM tax with specific examples' },
  { id: 'post-72', date: '2026-02-26', title: 'Buy vs build (Stitchflow positioning)' },
  { id: 'post-73', date: '2026-02-27', title: 'Admin console IS the API (3 examples)' },
];

async function main() {
  console.log('Week 1 — Company Lane (Stitchflow account) — Auto Route');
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
  console.log('Next: Review images, pick winner per post, copy to stitchflow-social/images/company/');
}

main().catch(console.error);
