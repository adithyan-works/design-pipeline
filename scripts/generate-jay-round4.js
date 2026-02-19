import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync, mkdirSync } from 'fs';
import { loadFonts } from './templates/fonts.js';

const W = 1200;
const H = 627;
const OUT = 'generated/jay-round4';

// Brand palette
const P = {
  dark: '#2d201d',
  light: '#f7f5f2',
  blue: '#72a5cf',
  green: '#618d57',
  red: '#eb6548',
  purple: '#9d88cc',
  orange: '#f07e10',
  cta: '#a5315a',
};

// Element builder — auto-adds display:flex to divs (Satori requirement)
function h(type, style, ...children) {
  const flat = children.flat(Infinity).filter(c => c != null && c !== false);
  const s = type === 'div' && !style.display ? { display: 'flex', ...style } : style;
  return {
    type,
    props: {
      style: s,
      children: flat.length === 0 ? undefined : flat.length === 1 ? flat[0] : flat,
    },
  };
}

async function renderPng(element) {
  const fonts = loadFonts();
  const svg = await satori(element, { width: W, height: H, fonts });
  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
  return resvg.render().asPng();
}

// Subtle gradient bar at bottom for brand cohesion
function accentBar() {
  return h('div', {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: W,
    height: 4,
    backgroundImage: `linear-gradient(90deg, ${P.blue}, ${P.green}, ${P.orange}, ${P.red}, ${P.purple})`,
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST 1: "Your context is your moat"
// Concept: Two-column comparison — generic AI vs specific you
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function post1(isDark) {
  const bg = isDark ? P.dark : P.light;
  const text = isDark ? P.light : P.dark;
  const muted = isDark ? 'rgba(247,245,242,0.30)' : 'rgba(45,32,29,0.28)';
  const mutedBorder = isDark ? 'rgba(247,245,242,0.10)' : 'rgba(45,32,29,0.08)';
  const rightBg = isDark ? 'rgba(114,165,207,0.10)' : 'rgba(114,165,207,0.08)';
  const leftBg = isDark ? 'rgba(247,245,242,0.03)' : 'rgba(45,32,29,0.03)';

  const leftItems = [
    'General knowledge',
    'Best practices',
    'Common patterns',
    'Public documentation',
  ];
  const rightItems = [
    'Your Q3 priorities',
    "Which process lives in Sarah's head",
    'Why that workaround exists',
    'How your org actually works',
  ];

  return h('div', {
    width: W, height: H, display: 'flex', flexDirection: 'column',
    backgroundColor: bg, padding: '48px 56px 52px', fontFamily: 'Geist',
    position: 'relative',
  },
    // Headline
    h('div', { display: 'flex', flexDirection: 'column', marginBottom: 4 },
      h('span', {
        fontSize: 46, fontWeight: 700, color: muted, lineHeight: 1.15,
      }, 'AI IS POWERFUL BUT GENERIC.'),
      h('span', {
        fontSize: 46, fontWeight: 700, color: text, lineHeight: 1.15, marginTop: 2,
      }, "YOU'RE NOT."),
    ),

    // Accent line
    h('div', { width: 56, height: 3, backgroundColor: P.blue, marginTop: 16, marginBottom: 24 }),

    // Comparison columns
    h('div', { display: 'flex', flex: 1, gap: 32 },
      // Left — What AI can access
      h('div', { flex: 1, display: 'flex', flexDirection: 'column' },
        h('span', {
          fontSize: 11, fontWeight: 600, letterSpacing: 2.5,
          color: muted, marginBottom: 16,
        }, 'WHAT AI CAN ACCESS'),
        ...leftItems.map(item =>
          h('div', {
            display: 'flex', alignItems: 'center',
            backgroundColor: leftBg, borderLeft: `3px solid ${mutedBorder}`,
            padding: '10px 16px', marginBottom: 8, borderRadius: 4,
          },
            h('span', { fontSize: 17, color: muted, fontWeight: 400 }, item),
          )
        ),
      ),

      // Vertical divider
      h('div', { width: 1, backgroundColor: mutedBorder, marginTop: 32 }),

      // Right — What only you know
      h('div', { flex: 1, display: 'flex', flexDirection: 'column' },
        h('span', {
          fontSize: 11, fontWeight: 600, letterSpacing: 2.5,
          color: P.blue, marginBottom: 16,
        }, 'WHAT ONLY YOU KNOW'),
        ...rightItems.map(item =>
          h('div', {
            display: 'flex', alignItems: 'center',
            backgroundColor: rightBg, borderLeft: `3px solid ${P.blue}`,
            padding: '10px 16px', marginBottom: 8, borderRadius: 4,
          },
            h('span', { fontSize: 17, color: text, fontWeight: 500 }, item),
          )
        ),
      ),
    ),

    // Tagline
    h('div', { marginTop: 16 },
      h('span', {
        fontSize: 18, fontWeight: 600,
        color: isDark ? 'rgba(247,245,242,0.55)' : 'rgba(45,32,29,0.50)',
      }, 'Your context is your moat. And it\'s becoming more valuable, not less.'),
    ),

    accentBar(),
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST 2: "The Upgrade"
// Concept: Before/After — throughput (struck-through) → judgment (highlighted)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function post2(isDark) {
  const bg = isDark ? P.dark : P.light;
  const text = isDark ? P.light : P.dark;
  const muted = isDark ? 'rgba(247,245,242,0.25)' : 'rgba(45,32,29,0.22)';
  const mutedText = isDark ? 'rgba(247,245,242,0.35)' : 'rgba(45,32,29,0.30)';
  const greenBg = isDark ? 'rgba(97,141,87,0.12)' : 'rgba(97,141,87,0.10)';

  const oldItems = ['Tickets closed', 'Accounts provisioned', 'Requests resolved'];
  const newItems = ['Judgment', 'System design', 'Architecture'];

  return h('div', {
    width: W, height: H, display: 'flex', flexDirection: 'column',
    backgroundColor: bg, padding: '48px 56px 52px', fontFamily: 'Geist',
    position: 'relative',
  },
    // Headline
    h('span', {
      fontSize: 38, fontWeight: 700, color: text, lineHeight: 1.2, marginBottom: 8,
    }, 'AI IS BETTER AT THROUGHPUT THAN YOU.'),

    // Sub-headline
    h('span', {
      fontSize: 20, fontWeight: 400, color: mutedText, marginBottom: 28,
    }, "So what's left?"),

    // Before / After columns
    h('div', { display: 'flex', flex: 1, gap: 40 },
      // BEFORE column
      h('div', { flex: 1, display: 'flex', flexDirection: 'column' },
        h('div', { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 },
          h('span', {
            fontSize: 11, fontWeight: 600, letterSpacing: 3, color: P.red,
          }, 'BEFORE'),
          h('div', { width: 1, height: 12, backgroundColor: muted }),
          h('span', { fontSize: 13, color: mutedText, fontWeight: 400 }, 'Throughput'),
        ),
        ...oldItems.map(item =>
          h('div', { display: 'flex', alignItems: 'center', marginBottom: 14 },
            h('span', {
              fontSize: 26, fontWeight: 500, color: muted,
              textDecoration: 'line-through',
            }, item),
          )
        ),
      ),

      // Arrow
      h('div', {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: 64,
      },
        h('span', {
          fontSize: 56, color: isDark ? 'rgba(247,245,242,0.12)' : 'rgba(45,32,29,0.10)',
          fontWeight: 300,
        }, '\u2192'),
      ),

      // AFTER column
      h('div', { flex: 1, display: 'flex', flexDirection: 'column' },
        h('div', { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 },
          h('span', {
            fontSize: 11, fontWeight: 600, letterSpacing: 3, color: P.green,
          }, 'AFTER'),
          h('div', { width: 1, height: 12, backgroundColor: muted }),
          h('span', { fontSize: 13, color: isDark ? 'rgba(247,245,242,0.50)' : 'rgba(45,32,29,0.45)', fontWeight: 400 }, '10x value'),
        ),
        ...newItems.map(item =>
          h('div', {
            display: 'flex', alignItems: 'center',
            backgroundColor: greenBg, borderLeft: `3px solid ${P.green}`,
            padding: '10px 20px', marginBottom: 10, borderRadius: 4,
          },
            h('span', { fontSize: 28, fontWeight: 600, color: text }, item),
          )
        ),
      ),
    ),

    // Bottom tagline
    h('div', { display: 'flex', marginTop: 16 },
      h('span', {
        fontSize: 18, fontWeight: 400, color: mutedText,
      }, "That's not a consolation prize. "),
      h('span', {
        fontSize: 18, fontWeight: 700, color: text,
      }, "That's the upgrade."),
    ),

    accentBar(),
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST 3: "2x–8x Capability Amplification"
// Concept: Horizontal bar chart — real data, not decoration
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function post3(isDark) {
  const bg = isDark ? P.dark : P.light;
  const text = isDark ? P.light : P.dark;
  const muted = isDark ? 'rgba(247,245,242,0.35)' : 'rgba(45,32,29,0.30)';
  const labelColor = isDark ? 'rgba(247,245,242,0.55)' : 'rgba(45,32,29,0.50)';

  const bars = [
    { label: 'End-to-end workflow', value: 8, color: P.orange },
    { label: 'System architecture', value: 6, color: P.red },
    { label: 'Process automation', value: 5, color: P.purple },
    { label: 'Cross-tool integration', value: 3, color: P.blue },
    { label: 'Task delegation', value: 2, color: P.green },
  ];

  const maxBarW = 620;

  return h('div', {
    width: W, height: H, display: 'flex', flexDirection: 'column',
    backgroundColor: bg, padding: '44px 56px 52px', fontFamily: 'Geist',
    position: 'relative',
  },
    // Header
    h('span', {
      fontSize: 11, fontWeight: 600, letterSpacing: 3, color: muted, marginBottom: 10,
    }, 'CAPABILITY AMPLIFICATION'),

    // Big stat + context
    h('div', { display: 'flex', alignItems: 'baseline', gap: 14 },
      h('span', {
        fontSize: 64, fontWeight: 700, color: P.orange, lineHeight: 1,
      }, '2x\u20138x'),
      h('span', {
        fontSize: 22, fontWeight: 500, color: text, lineHeight: 1,
      }, 'on real work'),
    ),

    // Accent line
    h('div', { width: 56, height: 3, backgroundColor: P.orange, marginTop: 14, marginBottom: 24 }),

    // Bar chart
    h('div', {
      display: 'flex', flexDirection: 'column', flex: 1,
      justifyContent: 'center', gap: 14,
    },
      ...bars.map(bar =>
        h('div', { display: 'flex', alignItems: 'center', gap: 16 },
          // Label
          h('span', {
            fontSize: 14, fontWeight: 500, color: labelColor,
            width: 190, textAlign: 'right',
          }, bar.label),
          // Bar
          h('div', {
            width: Math.round(maxBarW * (bar.value / 8)),
            height: 34,
            backgroundColor: bar.color,
            borderRadius: 4,
            opacity: isDark ? 0.80 : 0.70,
          }),
          // Value
          h('span', {
            fontSize: 20, fontWeight: 700, color: bar.color,
          }, `${bar.value}x`),
        )
      ),
    ),

    // Bottom qualifier
    h('div', { display: 'flex', marginTop: 12 },
      h('span', {
        fontSize: 16, color: muted, fontWeight: 400,
      }, 'Real engineering and operations work. Not demos.'),
    ),

    accentBar(),
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log('Jay Post Style Test — Round 4');
  console.log('Code-rendered content images (Satori)\n');

  const images = [
    ['post1-dark.png', post1(true)],
    ['post1-light.png', post1(false)],
    ['post2-dark.png', post2(true)],
    ['post2-light.png', post2(false)],
    ['post3-dark.png', post3(true)],
    ['post3-light.png', post3(false)],
  ];

  for (const [filename, element] of images) {
    const buffer = await renderPng(element);
    writeFileSync(`${OUT}/${filename}`, buffer);
    console.log(`  \u2713 ${filename}`);
  }

  console.log(`\nDone! 6 images in ${OUT}/`);
}

main().catch(console.error);
