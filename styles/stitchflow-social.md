# Style: Stitchflow Social Editorial

**Created:** February 2026
**Purpose:** LinkedIn thought leadership posts across all 5 Stitchflow social lanes
**Merged from:** anthropic-editorial (objects, hook-first, bold) + stitchflow-editorial (scene-writing, warm, flat fills)

---

## Core Philosophy

> Objects and data tell the visual story before any text is read.
> The image is a hook — not an explainer.

**Section-header format.** Write prompts using structured sections: VISUAL CONCEPT:, ELEMENTS:, FORBIDDEN:, TEXT:. Describe each element with a hex color, exact label text, and relative size. Every element that should appear must be named — anything unnamed gets fabricated by AI.

**Find the physical metaphor first.** Every idea has a real-world object that carries it. The balance scale for buy vs build. The diverging tracks for career trajectories. The broken wire for the context gap. Find the object BEFORE writing the prompt.

**Two text elements maximum.** Headline + one supporting line. The visual carries everything else. If you're specifying more than 3 text elements in the prompt, cut.

**No characters ever.** Objects, data visualizations, product UI mockups, and physical metaphors only.

---

## Background Colors

**Only two options. No exceptions.**

| Name | Hex | Text color |
|------|-----|------------|
| Warm cream | #f7f5f2 | Warm brown #2d201d |
| Deep warm brown | #1e1614 | Warm cream #f7f5f2 |

All other palette colors (blue, green, coral, purple, orange) appear **on objects, data elements, and highlights only — never as backgrounds.**

---

## Accent Palette (objects and highlights only)

| Color | Hex | Semantic meaning |
|-------|-----|-----------------|
| Blue | #72a5cf | Data, information, IdP, trust |
| Green | #618d57 | Success, after-states, automation |
| Coral | #eb6548 | Problems, before-states, errors |
| Purple | #9d88cc | Premium, strategy, highlight |
| Orange | #f07e10 | Key stats, dominant callouts, attention |
| Muted | #a89f9a | Inactive, "before", receding elements |
| White | #ffffff | Card/panel fills on dark background |

---

## Typography

- **Font:** Geist. Only Geist. Never Inter.
- **Headlines:** Bold, sentence case only. Never ALL CAPS.
- **Supporting text:** Regular weight, one line maximum.
- **Light bg (#f7f5f2):** Warm brown (#2d201d) for all text.
- **Dark bg (#1e1614):** Warm cream (#f7f5f2) for all text.

---

## Visual Formats by Content Type

| Format | Use when | Example |
|--------|----------|---------|
| Single stat hero | One number IS the story | "95%" alone in dark space |
| Data bars/chart | Comparing scale, salary divergence | Help desk vs Cloud/DevOps bars |
| Diverging paths | Career trajectories, before/after flow | Forking line with "AI" marker |
| Object metaphor | Abstract concept needs physical anchor | Balance scale for buy vs build |
| Two-panel contrast | Demo vs reality, before vs after | Small clean vs large messy |
| Product UI mockup | Real tools, browser tabs, admin consoles | Slack message card, 23 browser tabs |
| Flow diagram | Process steps, failure pattern | "Buy → Deploy → Hit wall" |
| Pricing table | Specific numbers, markup comparisons | SCIM tax table |
| Three columns | Categorizing groups, types | 3 team types side by side |

**Use a different format for each post. Never repeat the same template across all posts.**

---

## Content Theme → Visual Format Mapping

| Post Theme | Visual Approach |
|------------|-----------------|
| Visibility/hidden gaps | Named items in lit area vs named items in shadow/muted area |
| Before/After contrast | Two arrows or two-panel — label each side explicitly |
| Cost/pricing markup | Pricing table with exact numbers. Never a $ with downward arrow. |
| Manual vs automated | Long "manual" arrow vs short "automated" arrow + timeframe numbers |
| Missing integration/API | Flow diagram with named apps hitting a named wall/barrier |
| Capability range | Two horizontal arrows (long vs short). NOT a bar chart with invented values. |
| Tool sprawl | Named app logos + categories. Real logos via `logos:` metadata. |

---

## Canonical Prompt Format

**Write the concept using section headers. The runner strips the `# Prompt:` and `logos:` lines, then injects style rules around the remaining sections automatically.**

<!-- CANONICAL TEMPLATE START -->
```
# Prompt: post-XX-a

logos: [optional — comma-separated names matching assets/logos/logo-{name}.png]

VISUAL CONCEPT:
[One sentence: what the dominant visual IS. The scene.]

ELEMENTS:
- [element name], [hex color], labeled "[exact text]", [relative size — e.g., 1.5× others]
- [element name], [hex color], labeled "[exact text]"
- [repeat for every element that should appear]

FORBIDDEN:
[Comma-separated list of specific objects NOT to include for this post]

TEXT:
Headline: "[exact sentence case text]"
Supporting line: "[exact text — one line only]"
```
<!-- CANONICAL TEMPLATE END -->

**Good concept:**
```
# Prompt: post-71-a

logos: github, figma, monday

VISUAL CONCEPT:
A clean 4-column pricing table showing base plan vs SCIM-required plan costs, with markup
multipliers dominating the rightmost column.

ELEMENTS:
- Table header row, bold warm brown (#2d201d): columns "App" | "Base plan" | "With SCIM" | "Markup"
- Row 1: GitHub logo + text "GitHub" | "$4/user/mo" | "$21/user/mo" | "5.25×" in bold orange (#f07e10)
- Row 2: Figma logo + text "Figma" | "$16/user/mo" | "$55/user/mo" | "3.4×" in bold orange
- Bold label above table: "The SCIM tax."

FORBIDDEN:
Arrows, weighing scales, doors, broken cables, any element not listed above.

TEXT:
Headline: "You're paying 2-5x to manage your own users."
Supporting line: "Browser automation. Same admin consoles. No upgrade required."
```

**Bad concept (do not write):**
- Position coordinates: "center-left, 40% height"
- Emotional descriptions: "the scale makes the failure feel real"
- Style rules: "Background: warm cream..." — the runner adds these automatically
- Missing FORBIDDEN section — always name what to exclude

---

## Injectable Style Rules

This section is extracted by `lib/campaign-runner.js` and assembled around every concept prompt automatically. Do not duplicate these rules in concept files — the runner injects them on every run.

<!-- STYLE ANCHOR START -->
A modern Google-style editorial illustration for LinkedIn (landscape 16:9).
Google Workspace / Slack blog illustration aesthetic.
<!-- STYLE ANCHOR END -->

<!-- STYLE RULES START -->
Background: warm cream (#f7f5f2), filling the entire canvas edge-to-edge. Very subtle organic curved lines in a slightly darker shade — barely visible texture.

Style: Flat illustration with warm brown (#2d201d) outlines on illustration objects only — NEVER on text elements. Flat fills — no gradients, no drop shadows, no 3D effects. Objects feel grounded and present. White (#ffffff) for any card or panel fills.

Typography: Clean geometric sans-serif. Warm brown (#2d201d) for all text. Bold sentence case headlines only. No ALL CAPS. Text has no outlines, no strokes, no shadows.

Colors: warm brown (#2d201d) text plus accents — blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). Accents on objects and data only.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, drop shadows, 3D effects, rounded corner frames, circuit patterns, puzzle pieces, lightbulbs, shields, icebergs, text strokes, text outlines.

The top-right corner of the canvas must be clear cream background with no elements — just the same warm cream (#f7f5f2) background continuing naturally. Do not place any text, icons, shapes, or visual elements in the rightmost 20% of the top 12% of the image.

Headline font sizing: 6 words or fewer → large bold. 7–10 words → medium bold. Over 10 words → small bold, wrap to two lines. Headline must never reach the top-right quadrant.
<!-- STYLE RULES END -->

---

## Object Rendering

When objects appear as visual metaphors:
- **Flat illustration style** — not cartoonish, not photorealistic
- **Warm brown (#2d201d) outlines** — give objects structure and weight
- **Flat fills** inside shapes — solid colors from the accent palette
- Objects should feel grounded and present, not like floating clipart
- Reference quality: Google Workspace / Slack blog illustration aesthetic

---

## Data Visualization Rendering

When the visual IS a chart or number:
- **Stat heroes:** The number takes 35-45% of canvas height. Everything else recedes.
- **Bars:** Bold, solid fills, not thin corporate chart lines. Height difference must be dramatic.
- **Dividing lines:** Thin, clean, deliberate. Not decorative.
- **Tables:** Clean columns, no ornate borders. The numbers in accent color dominate.

---

## Product UI Mockup Rendering

When showing real third-party app UIs:

| App | Visual description |
|-----|-------------------|
| Slack | Purple sidebar (#4A154B), channel names with #, message bubbles |
| Okta | Blue (#007DC1) header, user table rows |
| Google Workspace | White, Google color accents (blue/red/yellow/green) |
| Figma | Dark sidebar (#2c2c2c), white canvas |
| Jira | Blue header (#0052CC), ticket cards |
| ChatGPT | Dark (#343541) or light interface, message thread |
| Navan | Orange (#FF6B35) accents, travel booking UI |
| Kandji | Clean white interface, device management table |
| Adobe Creative Cloud | Red (#FF0000 slightly muted) "A" wordmark, clean admin console |

**Never use random colored squares.** Describe the actual UI structure.

---

## Composition Rules

- **30-50% of canvas empty** — breathing room is active design, not wasted space
- **Minimum 8% margin** from all edges — nothing touches the frame
- **ONE dominant element** — 3x larger/higher contrast than supporting elements
- **Maximum 3 visual elements** — if describing 4+, cut one
- **Asymmetric balance** preferred — heavy element + generous empty counterbalance

---

## Hook Evaluation (Before Writing Any Prompt)

1. Which mechanism? Contradiction, specificity, timeframe, POV, insider secret, self-awareness
2. What physical object or scene carries this idea?
3. Does the visual create tension or curiosity before text is read?
4. Would someone stop scrolling at thumbnail size?
5. Is there a single dominant focal point?

**If you can't answer these, the concept isn't ready. Don't write the prompt.**

---

## Must Avoid

1. People, characters, robots, faces, hands — never
2. ALL CAPS text — sentence case only
3. More than 3 text elements in one image
4. Sage, lavender, clay, coral as backgrounds — accents only
5. Pure black (#000000) — warm brown (#2d201d) always
6. Gradients, drop shadows, 3D effects
7. Rounded corner frames — content fills edge to edge
8. Circuit patterns, puzzle pieces, lightbulbs, shields, icebergs
9. Inter font — Geist only

---

## Lane Visual Tones

| Lane | Persona | Visual approach |
|------|---------|----------------|
| Jay (CEO) | Thought leader | Abstract data viz, conceptual metaphors. No product screenshots, no Stitchflow branding. |
| Jayanth (Co-founder) | Bold, punchy | High-contrast comparisons, dramatic size contrasts, before/after. |
| Shankar (CTO) | Technical authority | Architecture flows, data structures, technical diagrams. Clean, not cluttered. |
| Valli (Marketing) | Field intelligence | Quote cards, conversational scenes, warm. Objects and text — approachable. |
| Company | Product-forward | Product UI mockups, before/after with evidence, Stitchflow outcomes visible. |

---

## Reference Outputs

Good examples of this style:
- `generated/jay-v6/` — visual object metaphors, best direction
- `generated/post45-company/` — Slack UI mockup that worked well

What NOT to replicate:
- `generated/week1/` — spec-written prompts, failed execution (February 2026)
