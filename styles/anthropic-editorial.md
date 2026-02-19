# Style: Anthropic Editorial

**Locked in:** February 2026
**Iterations to define:** In progress
**Reference brands:** Anthropic/Claude, ElevenLabs, Granola, Whimsical, Wispr Flow

---

## Quick Reference

**One-line description:**
Premium editorial SaaS marketing images — unified backgrounds, floating UI mockups, clean data visualization, massive whitespace.

**Use for:**
LinkedIn thought leadership posts — CEO-level content about AI, IT operations, SaaS management.

**Reference aesthetic:**
Anthropic product marketing (sage/lavender/cream backgrounds + floating UI cards), ElevenLabs editorial polish, Granola clean simplicity.

**Mood words:**
Premium, editorial, confident, warm, spacious, modern

---

## The Design Language

### Core Philosophy

Every image follows ONE rule: **a single unified background color with floating content elements on top.**

This is how Anthropic does it. This is how ElevenLabs does it. This is what makes it look premium vs. amateur.

- NOT: split-screen with two different backgrounds
- NOT: dark left half / light right half
- NOT: cluttered canvas with competing elements
- YES: one warm background, one or two floating UI cards/charts, generous space around everything

### The Formula

```
[Warm unified background color]
  └── [Floating content element(s)]
       └── Clean data viz / UI mockup / chart
  └── [Headline text — sentence case, bold]
  └── [Subtext — lighter weight, smaller]
```

---

## Technical Specifications

### Background Colors (pick ONE per image)

| Name | Hex | When to use |
|------|-----|-------------|
| Warm cream | #f7f5f2 | Default — light, editorial |
| Sage green | #d4ddd4 | Data viz, growth, capability topics |
| Dusty lavender | #d5cee0 | Strategy, transformation topics |
| Warm rose | #d4a5a5 | Urgency, attention, CTA topics |
| Soft clay | #d6c4b0 | Neutral, professional, trust topics |

Each background can have **very subtle organic curved lines** (same color, 5-10% darker) like Anthropic uses — barely visible, adds texture without noise.

### Typography

| Element | Font | Weight | Size | Casing |
|---------|------|--------|------|--------|
| H1 headline | Geist | Bold (700) | Large | Sentence case ONLY |
| H2 subtext | Geist | Regular (400) | Medium | Sentence case |
| Labels/data | Geist | Medium (500) | Small | Sentence case |
| Numbers/stats | Geist | Bold (700) | Extra large | N/A |

**Critical rules:**
- NEVER use ALL CAPS for any text
- Bold H1 + Regular H2 — clear weight hierarchy
- Never invert text colors between headline levels (e.g., dark H1 + light H2 on same background)
- All text in warm brown (#2d201d), never pure black

### Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| Text / lines | #2d201d | All text, outlines — NEVER pure black |
| Background | #f7f5f2 | Default warm beige canvas |
| Blue | #72a5cf | Data, information, IdP, trust |
| Green | #618d57 | Success, growth, automation |
| Red/coral | #eb6548 | Alerts, problems, before states |
| Purple | #9d88cc | Highlight, premium, strategy |
| Orange | #f07e10 | Key callouts, attention, top metrics |
| CTA accent | #a5315a | Call-to-action elements |
| Muted | #a89f9a | Inactive, secondary elements |

### Floating UI Elements

The main content sits inside **floating cards** on the background:

- White (#ffffff) or very light (#fafaf8) card fill
- Subtle rounded corners (8-12px radius) — this is the CARD, not the image border
- Very subtle shadow (not drop shadow — think Anthropic's soft elevation)
- Content inside cards: charts, data viz, UI mockups, progress indicators
- Cards should look like real product interfaces

### When Depicting Third-Party Apps

**Make them look like the actual product:**

| App | Visual description |
|-----|-------------------|
| Slack | Purple sidebar (#4A154B), white message area, green online dots, channel list with # prefix, message bubbles with user avatars |
| Jira | White board view with blue (#0052CC) header bar, columns (To Do / In Progress / Done), card-style tickets with colored priority dots |
| Google Workspace | Clean white interface, Google's blue (#4285F4) / red (#EA4335) / yellow (#FBBC05) / green (#34A853) accents, material design cards |
| Notion | Clean white page, sidebar with page tree, serif headings, toggle blocks, database tables with colored tags |
| HubSpot | Orange (#FF7A59) accents, white dashboard, metric cards, chart widgets |
| Figma | Dark sidebar (#2c2c2c), white canvas, purple selection handles, layer panel |
| Salesforce | Blue (#00A1E0) header, white record layouts, Lightning component cards |

Don't use random colored squares. Describe the actual UI structure and brand colors.

### Data Visualization

When the content is about data/metrics/comparisons:

- Use clean bar charts, line charts, or metric cards
- Bars should be solid brand colors (not gradient)
- Chart sits inside a floating white card
- Axis labels in Geist Regular, warm brown
- No 3D effects, no decorative chart elements
- The chart should look like it belongs on a premium SaaS dashboard
- Numbers should be large and prominent (Geist Bold)

---

## Composition Rules

### Layout

| Rule | Detail |
|------|--------|
| Background | ONE unified color, edge-to-edge, fills entire canvas |
| Content density | 30-40% of canvas is content, rest is breathing room |
| Element count | Maximum 2-3 floating elements per image |
| Text amount | Headline + one line of subtext. That's it. |
| Alignment | Center-weighted or golden ratio positioning |
| Image border | NONE — content fills edge-to-edge, no rounded corner frame |

### What Goes Where

```
┌─────────────────────────────────────────────┐
│                                             │
│   Headline text (bold, sentence case)       │
│   Subtext (regular weight, smaller)         │
│                                             │
│        ┌─────────────────────┐              │
│        │                     │              │
│        │  Floating UI card   │              │
│        │  with actual        │              │
│        │  content inside     │              │
│        │                     │              │
│        └─────────────────────┘              │
│                                             │
│                                    brandmark│
└─────────────────────────────────────────────┘
```

---

## Must Avoid

1. **ALL CAPS text** — sentence case only, always
2. **Split-screen light/dark backgrounds** — one unified color
3. **Circuit line patterns** — on backgrounds or surfaces
4. **Crossed-out / strikethrough elements** — find better ways to show "before"
5. **Footer separator lines** — no horizontal rules with tagline text
6. **Two different UI styles in one image** — maintain visual consistency
7. **Cluttered text** — headline + subtext max, consumable at a glance
8. **Pure black (#000000)** — always warm brown (#2d201d)
9. **Drop shadows** — only very subtle card elevation
10. **Gradients** — flat fills only
11. **3D effects** — flat, 2D, editorial
12. **Random colored squares for app icons** — describe real UI
13. **Characters / people / robots** — never for Jay posts
14. **Cliché metaphors** — no puzzles, icebergs, lightbulbs, shields

---

## Prompt Structure

```
A premium editorial marketing image for LinkedIn (landscape, 16:9 aspect ratio).

Background: [chosen background color] fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly darker shade of the same color add minimal texture — barely visible, like Anthropic's marketing materials.

[CONTENT DESCRIPTION — what's shown in the floating UI card(s)]

Typography: Headline "[HEADLINE TEXT]" in bold Geist font, sentence case, warm brown (#2d201d). Below it, "[SUBTEXT]" in regular weight, smaller size, same color.

Style: Premium SaaS editorial design. Think Anthropic/Claude marketing quality — clean, spacious, warm. Floating white UI card(s) with very subtle rounded corners and soft elevation. Massive whitespace. The image should feel expensive and intentional.

Colors: Use only these brand colors — warm brown text (#2d201d), blue (#72a5cf), green (#618d57), red (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills.

Do not include: people, characters, robots, pure black (#000000), ALL CAPS text, gradients, drop shadows, 3D effects, circuit patterns, split-screen backgrounds, cluttered elements, footer separator lines.
```

---

## Example Prompts

### Data Visualization Post (like Post 3 v1 — the one that worked)

```
A premium editorial marketing image for LinkedIn (landscape, 16:9 aspect ratio).

Background: Warm cream (#f7f5f2) fills the entire canvas edge-to-edge. Very subtle organic curved lines in (#ede8e2) add minimal texture.

A large floating white card dominates the center, containing a clean horizontal bar chart titled "Capability amplification" in warm brown Geist Bold. Five bars show multiplied output:
- "End-to-end workflow: 8x" — long orange bar (#f07e10)
- "System architecture: 6x" — coral bar (#eb6548)
- "Process automation: 5x" — purple bar (#9d88cc)
- "Cross-tool integration: 3x" — blue bar (#72a5cf)
- "Task delegation: 2x" — green bar (#618d57)
The bars are clean, flat-filled, with rounded ends. Labels in Geist Regular.

Above the card: "Not 10% faster. 2x–8x more capable." in bold sentence case, warm brown (#2d201d).
Below the card in smaller text: "Real engineering and operations work. Not demos."

Style: Premium SaaS editorial design. Think Anthropic/Claude marketing quality. Massive whitespace around the card. The chart should look like it belongs on a premium analytics dashboard.

Do not include: people, characters, ALL CAPS, pure black, gradients, 3D effects, circuit patterns, multiple backgrounds.
```

### UI Mockup Post (showing third-party tools)

```
A premium editorial marketing image for LinkedIn (landscape, 16:9 aspect ratio).

Background: Sage green (#d4ddd4) fills the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly darker shade.

A floating white card shows a clean organizational knowledge board. Inside: small recognizable UI elements — a Slack-like purple sidebar with channel names (#general, #eng-team), a Jira-like board with blue header and ticket cards, a Google Docs-like document with a shared cursor. These are connected by thin warm brown (#2d201d) lines suggesting integration. Each element is labeled below in Geist Medium.

Above the card: "Your context is your moat" in bold sentence case, warm brown.
Below in smaller text: "What only your organization knows."

Style: Premium SaaS editorial. Anthropic-level quality. The UI mockups should look like real product interfaces, not generic rectangles. Generous whitespace.

Do not include: people, characters, ALL CAPS, pure black, gradients, split backgrounds, cluttered elements.
```

---

## API Settings

```
model: gemini-3-pro-image-preview
aspect_ratio: implied by prompt (16:9 landscape)
size: 1536x1024
output_format: image/png
```

---

## Iteration History

| # | Changes | Key Learning |
|---|---------|--------------|
| 1 | Abstract AI generations (Gemini) | No style definition = random results |
| 2 | Satori code-rendered text cards | User wants AI images, not text cards |
| 3 | Detailed prompts but no style | Cluttered, inconsistent, bad typography. Post 3 v1 bar chart worked. |
| 4 | Formal style definition from reference brands | Current attempt |

---

## Notes

- Post 3 v1 from round 3 was the closest to acceptable — clean bar chart, unified background, no noise
- Anthropic's design philosophy: one background color, floating UI cards, massive space
- When in doubt: LESS content, MORE space
- The image should be consumable at a glance while scrolling LinkedIn
- Every image is a hook — creates curiosity, not just information
- Geist font family (Regular/Medium/SemiBold/Bold) — no serif
