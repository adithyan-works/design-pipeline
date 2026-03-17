import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'prompts/week1/shankar';
mkdirSync(OUT, { recursive: true });

// Lane: Shankar (CTO) — Week 1 concept options
// Technical authority, calm, measured. Architecture diagrams, data flow, system diagrams.

export const concepts = {

  'post-33': {
    date: '2026-02-24',
    title: 'Context failure architecture',
    hookMechanism: 'Insider Secret — technical diagnosis: 95% fail because of context gap, not technology.',
    options: {
      a: {
        label: 'Two-path flow: tool-first hits a wall, context-first deploys',
        approach: 'Architecture flow diagram — two diverging paths',
        scene: `Two vertical flow paths on a warm cream background, side by side with clear space between them. Left path (smaller, muted): three small gray rectangles connected by thin gray arrows — "Pick tool," "Demo," "Deploy" — ending in a coral (#eb6548) terminal box labeled "Hit wall." The path is thin and blocked. Right path (taller, bolder, dominant): four clean white (#ffffff) boxes with warm brown outlines, connected by solid green (#618d57) arrows — "Document your process," "Every rule and exception," "AI builds workflow," and a green-filled terminal box labeled "Deploys ✓." At the top of both paths, shared starting point label: "Same starting point." Generous empty cream above and below.`,
        argument: 'The architectural decision made at step 0 — tool first vs context first — determines everything.',
        background: 'warm cream #f7f5f2',
        headline: '"95% of AI projects hit the same wall. We built from the other direction." — bold, sentence case, warm brown',
      },
      b: {
        label: '"The wall" — dense grid of apps, half without APIs',
        approach: 'App grid visualization — the wall made literal',
        scene: `A dense grid of small white (#ffffff) app name tiles fills the center of a deep warm brown canvas, arranged in five rows and eight to nine columns. Each tile has an app name in small warm cream: Okta, Google Workspace, Slack, GitHub, Jira, Zoom, Adobe, ChatGPT, Kandji, Figma, Navan, Salesforce, HubSpot, Dropbox, Monday.com, Rippling, Workday, and others. Roughly half the tiles have a small orange (#f07e10) "No API" badge in the top-right corner. The grid feels dense and impenetrable. A thin warm cream horizontal line runs across the bottom edge of the grid. Below: "Where most projects stop." in small warm cream. Above the grid: "60+ apps. Every environment looks like this." in small warm cream.`,
        argument: 'The wall isn\'t a metaphor — it\'s real apps without APIs, and every environment has them.',
        background: 'deep warm brown #1e1614',
        headline: '"The wall is always the same. Context." — bold, sentence case, warm cream',
      },
      c: {
        label: 'A blank input slot in an otherwise complete machine',
        approach: 'Object metaphor — the missing ingredient',
        scene: `On a warm cream background, a simplified machine/workflow diagram sits centered. It shows connected rectangular components: "Trigger" (blue #72a5cf box) → arrow → a prominent EMPTY rectangular slot outlined in orange (#f07e10), labeled "Context" in orange text above the slot with a dashed border (the slot is conspicuously empty) → arrow → "AI builds workflow" (green #618d57 box) → arrow → "Deploys" (green check box). The empty orange-outlined context slot is the focal point — everything else is filled in except this one critical piece. Below the diagram: "The machine exists. The context slot is empty. Projects fail here." in small warm brown.`,
        argument: 'Context is the missing ingredient. The machine is built; the slot is empty.',
        background: 'warm cream #f7f5f2',
        headline: '"The AI is not the bottleneck. The context is." — bold, sentence case, warm brown',
      },
    },
  },

  'post-34': {
    date: '2026-02-25',
    title: 'Build-time vs run-time architecture',
    hookMechanism: 'Insider Secret — keeping AI out of the runtime is the architectural decision that makes CISOs approve.',
    options: {
      a: {
        label: 'Two-phase boxes: build time (AI) and run time (deterministic)',
        approach: 'Architecture diagram — two phase boxes',
        scene: `Two white (#ffffff) rectangular boxes with warm brown outlines on a warm cream background, separated by a clear gap with an orange (#f07e10) arrow between them pointing right, labeled "Build once. Run forever." Left box (40% canvas width): purple (#9d88cc) header bar labeled "Build time" in white. Inside: "AI / LLM" as a small purple badge, "Workflow synthesis" in warm brown below, "Every rule. Every edge case." in smaller warm brown. Bottom of box: "Intelligence here." in small warm brown. Right box (50% canvas width — slightly larger): green (#618d57) header bar labeled "Run time" in white. Inside: "Deterministic execution" in large bold warm brown, "Same result every time" in medium warm brown, "Logged evidence trail" in smaller warm brown, "No LLM inference at runtime." Bottom: "Reliability here." in bold green.`,
        argument: 'Keeping intelligence in build time and reliability in run time is the architecture decision.',
        background: 'warm cream #f7f5f2',
        headline: '"AI builds the workflow. Determinism runs it." — bold, sentence case, warm brown',
      },
      b: {
        label: 'A gauge/dial — needle points to the predictability zone',
        approach: 'Physical instrument metaphor — the dial shows the decision',
        scene: `A large semicircular gauge centered on a deep warm brown canvas, occupying about 60% of canvas width and 50% of canvas height. The dial face is divided into two zones by a clean vertical center line. Left zone: subtle purple (#9d88cc) tint, labeled "Build time" in small warm cream, with "Variability — expected" below. Right zone: subtle green (#618d57) tint, labeled "Run time" in small warm cream, with "Predictability — required" below. The needle is bold orange (#f07e10), pointing decisively to the RIGHT (run time/predictability zone). Below the gauge in medium warm cream: "CISOs approve this. Auditors verify it." Generous dark space above the gauge.`,
        argument: 'The architectural decision: maximize variability where it\'s safe (build), maximize predictability where it\'s required (run).',
        background: 'deep warm brown #1e1614',
        headline: '"The hardest decision: keeping AI out of the runtime." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Print plate vs printed sheets — the printing press metaphor',
        approach: 'Physical metaphor — building a template vs reproducing from it',
        scene: `On a warm cream background, two distinct areas sit side by side. Left side (labeled "Build time" in small warm brown above): a single detailed rectangular plate shape in purple (#9d88cc) flat fill, representing the workflow template — inside it, small labels: "AI synthesized," "Rules captured," "All edge cases." The plate is unique, crafted. Right side (labeled "Run time" in small warm brown above): three identical small green (#618d57) rectangular cards stacked with slight offsets, each labeled "Same output" in tiny white — representing identical deterministic runs from the same template. A thin orange (#f07e10) arrow points from the plate to the stack: "Build once." below the arrow.`,
        argument: 'Build the template with AI; reproduce from it deterministically every time.',
        background: 'warm cream #f7f5f2',
        headline: '"AI builds the template. Every run is identical." — bold, sentence case, warm brown',
      },
    },
  },

  'post-35': {
    date: '2026-02-26',
    title: 'SCIM tax + browser automation',
    hookMechanism: 'Insider Secret — SCIM paywalling is systematic. Browser automation reaches the same place without the upgrade.',
    options: {
      a: {
        label: 'SCIM pricing table — the markup column in orange',
        approach: 'Data table — numbers as the visual',
        scene: `A clean pricing comparison table centered on a warm cream background with generous empty space on all sides. Four columns: "App," "Base price," "With SCIM," "Markup." Five rows: GitHub | $4/user/mo | $21/user/mo | "5.25x" in large bold orange (#f07e10). HubSpot | $800/mo | $3,200/mo | "4.0x" in bold orange. Figma | $16/user/mo | $55/user/mo | "3.4x" in bold orange. Dropbox | $12/user/mo | $36/user/mo | "3.0x" in bold orange. Slack | $8.75/user/mo | $19/user/mo | "2.2x" in bold orange. The markup column dominates — the orange numbers are the focal point. Warm brown header above: "The SCIM tax (per 100 users)." Below: "You\'re paying 2-5x to manage your own users." in small warm brown.`,
        argument: 'Specific vendors, specific markups — the tax is systematic, real, and documented.',
        background: 'warm cream #f7f5f2',
        headline: '"42% of SaaS apps paywall SCIM. The markup: 2-5x." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Admin console = API — the equivalence with a large "=" sign',
        approach: 'Equivalence diagram — two cards, one "=" between them',
        scene: `Two white (#ffffff) cards with warm brown outlines on a deep warm brown canvas. Left card (40% width): a browser window mockup showing an admin console — browser chrome at top, inside a user management table with user name rows and "Remove" buttons. Below the card: "Admin console." in small warm cream. Green badge: "No enterprise upgrade required." Right card (40% width): an API schema mockup — a dark code block showing "DELETE /users/{id}" in white monospace with a green (#618d57) checkmark, and "SCIM — requires enterprise tier" in small coral (#eb6548) text. Between the two cards: a large bold "=" in orange (#f07e10), vertically centered, prominent. Below both: "Same action. Same outcome. Different channel." in medium warm cream.`,
        argument: 'The admin console and the SCIM API achieve the same result — one just doesn\'t cost 5x more.',
        background: 'deep warm brown #1e1614',
        headline: '"The admin console is the API." — bold, sentence case, warm cream',
      },
      c: {
        label: 'A receipt for managing your own users',
        approach: 'Physical object metaphor — receipt as absurdity made visual',
        scene: `On a warm cream background, a single receipt-style card centered — white (#ffffff) with a warm brown thin outline, slightly taller than wide. Receipt header in bold warm brown: "SCIM access fee." Three line items in clean rows: "GitHub SCIM: +$17.00/user/mo" in warm brown, "Figma SCIM: +$39.00/user/mo" in warm brown, "Monday.com SCIM: Enterprise only" in warm brown. A thin horizontal line separates the items from the total. Total line in bold: "Total: to manage your own users." in bold orange (#f07e10). Below the receipt in small warm brown: "Browser automation. Same admin consoles. No receipt." Generous cream space on all sides of the receipt.`,
        argument: 'A receipt for managing your own users — the absurdity is the hook.',
        background: 'warm cream #f7f5f2',
        headline: '"You\'re being billed to manage your own users." — bold, sentence case, warm brown',
      },
    },
  },

  'post-36': {
    date: '2026-02-27',
    title: 'Trust architecture / 3 layers',
    hookMechanism: 'Insider Secret — blast radius separation is the security architecture most vendors don\'t have.',
    options: {
      a: {
        label: 'Three stacked layers — pyramid structure with blast radius labels',
        approach: 'Architecture diagram — layered pyramid',
        scene: `Three horizontal rectangular bands stack vertically on a warm cream background, each slightly narrower than the one below — forming a subtle pyramid. Bottom band (widest): blue (#72a5cf) fill, white (#ffffff) bold left label: "Layer 1 — Browser automation." White text inside: "Runs locally. Uses existing SSO. No credentials stored." Right edge badge in white: "Blast radius: browser access only." Middle band (slightly narrower): green (#618d57) fill, white bold label: "Layer 2 — API integrations." White text: "OAuth, scoped per-connection. Minimum access." Right badge: "Blast radius: one app\'s API scope." Top band (narrowest): purple (#9d88cc) fill, white bold label: "Layer 3 — Orchestration." White text: "Coordinates actions. Holds no credentials." Right badge: "Blast radius: none." Generous empty cream above and below the stack.`,
        argument: 'Each layer is isolated — a breach in one doesn\'t reach the others. The pyramid makes the separation visual.',
        background: 'warm cream #f7f5f2',
        headline: '"When you automate 50+ apps, blast radius separation is the architecture." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Vault (crossed out) vs three isolated circles (checkmark)',
        approach: 'Contrast diagram — dangerous vs safe architecture',
        scene: `On a deep warm brown canvas, two distinct compositions sit side by side. Left side (35% width, smaller): a single large white (#ffffff) box with coral (#eb6548) outline border, labeled "Central credential vault" in small warm cream. Inside: dense cluster of app name labels — Okta, Figma, GitHub, Slack, others — packed together. Below: "Single point of compromise." in small coral. A coral "×" mark above the box. Right side (55% width, dominant): three separate small circles, well-spaced from each other. Blue circle: "Browser session." Green circle: "API token." Purple circle: "Orchestration — no credentials." They do not touch each other. A green checkmark floats above this group. Below all three in medium warm cream: "No single component can access everything."`,
        argument: 'The vault is dangerous; isolated components are safe. Separation IS the security model.',
        background: 'deep warm brown #1e1614',
        headline: '"A compromise in browser automation doesn\'t expose API credentials." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Three concentric "blast radius" rings — outer is largest, inner is smallest',
        approach: 'Concentric ring diagram — containment as visual',
        scene: `On a deep warm brown canvas, three concentric circles are centered — rendered as flat ring outlines in warm brown (#2d201d). The outermost ring (blue #72a5cf fill) is labeled "Browser automation — local execution only" with a small label: "Blast radius: your browser." The middle ring (green #618d57 fill) is labeled "API tokens — scoped per-connection" with label: "Blast radius: one app." The innermost ring (purple #9d88cc fill) is labeled "Orchestration — no credentials" with label: "Blast radius: none." Each ring is clearly nested within the outer. Below the entire diagram: "A breach here" (pointing to outer) "doesn\'t reach here" (pointing to inner). in small warm cream.`,
        argument: 'Nested blast radii: the smaller the circle, the smaller the damage if compromised.',
        background: 'deep warm brown #1e1614',
        headline: '"A breach at any layer stays contained. That\'s the architecture." — bold, sentence case, warm cream',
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
console.log('Review each file, add SELECTED: A/B/C, then run: node generate-week1-shankar-selected.js');
