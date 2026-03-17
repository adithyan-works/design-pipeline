# Style: Anthropic Editorial — Visual Storytelling

**Locked in:** February 2026
**Evolved through:** v4 (UI cards) → v5 (storytelling concepts) → v6 (visual object metaphors)
**Reference brands:** Anthropic/Claude, ElevenLabs, Granola, Whimsical, Wispr Flow

---

## Quick Reference

**One-line description:**
Premium editorial marketing images — unified backgrounds, visual object metaphors, bold data viz, editorial typography. Stories told through OBJECTS, not text layouts.

**Use for:**
LinkedIn thought leadership posts — CEO-level content about AI, IT operations, SaaS management.

**Mood words:**
Premium, editorial, confident, warm, spacious, modern, bold

---

## The Design Language

### Core Philosophy

**Tell stories through VISUAL OBJECTS, not organized text.**

Someone scrolling LinkedIn should understand the message from the SHAPES and OBJECTS before reading any text. The image is a hook — it creates cognitive dissonance or curiosity.

- NOT: text comparisons inside cards (v5 failure)
- NOT: bullet points in a floating card (v4 failure)
- NOT: information design or explainer layouts
- YES: physical objects as metaphors (binoculars, Swiss Army knife, arrows)
- YES: data viz that tells a visual story (scale contrast, multiplier bars)
- YES: real product UI mockups that look like actual apps

### The Visual Toolkit — Match Concept to Format

**Different messages need different visual formats. Never use one format for everything.**

| Format | When to Use | Example |
|--------|-------------|---------|
| **Visual object metaphors** | Abstract concepts that need a physical anchor | Binoculars (context = clarity), Swiss Army knife (role upgrade) |
| **Data visualization** | Numbers, comparisons, scale stories | Arrow bars with multipliers, scale contrast charts |
| **Product UI mockups** | Showing real tools, integrations, app interfaces | Slack/Jira/Figma-style UI floating on background |
| **Software UI metaphors** | Tech audience, universally recognized patterns | "Update available" dialog, terminal output, notification |
| **Flow/process diagrams** | Connections, workflows, transformations | Node flows, pipeline graphics, architecture diagrams |

### The Formula

```
[Unified background color — edge to edge]
  └── [Visual OBJECT(S) — the metaphor/story]
       └── Objects tell the story VISUALLY, not through text
       └── Details inside objects must be large enough to see
  └── [Headline — bold, sentence case, short]
  └── [Subtext — regular weight, one line max]
```

---

## Hook Mechanisms (Evaluate FIRST, Before Visual Design)

**Reference:** `references/hook-strategies.md` for full neuroscience breakdown

**Core principle:** Every image must answer "Why would someone stop scrolling?"

### Hook Evaluation Checklist

Before designing visuals, identify which hook mechanism(s) apply:

**1. Contradiction & Contrast** (Unresolved tension)
- Success marker + failure outcome (✓ Ticket closed → 3 months later, still has access)
- Big/small scale contrast (massive capability vs tiny improvement)
- Polished UI + chaos underneath (clean dashboard showing messy reality)
- **Visual test:** Is there unresolved tension visible at thumbnail size?

**2. Specificity Effect** ("How did they know?")
- Named apps with recognizable brand colors/logos (Figma purple/orange, Slack hashtag, ChatGPT teal)
- Real UI details (timestamps, error states, "Last updated: Mar 2023")
- Precise scenarios viewers recognize ("30 tabs open, screenshot for proof")
- **Visual test:** Are details specific enough to trigger "wait, is this me?"

**3. Timeframe Tension** (Scale/speed contrast)
- Dramatic time differences ("2 days" vs "2 minutes", "3 months later")
- Multiplier graphics (8x faster, 6x more apps)
- Scale contrast through size (massive "2 min" vs tiny "2 days")
- **Visual test:** Is the time/scale difference HUGE visually?

**4. POV Disguise** (Defenses down)
- Frame as scenario, not advice ("Your offboarding process:" not "Our solution")
- Show what they experience, not what you sell
- Let them relate THEN realize it's their problem
- **Visual test:** Headline framed as scenario or relatable reality?

**5. Weaponized Self-Awareness** (Precision oversharing)
- Show messy truth people hide (old timestamps, question marks, blank cells)
- Behind-the-scenes chaos instead of polished marketing
- Specific embarrassing details everyone experiences but doesn't admit
- **Visual test:** Are we oversharing the hidden reality?

**6. Insider Secret** (Forbidden knowledge)
- "This is what actually happens after IT closes the ticket"
- Behind-the-scenes views, hidden dashboards
- Data/views not everyone has access to
- **Visual test:** Does this reveal something "forbidden"?

**7. Anti-Hook** (Pattern interrupt)
- Deliberately break polished SaaS aesthetic to show reality
- Intentional "mess" for narrative impact (not accidental bad execution)
- Honest un-aspirational truth vs perfect solutions
- **Visual test:** Are we intentionally breaking expectations?

### Hook → Visual Format Mapping

| Hook Type | Best Visual Format | Example |
|-----------|-------------------|---------|
| Contradiction | Object metaphors, flow diagrams | Checkmark over chaos, broken workflow |
| Specificity | Product UI mockups, real apps | Slack message, browser tabs with logos |
| Timeframe | Data viz, scale graphics | "2 days" vs "2 min", multiplier bars |
| POV disguise | Any format (headline framing key) | "Your process:" not "Our solution" |
| Self-awareness | Product UI showing messy reality | Old spreadsheet, question marks in cells |
| Insider secret | Behind-the-scenes views | Hidden dashboard, after ticket closed |
| Anti-hook | Deliberately break format rules | Intentional mess for impact |

### Mandatory Pre-Generation Questions

**Before writing ANY prompt, answer:**
1. ✅ Which hook mechanism applies to this content?
2. ✅ How does it create unresolved tension or curiosity?
3. ✅ What hyper-specific details make it recognizable?
4. ✅ Does it pass the scroll test at thumbnail size?

**If you can't answer these, the concept isn't ready.**

---

## Technical Specifications

### Background Colors (pick ONE per image)

Three tiers per post: light, dark, accent.

| Name | Hex | When to use |
|------|-----|-------------|
| **Warm cream** | #f7f5f2 | Default light — editorial, clean |
| **Deep warm brown** | #1e1614 | Dark variant — premium, dramatic. Text becomes cream (#f7f5f2) |
| **Sage green** | #d4ddd4 | Growth, capability, upgrade topics |
| **Soft lavender** | #d5cee0 | Strategy, intelligence, knowledge topics |
| **Warm clay** | #dcc8b8 | Energy, capability, warmth topics |
| **Warm rose** | #d4a5a5 | Urgency, attention, CTA topics |

Each background has **very subtle organic curved lines** (same hue, slightly different shade) — barely visible texture, like Anthropic's marketing materials.

**Dark background rules:**
- On #1e1614: ALL text becomes warm cream (#f7f5f2), never white
- Cards remain white (#ffffff) — they pop against the dark bg
- Subtle texture lines in slightly lighter shade (~#2a2220)

### Typography

| Element | Font | Weight | Casing | Notes |
|---------|------|--------|--------|-------|
| H1 headline | Geist | Bold (700) | Sentence case ONLY | Must be legible at thumbnail size |
| H2 subtext | Geist | Regular (400) | Sentence case | One line max |
| Labels on objects | Geist | Medium (500) | Sentence case | Large enough to read at 50% zoom |
| Numbers/stats | Geist | Bold (700) | N/A | Extra large — these MUST pop |

**Critical typography rules:**
- NEVER use ALL CAPS for any text
- Bold H1 + Regular H2 — clear weight hierarchy
- Never invert text colors between headline levels
- Light bg: warm brown (#2d201d) text. Dark bg: warm cream (#f7f5f2) text
- NEVER pure black (#000000)
- Labels on visual objects must be LARGE and HIGH CONTRAST — if it's not legible at thumbnail, make it bigger

### Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| Text (light bg) | #2d201d | All text on light backgrounds — NEVER pure black |
| Text (dark bg) | #f7f5f2 | All text on dark backgrounds — warm cream |
| Background light | #f7f5f2 | Default warm beige canvas |
| Background dark | #1e1614 | Deep warm brown canvas |
| Blue | #72a5cf | Data, information, IdP, trust |
| Green | #618d57 | Success, growth, automation |
| Coral | #eb6548 | Alerts, problems, before states |
| Purple | #9d88cc | Highlight, premium, strategy |
| Orange | #f07e10 | Key callouts, attention, top metrics |
| CTA accent | #a5315a | Call-to-action elements |
| Muted | #a89f9a | Inactive, secondary, "before" elements |

---

## Visual Object Metaphor Guidelines

When using objects as visual metaphors:

### Object Rendering
- Premium flat illustration style — not cartoonish, not photorealistic
- Think product photography quality rendered as clean flat illustration
- Warm brown (#2d201d) body/structure with brand color accents
- Objects float on the background with subtle elevation

### Detail Visibility
- Any content INSIDE an object (e.g., app UIs inside binoculars) must be LARGE enough to see clearly
- If detail won't be visible at LinkedIn thumbnail size, either make it bigger or simplify it
- Labels on/near objects: bold, high contrast, large font

### Size Contrast
- When showing before/after or small/big comparisons, make the SIZE DIFFERENCE dramatic
- The "bad" element should be visibly tiny and pathetic
- The "good" element should dominate the composition
- Scale contrast IS the visual story

---

## Product UI Mockup Guidelines

When showing real third-party apps:

| App | Visual description |
|-----|-------------------|
| Slack | Purple sidebar (#4A154B), channel names with #, message bubbles, green online dots |
| Jira | Blue header (#0052CC), columns "To do / In progress / Done", ticket cards |
| Google Workspace | Clean white, Google color accents (blue/red/yellow/green), material design |
| Notion | White page, sidebar page tree, serif headings, database tables |
| HubSpot | Orange (#FF7A59) accents, dashboard, metric cards |
| Figma | Dark sidebar (#2c2c2c), white canvas, purple selection handles |
| Salesforce | Blue header (#00A1E0), white record layouts, Lightning cards |

**NEVER use random colored squares for app icons.** Describe the actual UI structure and brand colors.

---

## Data Visualization Guidelines

When the message is about numbers/scale/comparison:

- **Bold arrow shapes or thick bars** — not thin corporate chart lines
- Solid brand colors, no gradients
- Multiplier numbers (8x, 6x) must be HUGE and immediately readable
- Labels in Geist Medium, warm brown
- The chart should look like a premium SaaS analytics dashboard
- Consider scale contrast: tiny "10% improvement" gauge dwarfed by massive capability bars

---

## Composition Rules

### Layout

| Rule | Detail |
|------|--------|
| Background | ONE unified color, edge-to-edge, fills entire canvas |
| Content density | Objects + headline + subtext. No clutter. |
| Element count | 1-2 main visual objects max per image |
| Text amount | Headline + one line of subtext. That's it. |
| Alignment | Center-weighted or golden ratio positioning |
| Image border | NONE — content fills edge-to-edge, no rounded corner frame |
| Aspect ratio | 16:9 landscape for LinkedIn |

### Thumbnail Test

Before finalizing any prompt, ask:
1. At thumbnail size, can you see what the OBJECT is?
2. At thumbnail size, can you read the headline?
3. At thumbnail size, do the colors create visual interest?
4. Would YOU stop scrolling?

---

## Must Avoid

1. **Text-heavy layouts** — if it's mostly text in cards, it's wrong
2. **ALL CAPS text** — sentence case only, always
3. **Split-screen light/dark backgrounds** — one unified color
4. **Circuit line patterns** — on backgrounds or surfaces
5. **Crossed-out / strikethrough elements** — find better visual alternatives
6. **Footer separator lines** — no horizontal rules with tagline text
7. **Two different UI styles in one image** — maintain visual consistency
8. **Pure black (#000000)** — warm brown (#2d201d) or cream (#f7f5f2)
9. **Drop shadows** — only very subtle card elevation
10. **Gradients** — flat fills only
11. **3D effects** — flat, 2D, editorial
12. **Random colored squares for app icons** — describe real UI
13. **Characters / people / robots / faces / hands** — never
14. **Cliché metaphors** — no puzzles, icebergs, lightbulbs, shields, ghosts
15. **Cartoonish rendering** — premium flat illustration quality
16. **Small illegible labels** — if it's not readable at thumbnail, it's too small

---

## Prompt Structure

<!-- CANONICAL TEMPLATE START -->
```
A premium editorial marketing image for LinkedIn (landscape 16:9).

[VISUAL OBJECT DESCRIPTION — what physical/visual metaphor tells the story]
- Describe the object(s) in detail
- Describe what's visible inside/on the object
- Describe size contrasts if comparing
- Describe labels and their placement

On a warm cream (#f7f5f2) background. Very subtle organic curved lines in a slightly darker shade add minimal texture — barely visible.

Headline: "[TEXT]" in bold sentence case, warm brown (#2d201d).
Below: "[SUBTEXT]" in smaller regular weight.

Style: Premium SaaS editorial marketing image inspired by Anthropic and Claude marketing materials. Warm cream background fills the entire canvas edge-to-edge. Content floats as clean elements — spacious, intentional, premium. Flat illustration with warm brown (#2d201d) outlines on illustration objects only — NEVER on text elements.

Typography: Geist. Warm brown (#2d201d) for all text. Headlines bold, sentence case only. Labels large and high contrast. Text has no outlines, no strokes, no shadows.

Colors: warm brown (#2d201d) text, blue (#72a5cf), green (#618d57), coral (#eb6548), purple (#9d88cc), orange (#f07e10). White (#ffffff) for card fills.

Do not include: people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects, circuit line patterns, crossed-out elements, footer separator lines, cartoon elements, puzzle pieces, lightbulbs, shields, icebergs, text strokes, text outlines.
```
<!-- CANONICAL TEMPLATE END -->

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

| # | Version | Changes | Key Learning |
|---|---------|---------|--------------|
| 1 | v1-v3 | Abstract generations, no style | Random results, no consistency |
| 2 | v4 | Anthropic editorial style — UI cards, floating elements | Clean cards but no storytelling. Just text-in-cards. |
| 3 | v5 | Added storytelling concepts (chat bubbles, update dialog, bars) | Good concepts (IT Role Update) but too text-heavy. Still info layouts. |
| 4 | v6 | Visual object metaphors (binoculars, Swiss Army knife, arrows) | **Best direction.** Objects tell stories. Typography/detail visibility needs work. |

---

## Reference Outputs

- `generated/jay-v4/` — Product UI cards on editorial backgrounds (clean but no story)
- `generated/jay-v5/` — Storytelling concepts, text-heavy execution (concept reference only)
- `generated/jay-v6/` — Visual object metaphors (current direction, best so far)

---

## Notes

- The dark background (#1e1614) works well — premium feel, content pops
- Post 3 (data viz with scale contrast) has been the strongest in every round — data viz is a reliable format
- Swiss Army knife metaphor landed cleanly — physical objects work better than abstract metaphors
- Binoculars concept is strong but needs larger detail inside the lenses
- Match concept to format: not every post should be the same type of visual
- Every image is a hook — creates curiosity, not just information
