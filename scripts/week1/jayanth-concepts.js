import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'prompts/week1/jayanth';
mkdirSync(OUT, { recursive: true });

// Lane: Jayanth (Co-founder) — Week 1 concept options
// Bold, high-contrast. Dramatic size contrasts, before/after, comparison layouts.

export const concepts = {

  'post-14': {
    date: '2026-02-24',
    title: 'K-shape salary + teams jump in weeks',
    hookMechanism: 'Contradiction — same people, radically different trajectory, happens in weeks not years.',
    options: {
      a: {
        label: 'Salary bars + orange bridge arrow: the jump is possible',
        approach: 'Data viz with action overlay',
        scene: `Two vertical bars on a deep warm brown background. Left bar: short, muted gray (#a89f9a), one-quarter canvas height, labeled "Help desk -2.3% since 2021" in small warm cream below. Right bar: tall, blue (#72a5cf), three-quarters canvas height, labeled "Cloud / DevOps +16% since 2019" in small warm cream below. "$55,000" appears in medium orange (#f07e10) between the bars at mid-height. A bold, thick orange (#f07e10) curved arrow sweeps from above the left bar, arching upward, and lands at the top of the right bar. The arc of the arrow carries the label "Teams make the jump in weeks." in small warm cream. The arrow is the protagonist — it turns a static salary chart into a story of possibility.`,
        argument: 'The gap exists — and it\'s crossable. The arrow is the argument.',
        background: 'deep warm brown #1e1614',
        headline: '"IT careers are splitting. The jump takes weeks, not years." — bold, sentence case, warm cream',
      },
      b: {
        label: 'Before/after timeline — same team, 4 weeks',
        approach: 'Timeline with task cluster contrast',
        scene: `A horizontal timeline line runs across the center of a warm cream background. On the left: a compact cluster of four muted gray (#a89f9a) task labels stacked vertically — "Manual offboarding," "Spreadsheet tracking," "Tab-juggling," "Ticket by ticket." Heavy, dense, feeling like labor. Small warm brown label below the cluster: "The same team." On the right: the same team's work listed in bold warm brown (#2d201d) — larger, open, spacious — "Workflow design," "Automation," "System building." A small orange (#f07e10) label below: "4 weeks later." On the timeline line between them, one label: "4 weeks." Generous empty cream above and below.`,
        argument: 'Same people, same team — the work has completely changed in 4 weeks.',
        background: 'warm cream #f7f5f2',
        headline: '"Same team. Different category of work. 4 weeks." — bold, sentence case, warm brown',
      },
      c: {
        label: 'Two words at extreme size contrast: "The work." dominates everything',
        approach: 'Radical reduction — scale as argument',
        scene: `On a deep warm brown canvas, two text elements face each other with extreme size contrast. Left side: "The people." in small muted gray (#a89f9a) — roughly 7% canvas height, quiet, almost irrelevant. Right side: "The work." in massive warm cream (#f7f5f2) bold — roughly 35% canvas height, approximately 5x the size of "The people." Below both in small warm cream: "Same people. Different category. The split happens in weeks." The scale difference is the entire argument — it\'s not about who you are, it\'s about what you do.`,
        argument: 'The transformation is about the category of work, not the people — and scale communicates this immediately.',
        background: 'deep warm brown #1e1614',
        headline: '"The same IT team. 4 weeks apart. Completely different work." — bold, sentence case, warm cream',
      },
    },
  },

  'post-15': {
    date: '2026-02-25',
    title: 'Build in a week / infrastructure gap',
    hookMechanism: 'Insider Secret — vendors skip step 2. The workflow is the easy part.',
    options: {
      a: {
        label: '"6 months" vs "Days." — extreme size contrast',
        approach: 'Size contrast as time comparison',
        scene: `On a warm cream background, two text elements sit with extreme size contrast. Left side: "6 months" in small muted gray (#a89f9a) — roughly 6% canvas height, small, quiet, belonging to the past. Right side: "Days." in massive bold orange (#f07e10) — roughly 35% canvas height, approximately 5x larger. The right word dominates the canvas. Below both in medium warm brown: "Workflow: days. Infrastructure: years. Vendors skip step 2." This one line is the twist.`,
        argument: 'The workflow build time collapsed — but only the workflow. What\'s underneath took years.',
        background: 'warm cream #f7f5f2',
        headline: '"Build in a week. Vendors don\'t mention what\'s underneath." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Small workflow card above, three massive foundation layers below',
        approach: 'Depth/foundation structure — visible vs hidden',
        scene: `On a deep warm brown canvas, a small clean white (#ffffff) card floats in the upper portion, labeled "Workflow: built in days." with a green (#618d57) check badge — occupying about 15% of canvas height. Below it, three stacked solid color bands fill the remaining 60% of canvas height, each slightly wider than the card above. Blue (#72a5cf) band: "100+ deep integrations" in white bold. Orange (#f07e10) band: "Browser automation — 40% of apps have no API" in white bold. Purple (#9d88cc) band: "Identity graph — reconciliation across every app" in white bold. Right side label in small warm cream: "Years to build. Vendors don\'t have this." The three bands dwarf the card above.`,
        argument: 'The workflow is the visible surface. The foundation is invisible and enormous.',
        background: 'deep warm brown #1e1614',
        headline: '"The workflow is the easy part." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Two bracket sizes: one small, one spanning the full canvas width',
        approach: 'Scale metaphor — measurement brackets',
        scene: `On a warm cream background, two horizontal measurement bracket visuals stack vertically. Top bracket: small, compact (about 15% canvas width), labeled "Workflow" above and "Days" below in small warm brown — the bracket itself is small and closed. Bottom bracket: enormous, spanning about 80% of canvas width, labeled "Infrastructure" above and "Years" below in bold warm brown — the bracket is so wide it nearly touches both canvas edges. The size comparison between the two brackets IS the argument. Below both: "Vendors show you the top bracket. Only." in small warm brown.`,
        argument: 'The workflow and the infrastructure are not comparable in scale — and most vendors only show you one.',
        background: 'warm cream #f7f5f2',
        headline: '"Vendors show you the workflow. Not what runs it." — bold, sentence case, warm brown',
      },
    },
  },

  'post-16': {
    date: '2026-02-26',
    title: '95% fail / demo vs reality',
    hookMechanism: 'Weaponized Self-Awareness — the demo lie everyone has experienced.',
    options: {
      a: {
        label: '"95%" stat hero with the knife-line at the bottom',
        approach: 'Single stat hero',
        scene: `A single enormous "95%" centered on a deep warm brown background in bold orange (#f07e10), taking up roughly 40% of canvas height. Floating in intentional dark space. Below in medium warm cream: "of AI projects. Zero measurable return." Slightly smaller: "MIT Sloan, 2024." Below that: "Not a technology failure. A context failure." And smallest at very bottom: "Your environment has 60 apps. The demo had 5." The number draws the eye; the final line is the knife.`,
        argument: 'The failure rate is massive and the cause is specific. The final line reframes everything.',
        background: 'deep warm brown #1e1614',
        headline: '"95% of AI projects produce no measurable return. The reason isn\'t what you think." — bold, sentence case, warm cream',
      },
      b: {
        label: 'Demo checklist vs reality checklist — two panels, different sizes',
        approach: 'Two-panel size contrast showing the gap',
        scene: `Two white (#ffffff) panels on a warm cream background. Left panel (35% width): green (#618d57) header labeled "Demo." Inside: four clean rows with green checkmarks — "5 apps," "Clean data," "Standard flows," "No edge cases." Perfect, sanitized. Right panel (55% width — larger): coral (#eb6548) header labeled "Your environment." Inside: seven rows in warm brown — "60+ apps," "40% without APIs," "Identity format mismatches," "Processes in someone\'s head," "Edge cases nobody documented," "Apps that exist only in a spreadsheet." No checkmarks. Below both: "Every vendor demos on the left. Every team deploys on the right." in bold warm brown.`,
        argument: 'The demo is curated; reality is messy. The size difference between panels is the lie made visual.',
        background: 'warm cream #f7f5f2',
        headline: '"Every AI demo runs on demo data." — bold, sentence case, warm brown',
      },
      c: {
        label: 'Two URLs: demo.vendor.com vs your real environment',
        approach: 'Ultra-specific product UI detail — address bar as contrast',
        scene: `On a deep warm brown canvas, two browser address bar visuals stack vertically, each rendered as a clean white (#ffffff) pill/field with warm brown outline. Top address bar: "demo.vendor.com/automation?env=clean&apps=5" in small muted gray (#a89f9a) text — looks sanitized and fake. Bottom address bar: larger, more prominent, in small warm cream text: "yourcompany.okta.com + google.com/admin + slack.com + figma.com + kandji.com + 55 more" in coral (#eb6548). The second bar is visibly more complex, more real, more overwhelming. Below both: "The demo URL and your URL are different environments." in small warm cream.`,
        argument: 'Two URLs are all you need to show the gap between demo and reality.',
        background: 'deep warm brown #1e1614',
        headline: '"Every AI demo runs on a different URL than yours." — bold, sentence case, warm cream',
      },
    },
  },

  'post-17': {
    date: '2026-02-27',
    title: 'Tuesday afternoon demo call',
    hookMechanism: 'Specificity + POV Disguise — you recognize this exact scenario.',
    options: {
      a: {
        label: '23 browser tabs — the prospect\'s screen',
        approach: 'Product UI mockup — recognition through specificity',
        scene: `A browser window mockup floats on a warm cream background, centered slightly left, occupying 65% canvas width and 60% canvas height. Browser chrome at top shows twenty-three packed narrow tabs — dense, claustrophobic. Legible tab labels: "offboarding-checklist.xlsx" (green spreadsheet favicon), "Okta — deactivate user" (blue favicon), "Kandji MDM" (teal favicon), "Navan — travel" (orange favicon), "Google Workspace admin" (multicolor Google favicon), "Jira #4821" (blue Jira favicon), plus many more with truncated names. Inside the browser: a spreadsheet grid with columns "App | Status | Last checked | Done?" To the right of the browser, in warm brown: "Tuesday afternoon." and "Fourth sales call this week." Below the browser in small warm brown: "23 tabs. A spreadsheet. Manual deprovisioning."`,
        argument: 'The specificity of the tab labels creates recognition — this is someone\'s actual screen.',
        background: 'warm cream #f7f5f2',
        headline: '"Prospect shares screen. This is what we saw." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Timeline crescendo: skeptic → builder in 20 minutes',
        approach: 'Timeline with growing emphasis markers',
        scene: `A horizontal timeline bar runs across the center of a deep warm brown canvas. Four circular markers at even intervals, each growing in visual weight left to right. First marker (small warm cream circle): "Min 5 — Skepticism. Arms crossed." in small muted text. Second marker (slightly larger): "Min 10 — \'Wait, that\'s our Navan setup.\'" in medium warm cream. Third marker (medium): "Min 15 — \'Can you also handle...\'" in slightly larger warm cream. Fourth marker (prominent orange circle, largest): "Min 20 — Designing their second workflow." in large bold warm cream, 2.5x the size of the first label. The timeline reads as a crescendo — skeptic to builder in 20 minutes.`,
        argument: 'The transformation from skepticism to building happens in 20 minutes. The growing markers tell that story.',
        background: 'deep warm brown #1e1614',
        headline: '"The most skeptical teams move fastest once they see their environment." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Single quote card: the exact moment of recognition',
        approach: 'Quote as visual object — one line is enough',
        scene: `On a deep warm brown canvas, a centered white (#ffffff) quote card with warm brown outline. Inside the card: a large opening quotation mark in orange (#f07e10), followed by the exact text in large bold warm cream: "Wait — that\'s our Navan setup." Closing quotation mark in orange. Below the quote, in small warm cream regular weight: "Min 10. Every demo call. Same moment." The card is the focal point — simple, specific, unmistakable. Generous dark space surrounds the card on all sides.`,
        argument: 'One sentence captures the entire story — the moment a skeptic recognizes themselves.',
        background: 'deep warm brown #1e1614',
        headline: '"The moment skepticism turns into \'wait, that\'s us.\'" — bold, sentence case, warm cream',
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
console.log('Review each file, add SELECTED: A/B/C, then run: node generate-week1-jayanth-selected.js');
