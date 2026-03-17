import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'prompts/week1/valli';
mkdirSync(OUT, { recursive: true });

// Lane: Valli (Marketing / Field Intelligence) — Week 1 concept options
// Warm, conversational. Quote cards, recognizable scenarios, field-note aesthetic.

export const concepts = {

  'post-15': {
    date: '2026-02-24',
    title: 'Three IT directors stuck',
    hookMechanism: 'POV Disguise — the same words from three completely different companies creates recognition.',
    options: {
      a: {
        label: 'Quote card: the exact words from three different industries',
        approach: 'Quote card — specificity through attribution',
        scene: `A centered white (#ffffff) quote card with warm brown outline floats on a warm cream background with generous empty space on all sides. At the top of the card, a large opening quotation mark in orange (#f07e10). Inside in large bold warm brown: "We know AI is changing things. We just don\'t know where to start." Below the closing quotation mark, three attribution lines in smaller regular warm brown, separated by mid-dots: "IT Director, SaaS startup · IT Director, logistics company · IT Director, healthcare." At the very bottom of the card in small warm brown: "Three conversations. Same words." The card occupies roughly 55% of canvas width and 45% canvas height.`,
        argument: 'Three completely different industries, one identical quote — the universality makes it a mirror.',
        background: 'warm cream #f7f5f2',
        headline: '"Three IT directors. Different companies. Different sizes. Same words." — bold, sentence case, warm brown',
      },
      b: {
        label: 'A bold arrow: from "knowing it matters" to "first workflow"',
        approach: 'Path metaphor — the gap is smaller than expected',
        scene: `On a dark background, a thick bold orange (#f07e10) arrow spans most of the canvas width, pointing right, centered vertically. At the left end of the arrow, a small warm cream label above: "Knowing it matters." At the right tip: a small white (#ffffff) card with green (#618d57) header labeled "First workflow." in warm cream. Below the card: "Start with the process that annoys you most." Along the arrow shaft, in medium bold warm cream: "Smaller than you think." Generous dark space above and below.`,
        argument: 'The gap between awareness and action is a single arrow — shorter than anyone expects.',
        background: 'deep warm brown #1e1614',
        headline: '"The gap between knowing it matters and starting is smaller than you think." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Three industry names stacked — "Same words." below',
        approach: 'Radical reduction — diversity + identical response',
        scene: `On a deep warm brown canvas, three industry names stack vertically, each in a different accent color, large and readable. "SaaS startup." in blue (#72a5cf) — largest. "Logistics company." in green (#618d57) — same size. "Healthcare." in purple (#9d88cc) — same size. Below all three, well-separated, in large bold warm cream: "Same words." And in smaller regular warm cream below that: "\"We don\'t know where to start.\"" The visual tension: completely different industries, completely identical response.`,
        argument: 'The diversity of industries vs the identical response — that contrast is the hook.',
        background: 'deep warm brown #1e1614',
        headline: '"Three IT directors. Three industries. One sentence." — bold, sentence case, warm cream',
      },
    },
  },

  'post-16': {
    date: '2026-02-25',
    title: 'Demo vs reality vendor question',
    hookMechanism: 'Insider Secret + POV Disguise — one question exposes demo theater.',
    options: {
      a: {
        label: 'Slack message card: the question and the "..." non-answer',
        approach: 'Product UI mockup — recognizable messaging interface',
        scene: `A Slack-style message card floats centered on a warm cream background with generous empty space. The card is white (#ffffff) with warm brown outline. Left side: a deep purple (#4A154B) sidebar strip — the Slack visual signature. Right side message area: a single message bubble in light gray with the text in warm brown (large enough to read clearly): "Did you build that demo on your environment or ours?" Below the bubble: "..." — three small dots in a typing indicator arrangement, suggesting the pause, the hesitation, the absence of an immediate answer. Below the Slack card, in bold warm brown: "Watch the pause."`,
        argument: 'The question sits there unanswered. The "..." is the moment of exposure.',
        background: 'warm cream #f7f5f2',
        headline: '"Ask this on your next vendor call." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Demo env vs real env — two panels with size contrast',
        approach: 'Two-panel size contrast',
        scene: `Two white (#ffffff) panels on a deep warm brown canvas. Left panel (35% width): green (#618d57) header labeled "Demo environment" in white. Inside: five clean rows with app name + green checkmark. Label below: "5 apps. Clean data." Right panel (55% width): coral (#eb6548) header labeled "Your environment" in white. Inside: twelve-plus rows, half with orange "No API" badges, a few with question marks. Label below: "60+ apps. Half without APIs." Below both panels centered in bold warm cream: "95% of AI projects. Same gap."`,
        argument: 'The size difference between the panels communicates the gap before text is read.',
        background: 'deep warm brown #1e1614',
        headline: '"Every AI demo runs on demo data. Your environment doesn\'t." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Two browser address bars: demo URL vs real environment',
        approach: 'Ultra-specific product detail — the URL is the metaphor',
        scene: `On a warm cream background, two browser address bar visuals stack vertically with a clear gap between them. Each is a clean white (#ffffff) pill/field with warm brown outline. Top address bar in small muted gray (#a89f9a): "demo.yourvendor.com/automation?env=clean" — looks sanitized and artificial. Bottom address bar in small warm brown: "yourcompany.okta.com + google.com/admin + slack.com + figma.com + kandji.com + 55 more" in coral (#eb6548) — looks real, complicated, overwhelming. Below both in small warm brown: "They demo on the top URL. You deploy on the bottom one."`,
        argument: 'Two URLs are all you need to show the gap between what was demoed and what exists.',
        background: 'warm cream #f7f5f2',
        headline: '"The vendor\'s demo environment has a different URL than yours." — bold, sentence case, warm brown',
      },
    },
  },

  'post-17': {
    date: '2026-02-26',
    title: '$55K salary gap (field perspective)',
    hookMechanism: 'Specificity + Timeframe — exact BLS data, and the shift happens in weeks not years.',
    options: {
      a: {
        label: '"$55,000" as stat hero with salary data below',
        approach: 'Single stat hero — field data made visual',
        scene: `A single enormous "$55,000" dominates the center of a warm cream background in bold orange (#f07e10), taking up roughly 35% canvas height. It floats with generous empty space above and below. Below the number in small warm brown, two data rows side by side: "Help desk: -2.3% since 2021" in muted gray (#a89f9a) on the left, and "Cloud / DevOps: +16% since 2019" in green (#618d57) on the right. Below both rows in very small warm brown: "Bureau of Labor Statistics. This is already in the data."`,
        argument: 'This isn\'t a prediction — it\'s in the BLS data today. The number answers the question IT managers are afraid to ask.',
        background: 'warm cream #f7f5f2',
        headline: '"$55,000. That\'s the gap between the IT roles declining and rising." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Two diverging trajectory lines — same starting point, "Same team." marker',
        approach: 'Path divergence metaphor from field POV',
        scene: `On a deep warm brown canvas, two trajectory lines originate from the same starting point on the left and diverge toward the right. Upper line curves boldly upward in green (#618d57), thick, confident, labeled "System building +16% since 2019" near the right end. Lower line curves gently downward in muted gray (#a89f9a), thin, receding, labeled "Task execution -2.3% since 2021" near the right end. At the shared starting point, a small warm cream circular marker labeled "Same team." in tiny orange (#f07e10). Below the lines, in medium bold warm cream: "The shift happens in weeks. Not years."`,
        argument: 'Same people, diverging trajectories — and the time to cross from one track to the other is weeks.',
        background: 'deep warm brown #1e1614',
        headline: '"Same people. Different category of work. The shift happens in weeks." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Field note quote + data — the manager\'s perspective',
        approach: 'Quote card with data answer — human observation meets the numbers',
        scene: `On a warm cream background, a centered composition in two parts stacked vertically. Top: a clean quote in larger warm brown italic-style text (still in Geist, regular weight): "My team sees the AI headlines. They don\'t know what to do." — attributed below in small warm brown: "IT manager, field conversation." A thin horizontal warm brown line separates the quote from the data answer below. Bottom: "$55,000." in large bold orange (#f07e10) — not as large as a full stat hero, but prominent. Below in small warm brown: "The gap between declining and rising IT roles. BLS data. Weeks, not years to cross it." The quote raises the concern; the data provides the answer.`,
        argument: 'The field observation and the data answer each other — the manager\'s worry is answered by BLS numbers.',
        background: 'warm cream #f7f5f2',
        headline: '"Your team\'s worry has a specific answer. The data has it." — bold, sentence case, warm brown',
      },
    },
  },

  'post-18': {
    date: '2026-02-27',
    title: '8 IT teams / 3 groups / dividing line',
    hookMechanism: 'Contradiction — the skeptics become the fastest builders. Not budget, not size, not skill.',
    options: {
      a: {
        label: 'Three columns with Group 3 "moves fastest" badge',
        approach: 'Three-column layout — subtle emphasis on the unexpected group',
        scene: `Three white (#ffffff) rectangular columns with warm brown outlines on a warm cream background, equal width, with clear gaps. Left column: green (#618d57) header — "Already building." Descriptor: "Writing scripts. Frustrated: why can\'t AI handle all their apps?" Center column: orange (#f07e10) header — "Want to start." Descriptor: "Leadership pushing. Seen demos. No concrete first step." Right column: blue (#72a5cf) header — "Need proof first." Descriptor: "Burned before. 60% coverage, called it done." At the bottom of the right column only, a small orange (#f07e10) badge: "Moves fastest after seeing it." Generous empty cream above and below.`,
        argument: 'Three groups — but the one you\'d least expect (the skeptics) is the most valuable insight.',
        background: 'warm cream #f7f5f2',
        headline: '"8 IT teams. 3 groups. One dividing line." — bold, sentence case, warm brown',
      },
      b: {
        label: 'The dividing line as a bold vertical separator',
        approach: 'Dividing line as the visual protagonist',
        scene: `A bold vertical orange (#f07e10) line runs down the center of a deep warm brown canvas — thick, prominent, intentional. Left of the line: "Haven\'t seen it on their environment." in medium muted gray (#a89f9a) text. Below in smaller gray: "Skeptical." and "Arms crossed." The left side recedes. Right of the line: "Have seen it on their environment." in medium warm cream. Below in large bold warm cream: "They move the fastest." Below that in very large bold orange: "Every time." Below all: "The skeptics become the builders." in small regular warm cream.`,
        argument: 'The single dividing line shows that the only variable is whether they\'ve seen it work on their environment.',
        background: 'deep warm brown #1e1614',
        headline: '"The dividing line isn\'t budget, team size, or technical skill." — bold, sentence case, warm cream',
      },
      c: {
        label: '"Proven skeptics." — two words that reframe the entire post',
        approach: 'Single phrase as visual object — the unexpected framing',
        scene: `On a deep warm brown canvas, a single bold phrase dominates the center: "Proven skeptics." in large warm cream (#f7f5f2) bold — taking up roughly 20% of canvas height, centered, alone. Below it in medium warm cream: "They move the fastest. Every time." Below that in small warm cream: "8 IT teams. 3 groups. Same pattern." Generous dark space above and below the text block. The phrase "Proven skeptics" reframes the group entirely — they\'re not just skeptical, they\'re the most thoroughly tested and the most convinced.`,
        argument: 'The skeptics aren\'t the problem — they\'re the opportunity. Two words reframe everything.',
        background: 'deep warm brown #1e1614',
        headline: '"The most skeptical teams become the fastest builders." — bold, sentence case, warm cream',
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
console.log('Review each file, add SELECTED: A/B/C, then run: node generate-week1-valli-selected.js');
