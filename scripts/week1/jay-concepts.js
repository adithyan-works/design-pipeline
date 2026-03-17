import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'prompts/week1/jay';
mkdirSync(OUT, { recursive: true });

// Lane: Jay (CEO) — Week 1 concept options
// Run this script to write concept markdown files for user review.
// After reviewing, add SELECTED: A, B, or C to each file.
// Then run: node generate-week1-jay-selected.js

export const concepts = {

  'post-46': {
    date: '2026-02-24',
    title: 'K-shape salary split',
    hookMechanism: 'Specificity — exact BLS data ($55K gap, -2.3% help desk, +16% cloud/devops since 2019)',
    options: {
      a: {
        label: 'Two salary bars: the gap is the hero',
        approach: 'Direct data visualization',
        scene: `Two vertical bars stand side by side on a deep warm brown background, generous empty space around them. The left bar is short — roughly one-quarter the canvas height — filled with muted gray (#a89f9a), labeled "Help desk" in small warm cream below, with "-2.3% since 2021" smaller below that. The right bar is tall — three-quarters of the canvas height — in blue (#72a5cf), labeled "Cloud / DevOps" in small warm cream, with "+16% since 2019" below. Between the bars at their height gap midpoint, "$55,000" floats in massive orange (#f07e10) bold — the number is roughly 2x the width of both bars. The height difference and the floating number together are the entire argument.`,
        argument: 'The salary data has already split — the gap exists in the numbers today, not as a prediction.',
        background: 'deep warm brown #1e1614',
        headline: '"IT salaries are telling us something." — bold, sentence case, warm cream',
      },
      b: {
        label: 'Two forking career paths from the same starting point',
        approach: 'Path divergence metaphor',
        scene: `Two horizontal lines originate from the same point on the left of a warm cream canvas and diverge toward the right edge. The upper line curves boldly upward in green (#618d57), thick and confident, labeled "System-builders" with a subtle upward arrow near the right end. The lower line curves gently downward in muted gray (#a89f9a), thin and receding, labeled "Task-executors" with a downward arrow. At the exact divergence point — roughly one-third from the left — a small solid orange (#f07e10) circle marker labeled "AI" in tiny warm brown below it. The widening gap at the right edge is the visual argument.`,
        argument: 'One starting point, one catalyst, two completely different trajectories — the fork already happened.',
        background: 'warm cream #f7f5f2',
        headline: '"The K-shape is already in the salary data." — bold, sentence case, warm brown',
        supporting: '"BLS data. This is already happening." — regular weight',
      },
      c: {
        label: 'Just the number: "$55,000" alone on dark canvas',
        approach: 'Radical reduction — the gap as pure visual object',
        scene: `A single enormous "$55,000" is perfectly centered on a deep warm brown background in bold orange (#f07e10), taking up roughly 40% of canvas height and 60% of canvas width. The number is alone — no bars, no charts, no decorative elements. Intentional darkness surrounds it on all sides. Below the number in small warm cream, two lines stacked: "Help desk ↓ -2.3%" on the left and "Cloud / DevOps ↑ +16%" on the right — tiny relative to the dominant number. The number IS the gap. Nothing else is needed.`,
        argument: 'The gap is $55,000. The number needs no decoration — isolation is emphasis.',
        background: 'deep warm brown #1e1614',
        headline: '"IT careers are splitting. The number is $55,000." — bold, sentence case, warm cream',
      },
    },
  },

  'post-47': {
    date: '2026-02-25',
    title: '95% AI projects fail',
    hookMechanism: 'Insider Secret — why 95% fail is context, not technology. MIT Sloan 2024.',
    options: {
      a: {
        label: '"95%" as the entire image — stat hero',
        approach: 'Single stat hero — isolation is emphasis',
        scene: `A single enormous "95%" is centered on a deep warm brown background in bold orange (#f07e10), taking up roughly 40% of canvas height. It floats in intentional dark space on all sides. Below in small warm cream: "of AI projects produce no measurable return." Slightly smaller: "MIT Sloan, 2024." Even smaller at the very bottom: "Not a technology failure. A context failure." Nothing else — the number is the entire story.`,
        argument: 'The failure rate is so overwhelming it needs no decoration. Isolation makes it undeniable.',
        background: 'deep warm brown #1e1614',
        headline: '"95% of AI projects produce no measurable return." — bold, sentence case, warm cream',
      },
      b: {
        label: 'Demo environment vs real environment — side by side panels',
        approach: 'Two-panel size contrast',
        scene: `Two white (#ffffff) rectangular panels on a warm cream background, separated by a gap. Left panel (35% canvas width) has a green (#618d57) header bar labeled "Demo environment." Inside: five clean rows, each with an app name and green checkmark. Neat, perfect. Label below: "5 apps. Clean data." Right panel (55% canvas width — noticeably larger) has a coral (#eb6548) header bar labeled "Your environment." Inside: fifteen-plus rows, half with small orange (#f07e10) "No API" badges. Some with question marks. Label below: "60+ apps. Half no API." Generous empty cream space above and below both panels.`,
        argument: 'The size difference between panels communicates the gap before a single word is read.',
        background: 'warm cream #f7f5f2',
        headline: '"Every demo runs on clean data." — bold, sentence case, warm brown',
        supporting: '"Your environment doesn\'t." — regular weight',
      },
      c: {
        label: 'Two words, extreme size contrast: "Technology?" vs "Context."',
        approach: 'Word as visual object — contradiction made visible through scale',
        scene: `On a deep warm brown canvas, two text elements face each other with extreme size contrast. On the left: "Technology?" in small muted gray (#a89f9a) text — roughly 8% of canvas height, quiet, receding, almost irrelevant. On the right, dominating the canvas: "Context." in massive warm cream (#f7f5f2) text — roughly 35% of canvas height, approximately 4x larger than "Technology?" Below both, in small warm cream centered: "95% of AI projects. Zero measurable return. MIT Sloan, 2024." The word "Context." overwhelms its counterpart — the scale is the argument.`,
        argument: 'The real cause of AI failure isn\'t the technology — and the size of each word makes that undeniable.',
        background: 'deep warm brown #1e1614',
        headline: '"95% of AI projects fail for the same reason. It\'s not the technology." — bold, sentence case, warm cream',
      },
    },
  },

  'post-48': {
    date: '2026-02-26',
    title: 'Buy vs build equation flipped',
    hookMechanism: 'Contradiction — decades of "buy first" is now reversed by AI collapsing build cost.',
    options: {
      a: {
        label: 'Balance scale tipped to the right (build side)',
        approach: 'Physical object metaphor — scale as visual argument',
        scene: `A balance scale sits centered on a warm cream background with generous empty space around it. The scale is tipped decisively to the RIGHT — the right pan sits conspicuously low and heavy, the left pan floats high and light. The scale beam is a thick warm brown (#2d201d) bar with a triangular fulcrum beneath its center. On the heavy right pan: "Build" in large bold warm brown. Directly below the pan: "days · specific · yours." in small warm brown. On the floating left pan: "Buy" in medium muted gray (#a89f9a). Below: "months · generic · locked in." in smaller muted gray. The tilt is dramatic — the right pan sits at least 2x as far below the center as the left pan rises above it.`,
        argument: 'The balance has permanently shifted — the build side carries weight now. The scale says this without words.',
        background: 'warm cream #f7f5f2',
        headline: '"The buy vs build equation just flipped." — bold, sentence case, warm brown',
        supporting: '"The default changed." — regular weight',
      },
      b: {
        label: 'Old math vs new math — two stacked equations',
        approach: 'Equation comparison with size contrast',
        scene: `Two horizontal equation flows stack vertically on a deep warm brown background, separated by generous empty space. Top equation (small, muted — about 15% canvas height): "Buy tool" → "80% right" → "months of config" → "still 80%" in muted gray (#a89f9a) text with thin gray arrows. Feels tired and small. Bottom equation (large, dominant — about 2.5x the height): "Describe process" → "AI builds" → "days" → "100% yours" in bold warm cream (#f7f5f2) with solid orange (#f07e10) arrows. The bottom equation commands the canvas.`,
        argument: 'New math has replaced old math. Size contrast makes the shift undeniable.',
        background: 'deep warm brown #1e1614',
        headline: '"The buy vs build equation just flipped." — bold, sentence case, warm cream',
      },
      c: {
        label: 'A single ">" symbol — the entire argument in one character',
        approach: 'Radical reduction — mathematical operator as visual hook',
        scene: `On a deep warm brown canvas, a single enormous ">" symbol sits centered — rendered in bold orange (#f07e10), taking up roughly 35% of canvas height. It is the entire visual. To its LEFT: "Buy" in small muted gray (#a89f9a) text. To its RIGHT: "Build" in medium bold warm cream (#f7f5f2) text. Below the symbol in small warm cream: "The default changed." Nothing else. The greater-than sign is the entire argument — build now outweighs buy.`,
        argument: 'The inversion of a decades-old default, expressed in a single mathematical symbol.',
        background: 'deep warm brown #1e1614',
        headline: '"The buy vs build equation just flipped." — bold, sentence case, warm cream',
      },
    },
  },

  'post-49': {
    date: '2026-02-27',
    title: 'Three types of teams',
    hookMechanism: 'POV Disguise — "which group are you?" framing puts viewer in one of the three.',
    options: {
      a: {
        label: 'Three columns — one per team type',
        approach: 'Three-column data layout',
        scene: `Three clean vertical rectangular columns stand side by side on a warm cream background, equal in width with clear gaps between them. Each has a solid colored header bar at the top and a white (#ffffff) content area below. Left column: green (#618d57) header — "Already building." with descriptor: "Why can't AI handle my specific apps?" Center column: orange (#f07e10) header — "Want to start." with descriptor: "Can't find the starting point." Right column: blue (#72a5cf) header — "Need proof first." with descriptor: "Burned before. 60% coverage, called it done." Generous empty cream space above and below all columns. No other elements.`,
        argument: 'Three groups exist — the colors and energy of the headers communicate each before the words are read.',
        background: 'warm cream #f7f5f2',
        headline: '"We talked to IT teams about AI. They fell into 3 groups." — bold, sentence case, warm brown',
      },
      b: {
        label: 'Spectrum bar with spotlight on the skeptics',
        approach: 'Spectrum with asymmetric emphasis',
        scene: `A horizontal spectrum bar stretches across the center of a deep warm brown canvas (about 70% canvas width). Three sections labeled along the bar: "Already building" on the left in small green (#618d57) text, "Want to start" in the center in small orange (#f07e10) text, "Need proof first" on the right in noticeably larger bold warm cream (#f7f5f2) — about 2x the font size of the others. Behind the rightmost section, a subtle circular warm glow creates a soft spotlight. Below the bar, separated: "They move the fastest." in medium warm cream. Below: "The skeptics become the builders." in smaller warm cream.`,
        argument: 'The skeptics — the rightmost group — are highlighted because they\'re the most valuable insight.',
        background: 'deep warm brown #1e1614',
        headline: '"The most skeptical teams move fastest once they see it." — bold, sentence case, warm cream',
      },
      c: {
        label: 'Three numbered cards with one word each — the reveal is the caption',
        approach: 'Minimal visual — the final label delivers the hook',
        scene: `Three small white (#ffffff) square cards with warm brown outlines sit in a horizontal row on a deep warm brown canvas, centered with generous dark space above and below. Each card has a number at the top in orange (#f07e10) — "1," "2," "3" — and a single word in large bold warm cream below: "Building." then "Starting." then "Skeptical." Below all three cards, well-separated, a single bold warm cream line: "Group 3 moves fastest. Every time." Generous empty dark space dominates the canvas — the cards are small, the statement below them is the focal point.`,
        argument: 'The reveal: the skeptics — group 3 — are the ones who move fastest. The setup (three cards) earns the punchline.',
        background: 'deep warm brown #1e1614',
        headline: '"We talked to IT teams about AI. The answer surprised us." — bold, sentence case, warm cream',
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
    if (opt.supporting) {
      lines.push(`**Supporting text:** ${opt.supporting}`);
    }
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}

// Write concept files
for (const [postId, data] of Object.entries(concepts)) {
  const content = buildMarkdown(postId, data);
  const filepath = `${OUT}/${postId}.md`;
  writeFileSync(filepath, content);
  console.log(`✓ ${filepath}`);
}

console.log(`\nDone! ${Object.keys(concepts).length} concept files written to ${OUT}/`);
console.log('Review each file, add SELECTED: A/B/C, then run: node generate-week1-jay-selected.js');
