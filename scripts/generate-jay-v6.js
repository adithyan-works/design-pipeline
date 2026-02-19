import 'dotenv/config';
import { generateImage } from './ai/generate.js';
import { writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/jay-v6';

// Style: Anthropic Editorial + Visual Object Metaphors
// V5 failed because prompts described TEXT LAYOUTS, not VISUAL SCENES.
// V6 puts OBJECTS and VISUAL METAPHORS inside the editorial frame.
// Dark bg corrected to actual deep warm brown (#1e1614), not light beige.

function makeStyleSuffix(bgColor, bgName) {
  return `
Style: Premium SaaS editorial marketing image inspired by Anthropic and Claude marketing materials. ${bgName} (${bgColor}) background fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly different shade of the background add minimal texture — barely visible. Content floats as clean elements on the background — spacious, intentional, premium.

Typography: Clean modern sans-serif (like Geist or Inter). ${bgColor === '#1e1614' ? 'Warm cream (#f7f5f2)' : 'Warm brown (#2d201d)'} for all text — never pure black. Headlines bold, sentence case only. Body text regular weight.

Colors: ${bgColor === '#1e1614' ? 'Cream text (#f7f5f2), ' : 'Warm brown text (#2d201d), '}blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills.

The image must tell a STORY through VISUAL OBJECTS — not text layouts. Think physical metaphors, real-world objects, spatial relationships. Someone scrolling LinkedIn should get the message from the SHAPES and OBJECTS before reading any text.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects, circuit line patterns, crossed-out or strikethrough elements, footer separator lines, cartoon elements, puzzle pieces, lightbulbs, shields, icebergs.`;
}

// Background variants per post
const bgVariants = {
  post1: [
    { color: '#f7f5f2', name: 'Warm beige' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#d5cee0', name: 'Soft lavender' },
  ],
  post2: [
    { color: '#f7f5f2', name: 'Warm beige' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#d4ddd4', name: 'Sage green' },
  ],
  post3: [
    { color: '#f7f5f2', name: 'Warm beige' },
    { color: '#1e1614', name: 'Deep warm brown' },
    { color: '#dcc8b8', name: 'Warm clay' },
  ],
};

function makePrompt(postId, bgColor, bgName) {
  const style = makeStyleSuffix(bgColor, bgName);
  const textColor = bgColor === '#1e1614' ? 'warm cream (#f7f5f2)' : 'warm brown (#2d201d)';

  if (postId === 'post1') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

The image uses a TELESCOPE/BINOCULARS visual metaphor to tell the story of "context = clarity."

On a ${bgName} (${bgColor}) background, a large pair of elegant binoculars floats in the center — rendered as a clean, flat illustration with warm tones. The binoculars are shown from the front, looking toward the viewer.

THE KEY VISUAL TRICK: Through the two circular lenses of the binoculars, the viewer sees CRYSTAL CLEAR, detailed content:
- LEFT LENS: A crisp, detailed view of a Slack-like interface — purple (#4A154B) sidebar, channel names "#eng-team", message snippets, timestamps. Everything sharp and readable.
- RIGHT LENS: A crisp, detailed view of a Jira-like board — blue (#0052CC) header, columns "To do / In progress / Done", small ticket cards with labels. Everything sharp and readable.

OUTSIDE the binoculars — surrounding them on the ${bgName} background — scattered blurry, faded, generic shapes. Vague rectangles, indistinct icons, illegible text blocks. Everything outside the lenses is fuzzy and useless — representing what AI sees WITHOUT your organizational context.

The CONTRAST between the sharp detail inside the lenses and the blurry mess outside IS the entire visual story. Context = seeing clearly. No context = seeing nothing useful.

Small headline above: "Your context is your moat" in bold sentence case, ${textColor}.
Below the binoculars: "What only your organization knows." in smaller regular weight.

The binoculars should look premium — not cartoonish. Think product photography quality, flat-rendered, with warm brown (#2d201d) body and metallic blue (#72a5cf) accents on the focus rings.
${style}`;
  }

  if (postId === 'post2') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

The image uses a SWISS ARMY KNIFE visual metaphor to tell the story of "AI upgrades your role."

On a ${bgName} (${bgColor}) background, a large Swiss Army knife floats in the center — rendered as a clean, premium flat illustration.

THE KEY VISUAL: The knife has TWO SETS of tools deployed:

SMALL, FOLDED-IN TOOLS (the old IT role — being retired):
These blades are small, folded mostly closed, and slightly faded/muted. Each has a tiny label:
- A small blade labeled "847 tickets/mo"
- A small screwdriver labeled "password resets"
- A small file labeled "provisioning"
- A small can opener labeled "status updates"
These are mundane, repetitive — visually insignificant.

LARGE, DEPLOYED TOOLS (the upgraded IT role — gleaming and prominent):
These blades are BIG, fully extended outward, and use vibrant brand colors. Each has a bold label:
- A large blue (#72a5cf) blade labeled "System architecture"
- A large green (#618d57) blade labeled "Automation workflows"
- A large purple (#9d88cc) blade labeled "Cross-tool integration"
- A large orange (#f07e10) blade labeled "Strategic planning"
These are impressive, strategic — visually dominant.

The SIZE CONTRAST between the tiny folded tools and the massive deployed tools tells the entire story at a glance. The old role was small and repetitive. The new role is expansive and strategic.

The knife handle is warm brown (#2d201d) with a subtle Stitchflow-green (#618d57) accent stripe.

Small headline above: "That's not a consolation prize. That's the upgrade." in bold sentence case, ${textColor}.
Below: "AI handles throughput. You handle everything that matters." in smaller regular weight.
${style}`;
  }

  if (postId === 'post3') {
    return `A premium editorial marketing image for LinkedIn (landscape 16:9).

The image uses a DRAMATIC SCALE CONTRAST to tell the story of capability amplification — not just speed improvement.

On a ${bgName} (${bgColor}) background:

TOP-LEFT CORNER — deliberately tiny and pathetic:
A miniature speedometer or gauge, barely visible, with its needle barely past the starting mark. Next to it in tiny muted text: "10% faster". The gauge is small, gray, underwhelming — it should look laughably insignificant.

DOMINATING THE CENTER AND RIGHT — massive and bold:
Five thick horizontal rocket/arrow shapes, each a different brand color, pointing right with bold multiplier numbers:
- A massive orange (#f07e10) arrow stretching almost the entire width — "8x" in huge bold text — labeled "End-to-end workflows"
- A long coral (#eb6548) arrow — "6x" — labeled "System architecture"
- A medium-long purple (#9d88cc) arrow — "5x" — labeled "Process automation"
- A medium blue (#72a5cf) arrow — "3x" — labeled "Cross-tool integration"
- A shorter green (#618d57) arrow — "2x" — labeled "Task delegation"

The arrows should be THICK, bold, and have pointed tips — not thin corporate chart lines. They should look like force vectors or thrust indicators. The multiplier numbers (8x, 6x, etc.) should be HUGE and immediately readable at any size.

The visual story: the tiny pathetic speedometer in the corner is DWARFED by these massive capability arrows. "Faster" is the wrong frame — "more capable" is the right one.

Headline above: "Not 10% faster. 2x–8x more capable." in bold sentence case, ${textColor}.
Below: "Real engineering and operations work. Not demos." in smaller regular weight.
${style}`;
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  console.log('Jay Post Style Test — Round 6 (Visual Object Metaphors)');
  console.log('Model: gemini-3-pro-image-preview');
  console.log('Style: anthropic-editorial + visual metaphors (not text layouts)');
  console.log('Dark bg: #1e1614 (corrected deep warm brown)');
  console.log('Variants: beige / deep brown / accent per post\n');

  const postIds = ['post1', 'post2', 'post3'];
  const postTitles = {
    post1: 'Your context is your moat (binoculars)',
    post2: 'The Upgrade (Swiss Army knife)',
    post3: '2x-8x Capability Amplification (scale contrast)',
  };

  for (const postId of postIds) {
    const variants = bgVariants[postId];
    console.log(`\n━━━ ${postId}: "${postTitles[postId]}" ━━━`);

    for (let i = 0; i < variants.length; i++) {
      const { color, name } = variants[i];
      const variantLabel = i === 0 ? 'beige' : i === 1 ? 'dark' : 'accent';
      console.log(`  Generating v${i + 1} (${name})...`);

      try {
        const prompt = makePrompt(postId, color, name);
        const buffer = await generateImage({ prompt });
        const filename = `${postId}-${variantLabel}.png`;
        writeFileSync(`${OUT}/${filename}`, buffer);
        console.log(`  ✓ ${filename} (${(buffer.length / 1024).toFixed(0)} KB)`);
      } catch (err) {
        console.error(`  ✗ ${postId} ${variantLabel} failed: ${err.message}`);
      }
    }
  }

  console.log(`\nDone! 9 images in ${OUT}/`);
}

main().catch(console.error);
