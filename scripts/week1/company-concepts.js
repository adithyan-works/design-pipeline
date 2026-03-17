import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'prompts/week1/company';
mkdirSync(OUT, { recursive: true });

// Lane: Company (Stitchflow account) — Week 1 concept options
// Product-forward. Before/after, Stitchflow outcomes, specific apps and prices.

export const concepts = {

  'post-70': {
    date: '2026-02-24',
    title: '42% scrapped AI + context problem',
    hookMechanism: 'Specificity (42% + 95% stats) + Self-Awareness (the failure pattern is predictable).',
    options: {
      a: {
        label: 'Two stats stacked: "42%" and "95%" — scale of failure',
        approach: 'Dual stat hero — two numbers tell the full story',
        scene: `On a deep warm brown canvas, two numbers stack vertically with generous space between them. "42%" at the top in large bold coral (#eb6548), taking up roughly 25% canvas height. Below it in small warm cream: "of companies scrapped AI initiatives in 2025." Below that, a thin warm brown horizontal dividing line. Below the line: "95%" in medium orange (#f07e10), taking up roughly 18% canvas height. Below in small warm cream: "produced no measurable return." And below that, very small: "Not the technology. The context gap." The two numbers together establish the scale; the final line names the cause.`,
        argument: 'Two failure stats stacked — the scope is overwhelming, and the cause is specific.',
        background: 'deep warm brown #1e1614',
        headline: '"42% of companies scrapped AI in 2025. The reason isn\'t the technology." — bold, sentence case, warm cream',
      },
      b: {
        label: 'The failure loop — a flow diagram ending at "Cancel."',
        approach: 'Flow diagram — the predictable failure sequence',
        scene: `A horizontal flow diagram on a warm cream background, centered vertically, spanning about 80% canvas width. Seven rectangular steps connected by solid warm brown arrows pointing right. Steps from left to right: "Buy tool" in a green (#618d57) box, "Pilot on clean data" in muted gray, "Deploy to real environment" in muted gray, "Hit apps without APIs" in orange (#f07e10) — slightly larger, "Undocumented processes" in coral (#eb6548), "Stall" in coral, "Cancel." in a large coral (#eb6548) box — the terminal box is noticeably bigger than the others, like a wall. Below: "Same pattern. Every time." in bold warm brown.`,
        argument: 'The failure isn\'t random — it\'s a predictable sequence. The flow makes the pattern visual.',
        background: 'warm cream #f7f5f2',
        headline: '"42% of companies scrapped their AI initiatives in 2025. The pattern is always the same." — bold, sentence case, warm brown',
      },
      c: {
        label: 'An app grid with a "context gap" slot visibly empty',
        approach: 'Object metaphor — the missing ingredient made visible',
        scene: `On a deep warm brown canvas, a dense grid of small white (#ffffff) app tiles fills the center — Okta, Google Workspace, Slack, GitHub, Jira, Figma, Adobe, ChatGPT, Kandji, and others. Roughly half the tiles have small orange (#f07e10) "No API" badges. But between the tiles, one conspicuously empty slot is outlined in coral (#eb6548) with a dashed border — labeled "Context" in coral text inside. This empty slot is the focal point. Below the grid: "The apps are there. The context isn\'t. 42% scrapped in 2025." in small warm cream.`,
        argument: 'The context slot is visibly empty — everything else is in place, but the one critical thing is missing.',
        background: 'deep warm brown #1e1614',
        headline: '"The tool wasn\'t the problem. The context gap was." — bold, sentence case, warm cream',
      },
    },
  },

  'post-71': {
    date: '2026-02-25',
    title: 'SCIM tax with specific examples',
    hookMechanism: 'Insider Secret — systematic SCIM paywalling. Stitchflow bypasses it entirely.',
    options: {
      a: {
        label: 'Pricing table — three apps with markup column in orange',
        approach: 'Data table — the tax made specific and visible',
        scene: `A clean pricing table centered on a warm cream background with generous empty space on all sides. Three columns: "App," "Base tier," "To get SCIM." Three rows: Atlassian | Standard | "+$4.20/user/month for Atlassian Guard" in bold orange (#f07e10). Figma | Professional | "Enterprise tier (~5x markup)" in bold orange. Monday.com | Any plan | "Enterprise only — contact sales" in bold orange. Warm brown table header: "The SCIM tax — paying to manage your own users." Below the table: "Browser automation reaches the same admin consoles. No enterprise upgrade required." in small bold warm brown.`,
        argument: 'Three specific vendors, three specific markups — the tax is systematic and documented.',
        background: 'warm cream #f7f5f2',
        headline: '"42% of SaaS apps paywall SCIM. The markup is real." — bold, sentence case, warm brown',
      },
      b: {
        label: '"Pay the SCIM tax" OR "Browser automation" — two paths with a price tag',
        approach: 'Two-path comparison with "OR" center element',
        scene: `On a deep warm brown canvas, two paths sit side by side. Left path (35% width, smaller): a vertical sequence in small warm cream — "Upgrade to enterprise tier" → "Figma: 5x markup" and "Atlassian: +$4.20/user" in coral (#eb6548) → a coral price tag shape: "+$46,800/year (Figma alone)." Heavy, expensive. A large bold orange (#f07e10) "OR" sits centered between the two paths. Right path (55% width, dominant): a white (#ffffff) browser window card showing an admin console — a user management table inside with rows and action buttons. Below: "Admin console." in bold warm cream. Green (#618d57) badge: "No enterprise upgrade required." Below the right card: "Stitchflow bypasses the SCIM tax entirely." in medium warm cream.`,
        argument: 'Two paths to the same action — one costs $46,800/year more. The OR is the entire argument.',
        background: 'deep warm brown #1e1614',
        headline: '"Your vendor is charging you 5x to manage your own users." — bold, sentence case, warm cream',
      },
      c: {
        label: 'A receipt for managing your own users — absurdity as hook',
        approach: 'Physical object metaphor — the receipt makes the absurdity literal',
        scene: `On a warm cream background, a single centered receipt card — white (#ffffff) with warm brown outline, slightly taller than wide. Header in bold warm brown: "SCIM access fee." Three line items: "Atlassian Guard: +$4.20/user/mo" in warm brown. "Figma Enterprise: +$39.00/user/mo" in warm brown. "Monday.com SCIM: Enterprise only (call us)" in warm brown. Thin horizontal line. Total in bold orange (#f07e10): "Total: to manage your own users." Below the receipt in small bold warm brown: "Stitchflow reaches the same admin consoles. No receipt required."`,
        argument: 'A receipt for managing your own users — the absurdity is the hook.',
        background: 'warm cream #f7f5f2',
        headline: '"You\'re being billed to manage your own users. Here\'s the receipt." — bold, sentence case, warm brown',
      },
    },
  },

  'post-72': {
    date: '2026-02-26',
    title: 'Buy vs build with Stitchflow positioning',
    hookMechanism: 'Contradiction — the default flipped. Stitchflow provides what you can\'t build.',
    options: {
      a: {
        label: 'Old math vs new math — stacked equations',
        approach: 'Equation comparison with size contrast',
        scene: `Two horizontal equation flows stack vertically on a warm cream background. Top equation (small, muted — 15% canvas height): "Buy tool" → "80% right" → "months of config" in muted gray (#a89f9a) with thin gray arrows. Feels tired. Bottom equation (large, dominant — 2.5x taller): "Describe process" → "AI builds in days" → "100% yours" in bold warm brown with solid green (#618d57) arrows. The bottom equation commands the canvas. Below the bottom equation in small warm brown: "Stitchflow provides what you can\'t build: 100+ integrations, browser automation, identity graph."`,
        argument: 'New math has replaced old math. Size contrast makes the shift undeniable.',
        background: 'warm cream #f7f5f2',
        headline: '"The buy vs build equation changed. Here\'s the new math." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Three-ingredient Venn diagram — remove any one and it breaks',
        approach: 'Venn diagram — three required ingredients',
        scene: `Three overlapping circles on a deep warm brown canvas, each rendered as a flat-filled shape with warm brown outlines. Overlapping in the center with a small white (#ffffff) intersection area. Left circle in blue (#72a5cf): "AI capability" in white, small text: "Builds workflows from context. Public." Right circle in orange (#f07e10): "Your context" in warm cream, small text: "Your rules. Edge cases. Tribal knowledge. Unique to you." Bottom circle in green (#618d57): "Infrastructure" in white, small text: "100+ integrations, browser automation, identity graph." Center intersection: small white area with tiny bold warm brown: "Automated workflow." Below all three circles, well-separated: "Remove any one. It breaks." in large bold warm cream.`,
        argument: 'Three ingredients, all required. The Venn diagram makes the dependency visual.',
        background: 'deep warm brown #1e1614',
        headline: '"Three ingredients. Remove any one and it breaks." — bold, sentence case, warm cream',
      },
      c: {
        label: 'A single ">" symbol: Build > Buy',
        approach: 'Radical reduction — one mathematical operator',
        scene: `On a warm cream background, a single large ">" symbol sits centered in bold warm brown (#2d201d), taking up roughly 30% canvas height. To its LEFT: "Buy" in medium muted gray (#a89f9a). To its RIGHT: "Build" in medium bold orange (#f07e10). Below the symbol in small warm brown: "Stitchflow provides what you can\'t build: 100+ integrations, browser automation, identity graph." And below that even smaller: "The default changed. Weeks, not months."`,
        argument: 'The inversion of a default, expressed in a single operator. Simple and undeniable.',
        background: 'warm cream #f7f5f2',
        headline: '"The buy vs build equation just changed." — bold, sentence case, warm brown',
      },
    },
  },

  'post-73': {
    date: '2026-02-27',
    title: 'Admin console IS the API (3 app examples)',
    hookMechanism: 'Specificity — 3 named apps, exact workflows, real prices, real outcomes.',
    options: {
      a: {
        label: 'Three app cards — Adobe, ChatGPT, Figma — with workflow and badges',
        approach: 'Three-column product cards',
        scene: `Three white (#ffffff) rectangular app cards with warm brown outlines on a warm cream background, equal width with clean gaps. Each has a colored header bar at the top. First card: red-muted (#CC0000) header. "Adobe Creative Cloud" label. "$55/seat/month" in orange (#f07e10). Flow in small warm brown: "Admin Console → search user → remove." Time badge in green: "45 seconds." Two bottom badges: coral "No API" and green "Browser automation ✓". Second card: teal header. "ChatGPT Enterprise" label. "$30/seat/month" in orange. Flow: "Admin → Usage → export data." Coral badge: "No usage API." Green: "Browser automation ✓". Third card: purple (#9d88cc) header. "Figma" label. Flow: "Admin → Members → verify access." Coral: "No deprovisioning API." Green: "Browser automation ✓".`,
        argument: 'Three specific apps, all without APIs, all automated. The consistency across cards makes the point.',
        background: 'warm cream #f7f5f2',
        headline: '"3 apps without APIs. All automated. Same evidence trail." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Before/after for Adobe Creative Cloud — specific, with price and evidence',
        approach: 'Before/after panel — single app, full story',
        scene: `Two white (#ffffff) panels on a deep warm brown canvas, with a bold orange (#f07e10) arrow pointing right between them. Left panel (40% width): coral (#eb6548) header labeled "Before — Adobe Creative Cloud, $55/seat." Inside in small warm cream: "IT admin logs in manually." "Searches for user." "Clicks Remove." "Hopes it worked." "No record." At the bottom: coral badge "Compliance gap." Right panel (50% width — larger): green (#618d57) header labeled "After — Stitchflow." Inside: "Trigger fires." "Browser agent opens admin console." "Navigates to user." "Removes access." "Evidence logged automatically." Two bottom badges: green "Evidence: ✓" and orange "$55/seat reclaimed."`,
        argument: 'Specific app, specific price, specific outcome — before and after with logged evidence.',
        background: 'deep warm brown #1e1614',
        headline: '"Adobe Creative Cloud has no API. That\'s not an excuse anymore." — bold, sentence case, warm cream',
      },
      c: {
        label: 'The equation: "[Any admin console] = API"',
        approach: 'Radical reduction — one equation changes the mental model',
        scene: `On a deep warm brown canvas, a single equation dominates the center. Left side: "[Any admin console]" in medium warm cream, inside a warm brown outline rectangle. Center: "=" in large bold orange (#f07e10). Right side: "API" in large bold warm cream. The equation takes up roughly 20% of canvas height, centered. Below the equation, well-separated: "Adobe. ChatGPT. Figma. No API required." in medium warm cream. Below that in small warm cream: "Stitchflow reaches what SCIM can\'t."`,
        argument: 'One equation reframes the entire "no API" problem. Admin console = API is the insight.',
        background: 'deep warm brown #1e1614',
        headline: '"No API? The admin console is the API." — bold, sentence case, warm cream',
      },
    },
  },

};

function buildMarkdown(postId, data) {
  const { date, title, hookMechanism, options } = data;
  const lines = [
    `# ${postId}: ${title}`,
    `**Date:** ${date}`,
    `**Hook mechanism:** ${hookMechanism}`,
    '',
    '---',
    '',
    'SELECTED: (add A, B, or C here after reviewing)',
    '',
    '---',
    '',
  ];

  for (const [key, opt] of Object.entries(options)) {
    const letter = key.toUpperCase();
    lines.push(`## Option ${letter} — ${opt.label}`);
    lines.push(`**Approach:** ${opt.approach}`);
    lines.push('');
    lines.push('**Scene:**');
    lines.push(opt.scene);
    lines.push('');
    lines.push(`**Visual argument:** ${opt.argument}`);
    lines.push('');
    lines.push(`**Background:** ${opt.background}`);
    lines.push('');
    lines.push(`**Suggested headline:** ${opt.headline}`);
    if (opt.supporting) lines.push(`**Supporting text:** ${opt.supporting}`);
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}

for (const [postId, data] of Object.entries(concepts)) {
  const content = buildMarkdown(postId, data);
  writeFileSync(`${OUT}/${postId}.md`, content);
  console.log(`✓ ${OUT}/${postId}.md`);
}

console.log(`\nDone! ${Object.keys(concepts).length} concept files written to ${OUT}/`);
console.log('Review each file, add SELECTED: A/B/C, then run: node generate-week1-company-selected.js');
