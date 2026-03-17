# Rules Distilled — Concept Writing Checklist

Run this checklist before writing ANY concept file. If any box fails → concept is not ready.

---

## CONCEPT CHECKLIST

```
□ 3-5 sentences only
□ Format type named: bar chart | stat hero | two-panel | arrows | object metaphor | flow
□ Every object named specifically (not "a shape" — "a horizontal gray arrow")
□ Every color is a hex code from the brand palette
□ Every number is exact — taken directly from source content, never invented
□ Every text label written out exactly as it should appear in the image
□ No position coordinates ("center-left", "40% height") — describe relative size instead
□ No emotional descriptions ("confronts you", "makes the failure feel real")
□ No style rules (Background:, Style:, Typography:, Do not include:) — runner injects these
```

**If any box is unchecked → concept is not ready. Do not generate.**

---

## WHAT TO WRITE (objects, colors, labels, sizes)

```
Format: [type]
[Object]: [what it is], [hex color], labeled "[text]", [how big relative to canvas]
[Object]: [what it is], [hex color], labeled "[text]"
Headline: "[exact sentence case text]"
Supporting line (optional): "[exact text]"
```

Example:
```
Format: arrows
Two horizontal arrows. Left: long, gray (#a89f9a), labeled "Months" below, spans ~70% of canvas width. Right: short, orange (#f07e10), labeled "Days" below, spans ~15% of canvas width.
Headline: "The buy vs build equation just flipped."
Supporting line: "Building something 100% yours now takes days, not months."
```

---

## WHAT NOT TO WRITE

These are the runner's job — do NOT include them in concept files:

| Wrong | Reason |
|-------|--------|
| "center-left, 40% height" | Runner doesn't need coordinates. Describe relative size. |
| "the scale confronts you" | Emotional framing. Not visual description. |
| "Background: warm cream..." | Runner injects style rules from `stitchflow-social.md`. |
| "Do not include: people..." | Same — auto-injected. |
| "A premium editorial image..." | Style anchor — auto-injected. |

---

## SEMANTIC SYMBOL RULES

- **$ with DOWNWARD arrow = POSITIVE** (decreasing cost). WRONG for "you're overpaying." Use $ with crack, leak, or warning symbol for "cost draining / overpaying."
- **Operator direction:** the OPEN MOUTH of ">" faces the winner/larger side. State EXPLICITLY: "the '>' open mouth faces right toward [winner]." Never leave this ambiguous.
- **Maximum 3 accent colors per image.**

---

## CONCEPT QUALITY FRAMEWORK

**WHAT MAKES A GOOD CONCEPT:**
- **Concrete:** A specific visual scene, not an abstract idea
- **Visual:** Can be clearly pictured — real objects, real data, real UI
- **Focused:** One clear message, not everything from the post
- **Specific:** Every element named. Anything unnamed = fabricated by AI.

**WHAT MAKES A BAD CONCEPT:**
- **Vague:** "Shows the chaos of IT management"
- **Abstract:** "Represents complexity"
- **Too busy:** Tries to show every point from the post
- **Underspecified:** Missing element enumeration → AI fills with clichés (cables, gears, clouds)

BAD: "An illustration showing SaaS visibility gaps and challenges."
GOOD: Use the ELEMENTS section to name every element explicitly.

---

## DATA ACCURACY

- **DO:** Use only exact numbers from the content. "$55,000" → use "$55,000".
- **DO:** If there is no specific data — show the CONCEPT, not a made-up chart.
- **NEVER:** Invent chart values, bar heights, or percentages not in the source content.
- **NEVER:** Show a precise bar chart when the content only gives a range ("2x-8x").

---

## FORBIDDEN METAPHORS

These are the first things an AI defaults to. All rejected instantly:

- Iceberg, puzzle pieces, lightbulbs, shields with checkmarks
- Ghosts, handshakes, gears/cogs
- Arrows pointing to a brain (AI thinking)
- Person at a crossroads (decisions)

Find the UNEXPECTED physical object that carries the idea.

---

## FORBIDDEN OBJECTS (AI renders these badly)

Do NOT use these — AI generation produces artifacts, leaks, or bad perspective:

| Object | Problem | Use instead |
|--------|---------|-------------|
| Calendar pages / paper pages | Text leaks, smudgy AI errors | Horizontal arrows or bars with size contrast |
| 3D perspective objects (doors with depth, angled boxes) | Perspective distortion, bad geometry | Flat front-facing rectangles or silhouettes |
| Textured documents / receipts with fine lines | Rendering artifacts | Clean flat cards with minimal line items |
| Stat hero (giant number + floating text blocks) | Consistently produces cluttered/irrelevant graphics | Proportion grid (95 gray dots + 5 orange in 10×10) |
| Broken cables / tangled wires | Overused, cliché, visually chaotic | Direct comparison bars or flow arrows |
| Spanners, wrenches, gears, hard hats (for "Build") | "Build" cliché — wrong associations | Dark rectangle (#1e1614) with two thin horizontal muted-gray lines = code terminal |

**Rule for H1 repetition:** Headline text MUST NOT appear inside the visual as overlay text. The AI will try to regenerate the headline inside the image. Use a stat, supporting line, or ELEMENTS label as the visual anchor. Headline lives in the post caption — not in the image.

**Rule for "Build" representation:** Spanners, wrenches, gears, construction icons = forbidden. Correct representation: a small dark rectangle (#1e1614) with two thin horizontal lines in muted gray (#a89f9a) inside — this reads as a code terminal.

**Rule for 3D:** If an object exists in 3D space in your mind, describe it as flat. "Three doors" → "three flat rectangular panels, front-facing, no perspective."

**Rule for stat hero:** A giant number alone works. A giant number surrounded by 3+ text blocks = cluttered. One number + one short line max. Alternative: proportion grid — e.g., 95 gray circles + 5 orange circles in a 10×10 arrangement. Tangible and countable, not abstract.

**Rule for concept completeness:** Name EVERY element that should appear. Anything not named will be fabricated by AI (stereotyped IT imagery — cloud icons, helpdesk desks, generic gear shapes). If bars are the visual, the concept must say "only these two bars, nothing else."

---

## VISUAL BUDGET

- One dominant element — 3x larger or higher contrast than everything else
- 30-50% of canvas empty — breathing room is active design
- Maximum 3 visual elements total — if you have 4, cut one
- Minimum 8% margin from all edges — nothing touches the frame

---

## APP LOGOS AND ICONS

- **DO:** Describe real logo appearance: "Slack's colorful hashtag", "GitHub's octocat", "Okta's blue circle"
- **NEVER:** Random colored squares as app icons
- **NEVER:** Generic folder/computer icons to represent named apps
