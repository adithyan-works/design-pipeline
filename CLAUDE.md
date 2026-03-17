# Design Pipeline

Hybrid image generation pipeline: code templates (layout/text/colors) + AI illustrations (model-agnostic) + Sharp compositing.

## Project Structure

```
config/brand.json     — Brand colors, fonts, logo
styles/               — Locked-in style definitions (editorial, colorful-smooth, etc.)
templates/            — Satori template functions (stat-card, quote-card, hero, etc.)
ai/                   — AI model adapters (Gemini, Flux)
renderers/            — Playwright screenshot renderer
mockups/              — HTML mockup files for UI screenshots
content/              — Markdown content files with YAML frontmatter
assets/logos/         — 147 app logo PNGs
references/           — User feedback learnings, color palette
fonts/                — Inter TTF files
generated/            — Output images (organized by content type)
sessions/             — Active session state (JSON)
prompts/              — Generated prompts (markdown)
batches/              — Batch definition files (JSON)
tests/                — Test files (phase 6, 7, 8, pipeline, templates)
scripts/              — One-off generation scripts
```

## AI Generation

### Model-Agnostic Layer
Default model: `gemini-3-pro-image-preview` via `@google/genai` SDK.
Every generated image MUST log which model was used.

### Generation Flow
1. Auto-generate 1 best prompt per content item (no prompt selection step)
2. Generate 3 full-quality variations (same prompt, different outputs)
3. Present all 3 to user for visual pick
4. Log the pick (prompt, variation index, feedback) to `references/user-feedback-learnings.md`

### Style Definitions
Read `styles/` before generating. Each style file specifies:
- Working prompt template
- Recommended model (auto-select, user can override)
- Technical specs, critical rules, must-avoid list

Current styles:
- `stitchflow-editorial.md` — Gemini, warm brown lines, flat fills, Google Workspace aesthetic
- `colorful-smooth.md` — ChatGPT/DALL-E ONLY, flat vector Valeria Nauman style

## Anti-Patterns (CRITICAL — Read Before Every Generation)

### The Pendulum Problem
When user says "too dark", don't make it blindingly bright. Make the MINIMUM change needed.
When user says "too cluttered", don't strip everything. Remove the clutter, keep the substance.

### The Cliché Reflex
If a metaphor is the FIRST thing that comes to mind, it's probably tired:
- NO: puzzle pieces, handshakes, lightbulbs, icebergs, ghosts, shields-with-checkmarks
- YES: unexpected visual framings specific to the content

### The Overcorrection Loop
User feedback → minimum change needed → present. NOT: complete redesign every time.

### Context Draining Prevention
Save EVERYTHING to files immediately:
- Session state → `sessions/active_session.json`
- Prompts → `prompts/` (markdown, separate from session JSON)
- Progress → `generated/{batch}/progress.json`
Nothing lives only in conversation memory.

## Pre-Flight Checklist (Before Every Image)

**STEP 1: Hook Evaluation** (Read `references/hook-strategies.md`)
- [ ] Hook mechanism identified? (contradiction, specificity, timeframe, POV, secret, anti-hook)
- [ ] Unresolved tension present? Brain can't scroll past it?
- [ ] Hyper-specific details? Viewer thinks "how did they know?"
- [ ] Scenario framing? Defenses down, not advice mode?
- [ ] Would YOU stop scrolling at thumbnail size?
- [ ] Could quote be misinterpreted out of context? (NSFW, innuendo, ambiguous phrasing)

**STEP 2: Execution Quality** (Read `references/user-feedback-learnings.md`)
- [ ] Context explicit? App names, numbers, labels visible
- [ ] Simple enough? Understandable at a glance
- [ ] Character needed? Skip for data viz, charts, infographics
- [ ] Labels present? Every icon/element labeled
- [ ] No clichés? Not first-instinct metaphor
- [ ] No rounded corners? Content fills edge-to-edge
- [ ] No pure black? Always warm brown #2d201d
- [ ] Color contrast checked? WCAG AA compliance for text on backgrounds
- [ ] Every text element justified? No redundant floating text, clear hierarchy only

## Prompt Rules

- Fill canvas edge-to-edge, no rounded corner frames
- Never use pure black (#000000) — always warm brown (#2d201d)
- Describe real app logos by appearance ("Slack colorful hashtag shape"), never random colored squares
- Add text labels below icons for recognition
- Include at least ONE unexpected/creative concept approach
- Place most creative option as variation 3

## File-First Architecture

After EVERY operation, update files:
- After generating: save image + update session JSON + save prompt markdown
- After user pick: log to feedback learnings
- After error: update session with error state
- Granular saves: one item at a time, not batched

## Bulk Operations

- Save immediately after each item completes (not after entire batch)
- Read session state before acting (resume interrupted batches)
- Update progress.json after each item
- Retry: 5 attempts, exponential backoff, 503/429/500 only
