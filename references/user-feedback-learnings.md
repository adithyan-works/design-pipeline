# User Feedback & Learnings Reference

**NOTE:** This file is human reference only. The PromptEngine reads `rules-distilled.md` instead.

---

## TEXT BUDGET (enforce in every prompt)

- Headline: 1-2 lines max (~10-15% of canvas height)
- Subtext: 1 line max (~5% of canvas height)
- Labels: 1-2 words per element, placed directly on/beside element
- Total text: never >25% of canvas
- If you are specifying more than 3 text elements in a prompt → cut one

---

## User Selection Patterns (30 Posts Analyzed)

### What You Consistently Pick

| Pattern | Description | Frequency |
|---------|-------------|-----------|
| **Data Visualization** | Bar charts, stacked bars, pie charts | 8/30 (27%) |
| **Scale Contrast** | Tiny human vs massive mountain/number | 5/30 (17%) |
| **Physical Metaphors** | Bridges, icebergs, ladders, keys, meters | 10/30 (33%) |
| **Split-Screen Contrast** | Before/after, problem/solution | 6/30 (20%) |
| **Self-Referential/Clever** | Figma canvas showing Figma's cost | 3/30 (10%) |

### Custom Concepts: 33% Rate

You create custom concepts for ~1 in 3 posts. This means:
- Standard options often don't match your vision
- Offer more creative/non-obvious options upfront
- Include at least ONE unexpected approach per post

### Option 3 Preference

You pick Option 3 most often when it's the most unique/clever option. Place the most creative concept as Option 3.

---

## Direct Feedback Quotes

### Image 4 (Labor Outliers)
> "Human figure with wires looks so messy and absurd - remove the human figure and put the chart in the middle"

**Learning:** Don't force humans into data viz. If chart works alone, skip the character.

---

### Image 13 (QuickBooks)
> "No mention of QuickBooks in this image. Makes it hard to comprehend"

**Learning:** Context must be EXPLICIT. App names, labels, text must appear.

---

### Image 17 (295 Gaps)
> "No mention of the context - Where does your organisation fall?"

**Learning:** Hook the viewer. Ask a question. Make it personal.

---

### Image 21 (Less than $5K)
> "Hard to understand. Recreate - make it easy to understand"

**Learning:** SIMPLICITY over cleverness. If it needs explanation, it's wrong.

---

### On Carousels
> "Too many blunders... duplicate human beings... new door out of blue... Why is there a check post gate instead of door"

**Learning:** Consistency is non-negotiable. Every element must match across slides.

---

### On Work Quality
> "Don't do mediocre work again"

**Learning:** Verify BEFORE presenting. Check every detail.

---

### On Images as Hooks
> "Remember that all the images you generate for social - linkedin for now - will act as an hook"

**Learning:** Every image must STOP THE SCROLL. Context + curiosity.

---

## DO vs DON'T

### DO

| Action | Why |
|--------|-----|
| Make context EXPLICIT | App names, labels, text visible |
| Hook the viewer | Ask a question, create curiosity |
| Keep it SIMPLE | Understandable at a glance |
| Skip character for data viz | Charts work better alone |
| Add text labels below icons | Ensures recognition |
| Offer one non-obvious option | Match user's creative style |
| Verify before presenting | No second chances |

### DON'T

| Action | Why |
|--------|-----|
| Force humans into every image | Looks messy in infographics |
| Use placeholder circles | AI places them unpredictably |
| Leave elements unlabeled | Viewer won't understand |
| Make it complex | If it needs explanation, it's wrong |
| Guess logo positions | Measure if overlaying |
| Write "Tag 1", "Tag 2" | Use actual names |
| Use pure black | Always warm brown (#2d201d) |

---

## Quick Pre-Flight Checklist

Before generating ANY image, verify:

- [ ] **Context explicit?** - App names, numbers, labels visible
- [ ] **Hook value?** - Would YOU stop scrolling?
- [ ] **Simple enough?** - Understandable at a glance
- [ ] **Character needed?** - Skip for data viz, pie charts, infographics
- [ ] **Labels present?** - Every icon/element labeled

---

## Option Generation Rules

1. **Make options DIFFERENT** - Not 3 variants of same idea
2. **Include one non-obvious option** - Match user's creative style
3. **Describe concrete scenes** - Not abstract concepts
4. **Vary complexity** - One simpler, one detailed, one clever
5. **Place clever option as Option 3** - User picks this most often

---

## Teammate Learnings (Proven Approaches)

### Approach 1: AI Draws Everything (PREFERRED)

Let AI draw logo approximations instead of overlaying real logos.

**Why it works:**
- Logos position correctly when AI draws them
- No overlay misalignment issues
- Faster workflow

**How to describe logos:**
- GitHub: "octocat silhouette" or "cat silhouette in dark gray"
- HubSpot: "orange sprocket/gear shape"
- Figma: "overlapping colorful shapes (purple, green, orange)"
- Always add text label below: "Label 'GitHub' below the icon"

### Approach 2: Logo Overlay (USE SPARINGLY)

Only for single, prominent logos where exact brand mark matters.

**Problems:**
- AI places elements unpredictably
- Coordinates rarely align with actual positions
- Requires measuring actual generated image

---

## Structured Prompt Format (Proven)

```
TITLE: "Title text" at top center
SUBTITLE: "Subtitle text"

ELEMENT 1:
- Icon description (simple: "octocat silhouette")
- Label "AppName" below the icon
- Data/text content
- Badge or callout

ELEMENT 2:
- Same structure...

CHARACTER (if needed): Position, clothing colors, expression
STYLE: Warm beige background (#f7f5f2), clean minimal
```

---

## Character Guidelines

### When to INCLUDE character:
- Narrative scenes (person discovering, reacting)
- Before/after comparisons with human element
- When character reaction IS the story

### When to SKIP character:
- Infographic-style images
- Pie charts, bar charts, data viz
- Images focused on app logos/cards
- Clean data visualizations
- Stat hero images

### Character Spec (when included):
- Blue shirt (#72a5cf)
- Gray pants (#7b7481)
- Expression matches mood
- Arms crossed = skeptical
- Pointing = calling attention

---

## Visual Types That Work

Based on selection patterns, prioritize:

1. **Bar charts with clear labels** - Simple, effective
2. **Single stat hero** - Big number, minimal context
3. **Split-screen contrast** - Before/after, problem/solution
4. **Scale metaphor** - Tiny person vs massive object
5. **Physical metaphor** - Iceberg, bridge, ladder, key, meter

---

## CRITICAL: The Salary Slip Disaster (Feb 3, 2026)

### What Happened

Post 10 "Salary Slip" concept went through 5 failed iterations:

| Version | What I Did | Feedback |
|---------|------------|----------|
| V1 (Original) | Salary slip with stamping effects | "Stamping makes text unreadable" |
| V2 | Stripped to minimal text-only | "So bad. Looks like washed out print that ran out of ink" |
| V3 | Added scene elements (desk, pencil, broken wires) | "Looks like examination hall. WTF is this?" |
| V4 | Just the pay stub document | "Too simple, not click-worthy, not a hook" |
| V5 | Ghost/phantom employee at desk | "So bad again. Think properly" |
| V6 (Proposed) | Iceberg metaphor | "Iceberg???? Again??? Can't you think out of the box?" |

### The Pattern of Failure

**Pendulum swinging between extremes:**
1. "Cluttered" feedback → I strip everything → "Too simple"
2. "Too simple" feedback → I add metaphors → Wrong/cliché metaphors
3. Repeat endlessly without hitting the sweet spot

**Defaulting to clichés when asked to be creative:**
- Ghost employee (overused)
- Iceberg (tired metaphor)
- Phantom/transparency effects (lazy visual shorthand)

**Not understanding what "hook" actually means:**
- A hook isn't just "visually interesting"
- A hook makes you STOP and THINK
- A hook creates cognitive dissonance or curiosity
- A hook makes you ask "wait, does this apply to me?"

### Root Cause: Overcorrection Loop

When I get feedback, I overcorrect:
- "Cluttered" → I remove EVERYTHING, not just the clutter
- "Too simple" → I add METAPHORS, not visual richness
- "Not creative" → I reach for CLICHÉS, not actual creativity

The user wants: **Visual richness + Clear concept + Genuine creativity**

Not: Stripped minimal OR Random metaphors OR Cliché visuals

---

## CRITICAL: The Teammate Repo Influence Problem

### User's Observation

> "After you read my teammate's git repo - your skill and images are more inclined towards her approach. It's like either my approach or hers. You don't seem to get creative at times."

### What Happened

After reading the teammate's repo, I may have over-indexed on:
- **Clean, structured templates** → At expense of creative concepts
- **Proven safe approaches** → At expense of taking risks
- **Systematic methodology** → At expense of intuitive creativity

### The Two Approaches

| Teammate's Approach | User's Approach |
|---------------------|-----------------|
| Clean, structured templates | Creative, hook-worthy concepts |
| Systematic, repeatable | Intuitive, surprising |
| Safe, proven patterns | Risk-taking, unexpected |
| Process-oriented | Outcome-oriented |
| "What works reliably" | "What stops the scroll" |

### The Problem

I'm treating these as **either/or** when they should be **both/and**:
- Use teammate's technical structure (prompt format, logo handling)
- BUT apply user's creative standards (hook value, unexpectedness)

### How to Fix

**Before generating concepts, ask:**
1. Is this concept GENUINELY creative or am I reaching for a safe pattern?
2. Would this make ME stop scrolling?
3. Is this surprising or predictable?
4. Am I using a cliché because it's easy?

**When user says "be creative":**
- Don't default to metaphor library (iceberg, ghost, puzzle pieces)
- Think about what would be UNEXPECTED for this specific message
- Consider formats/framings that haven't been tried
- Take actual creative risks

---

## CRITICAL: No Fake Rounded Corners (Feb 3, 2026)

### The Problem

AI generates images with a rounded border/frame INSIDE the image, but the actual image remains rectangular. This creates:
- Awkward white/beige corners outside the border
- Requires manual Figma editing to fix
- Looks unprofessional and unfinished

### Examples of the Problem
- `feb11_13_the-holiday-card_20260203_150321.png`
- `feb09_11_two-headlines_v3_20260203_153014.png`
- `feb08_10_salary-slip_v4_20260203_153448.png`
- `feb07_09_side-by-side-receipt_20260203_145848.png`

### The Rule

**NEVER request rounded corner frames/borders in prompts.**

Instead:
- Let content fill edge-to-edge
- Use the full rectangular canvas
- If framing is needed, use subtle internal elements (not border strokes)

### In Prompts, Explicitly State:
- "Fill the entire canvas edge-to-edge"
- "No rounded corner borders or frames"
- "Content extends to all edges of the image"

---

## Updated DO vs DON'T

### DO

| Action | Why |
|--------|-----|
| Find the sweet spot | Visual richness + clarity (not one or the other) |
| Take creative risks | Safe = boring = no hook |
| Ask for direction early | Don't iterate blindly 5+ times |
| Challenge cliché instincts | If it's the first metaphor that comes to mind, it's probably tired |
| Combine approaches | Teammate's structure + User's creativity |
| Fill canvas edge-to-edge | No fake rounded corners |

### DON'T

| Action | Why |
|--------|-----|
| Swing between extremes | Cluttered ↔ Minimal is not the only axis |
| Default to clichés | Iceberg, ghost, puzzle = lazy |
| Iterate blindly | Ask for direction instead of guessing |
| Over-index on one approach | Blend structure with creativity |
| Mistake "different" for "creative" | Ghost employee is different but not creative |
| Use rounded corner frames | Creates ugly white corners, requires Figma fixes |

---

## The Hook Test

Before presenting ANY concept, ask:

1. **Would I stop scrolling?** - Be honest
2. **Is there cognitive dissonance?** - Something unexpected
3. **Does it make me think "wait..."?** - Creates curiosity
4. **Is it genuinely creative?** - Not first-instinct metaphor
5. **Does it apply to ME?** - Personal relevance

If the answer to any is "no" → Keep thinking

---

## When Stuck in Iteration Loop

**STOP iterating blindly. Instead:**

1. Present 3 genuinely DIFFERENT directions (not variations)
2. Ask user: "Which direction feels closer?"
3. Iterate within chosen direction
4. If still failing after 2-3 tries → Ask what's missing

**Never:**
- Generate 5+ versions hoping to get lucky
- Assume I understand what "creative" means to this user
- Reach for the first metaphor that comes to mind

---

## Carousel Learnings: Design DNA Approach (Feb 3, 2026)

### What Failed (Old Approach)

Attempted pixel-perfect consistency across slides:
- Same character in all slides
- Same environment/scene
- Same objects (doors, etc.)

**Result:** Gemini cannot maintain it. V1-V5 of "552 Apps" carousel all had:
- Character variations (different proportions, poses)
- Object design changes (doors looked different)
- Perspective shifts

### What Works (New Approach)

Cohesion through **Design DNA**, not identical elements:

**LOCK these:**
- Background color (#f7f5f2 beige)
- Typography (fonts, sizes, positions)
- Layout structure (title here, illustration there)
- Brand colors (2-3 accent colors)

**VARY these freely:**
- Illustrations (completely different per slide)
- Characters (different person, or no character)
- Metaphors (each slide has its own visual story)
- Icons/objects (whatever serves the content)

### Key Insight

Successful carousels (analyzed 6 Canva templates) use DIFFERENT illustrations per slide but feel cohesive through consistent design DNA. The slides share "visual family resemblance" - not identical twins.

### Mindset Shift

| Old Thinking | New Thinking |
|--------------|--------------|
| "Same character across all slides" | "Same design DNA across all slides" |
| "Pixel-perfect consistency" | "Visual family resemblance" |
| "One continuous scene" | "Related snapshots" |
| "Force Gemini to repeat" | "Let Gemini be creative within constraints" |

---

## CRITICAL: Carousel V6 Execution Failures (Feb 5, 2026)

### 552 Apps Carousel - Specific Issues

**Slide 1 (Hook) - Two Major Problems:**

1. **Random app icons instead of real logos**
   - Generated meaningless colored squares
   - I was ALREADY trained on `app_logos/` folder
   - I have successfully used real logos in single images before
   - **Rule:** When showing "apps", use REAL app logos from the trained folder
   - Describe each: "Slack logo", "GitHub octocat", "Figma overlapping shapes", etc.

2. **Magnifying glass has TWO handles**
   - Weird artifact from Gemini
   - **Rule:** For objects with specific forms, describe clearly: "single wooden handle"
   - Add negative constraint: "only one handle"

**Slide 2 (55% No SCIM) - Confusing Data Viz:**

- Can't tell which segment is bricked (55%) vs plain (45%)
- User couldn't identify what's what at a glance
- **Rule:** Data visualizations must be INSTANTLY readable
- Use stronger visual differentiation:
  - Color contrast (not just texture)
  - Clear labels ON the segments
  - Explicit callout arrows if needed

**Slide 3 (43% Paywalled) - Basic Execution:**

- Toll booth for "paywall" = most obvious metaphor possible
- Execution is basic, not creative
- **Rule:** Even "problem" slides need creative concepts, not first-instinct metaphors

**Slide 4 (CTA) - Generic SaaS Diagram:**

- Shield with connected nodes = every integration diagram ever
- Not hook-worthy, just competent
- **Rule:** CTA slides need the MOST creativity, not the least
- The solution visual should be as creative as the problem visuals

### The Core Problem: Playing It Safe

**V6 was technically correct but creatively boring:**

| Slide | Concept | Issue |
|-------|---------|-------|
| 1 | Magnifying glass over apps | Obvious metaphor for "analysis" |
| 2 | Donut chart | Standard data viz |
| 3 | Toll booth | First-instinct metaphor for "paywall" |
| 4 | Shield with nodes | Generic SaaS diagram |

**All 4 slides used SAFE, PREDICTABLE concepts.**

Design DNA doesn't mean "be boring" - it means cohesion through visual elements while allowing CREATIVE freedom on each slide.

The user expects scroll-stopping creativity on EVERY slide, not just technical competence.

### Carousel Execution Checklist

Before generating carousel slides:

- [ ] **App icons** - Use REAL logos from app_logos folder, not random squares
- [ ] **Objects** - Describe specific details (handles, parts, shapes)
- [ ] **Data viz** - Is it readable at a glance? Can you instantly tell what's what?
- [ ] **CTA slide** - Is it creative or generic SaaS diagram?
- [ ] **Negative constraints** - Add "only one [X]", "do not add [Y]" where needed

### The App Logo Rule

**NEVER use random colored squares for "app icons".**

Instead, describe actual logos:
- "Slack logo (colorful hashtag shape)"
- "GitHub octocat silhouette"
- "Figma overlapping purple/green/orange shapes"
- "Notion 'N' in black"
- "HubSpot orange sprocket"

Or reference the app_logos folder which contains actual logo files.

---

## CRITICAL: Jay Post Style Test Feedback (Feb 19, 2026)

### The Core Problem: No Defined Style

Images look like random one-off generations. No cohesive visual identity. Should have researched reference brands (wisprflow.ai, elevenlabs.io, whimsical.com, granola.io) FIRST to establish a visual style before generating.

### Typography Rules (Hard Rules)

| Rule | Detail |
|------|--------|
| **No ALL CAPS headlines** | Use sentence casing. All caps = screaming |
| **Bold H1 + Regular H2** | Clear weight hierarchy, never mix caps styles |
| **No inverted text colors** | Don't do dark text on light + light text on dark for H1. Looks ugly/amateurish |

### Design Rules (Hard Rules)

| Rule | Detail |
|------|--------|
| **No circuit line patterns** | On backgrounds or surfaces. Looks old-school, boring |
| **No crossed-out/strikethrough elements** | Looks basic and amateurish. Find better ways to show "before" |
| **No footer separator lines** | Don't add horizontal lines with tagline text at bottom |
| **Maintain visual consistency** | Never use two completely different visual styles within one image (e.g., different UI styles for before/after) |
| **Succinct, not cluttered** | Less text, less elements. Must be consumable at a glance |
| **No light vs dark splits** | Don't split image into light half and dark half. Looks like amateur partition |

### What Worked

- **Post 3 v1 (Gemini)** — closest to acceptable. Clean, consistent, no background noise. Works because the bar chart is visually clear and the layout is unified.

### What Failed

- **Post 1 all versions** — too messy, overwhelming, text everywhere, ugly clear separation between halves
- **Post 2 all versions** — crossed-out elements look basic, two different UI styles break consistency, cluttered
- **Post 3 v2/v3** — circuit line textures on background ruined them

### Key Insight

**Establish a visual STYLE before generating.** Research the reference brands. Create a consistent design language. Then generate within that language. One-off prompts produce one-off results.

---

## CRITICAL: Visual Execution Toolkit — Match Concept to Format (Feb 19, 2026)

### The Evolution: v4 → v5 → v6

| Version | What Worked | What Failed |
|---------|-------------|-------------|
| **v4** (Anthropic Editorial) | Product UI cards, clean floating cards, app mockups | Just text-in-cards, no storytelling |
| **v5** (Storytelling + Editorial) | IT Role "Update Available" concept was clever | Too text-heavy, still info cards not visual stories |
| **v6** (Visual Object Metaphors) | Binoculars, Swiss Army knife, scale arrows — OBJECTS tell stories | Typography not legible, details inside binoculars not visible, execution needs polish |

### The Strategic Insight: Different Concepts Need Different Formats

**NOT every post should use the same visual approach.** Match the concept to the best execution format:

| Format | When to Use | Example |
|--------|-------------|---------|
| **Product UI mockups** | Showing real tools, integrations, app interfaces | Slack/Jira/Figma-style UI floating on bg |
| **Data visualization** | Numbers, comparisons, scale stories | Bar charts, arrow scales, multiplier graphics |
| **Visual object metaphors** | Abstract concepts that need a physical anchor | Binoculars (clarity), Swiss Army knife (upgrade) |
| **Software UI metaphors** | Tech audience, recognizable patterns | "Update available" dialog, terminal, dashboard |
| **Flow/process diagrams** | Showing connections, workflows, transformations | Node flows, pipeline graphics |

### Execution Quality Checklist

- [ ] **Typography legible at thumbnail?** Large, bold, high contrast
- [ ] **Visual details visible?** If there's detail inside an object, make it large enough to see
- [ ] **Not just a text card?** Must have visual OBJECTS, not organized paragraphs
- [ ] **Unique creative concept?** Not first-instinct metaphor
- [ ] **Right format for this content?** Match concept to visual execution type

### Key Rule: Be Context-Aware Across Rounds

Don't start from scratch each round. Reference previous outputs:
- **v4 folder** = product UI, floating cards, app mockups
- **v5 folder** = concept quality reference (storytelling), execution warning (text-heavy)
- **v6 folder** = visual metaphor direction (best so far), execution needs improvement

---

## CRITICAL: Company Test Failures & Hybrid Pipeline Disaster (Feb 20, 2026)

### What Failed

**company-test batch (3 posts, pure AI):**
1. **Post 1 (browser tabs)** — "Ugly and bad. Absurd."
   - Cheap clipart execution, not premium flat illustration
   - Described "browser-tab-shaped rectangles" → got cheap stock illustration quality
   - Should have referenced v6 Swiss Army knife quality explicitly

2. **Post 10 (flow diagram)** — Poor color contrast
   - Brown text (#2d201d) on sage green (#d4ddd4) = WCAG failure
   - Rudimentary design error
   - Beige worked because cream + brown = high contrast

3. **Post 45 (Slack UI)** — ✅ WORKED, but copy unclear
   - "Filled out a form" → should be "HR filled out the offboarding form"
   - UI execution was good, context was vague

### The Hybrid Pipeline Disaster

**Attempted:** Satori (text) + Gemini (visual) + Sharp (composite)

**User verdict:** "Ghastly! Absurdly bad! Never use hybrid pipeline for generating images."

**Why it failed:**
- Looked disjointed and composited, not cohesive
- Visible separation between layers
- "Cheap Photoshop job" aesthetic
- Even if individual layers were good, composition was bad

**Root cause:** Used template tools for creative work.

### The Architecture Decision

**Satori + Sharp are NOT for creative visual storytelling.**

| Use Case | Right Tool |
|----------|------------|
| Creative marketing images | Pure AI generation ✅ |
| Visual storytelling | Pure AI generation ✅ |
| Product UI mockups | Pure AI generation ✅ |
| Object metaphors | Pure AI generation ✅ |
| Bulk data infographics (future) | Maybe Satori + Sharp ⏸️ |
| Template-based repetitive designs | Maybe Satori + Sharp ⏸️ |

**Evidence pure AI works:**
- jay-v6 Swiss Army knife — cohesive, premium
- jay-v6 binoculars — cohesive (details needed bigger)
- company-test post45 — cohesive, worked great
- post10 flow diagram — concept/composition worked, just color contrast issue

### Updated Execution Rules

**Before every generation:**

1. **Reference successful executions:**
   - "Premium flat illustration matching v6 Swiss Army knife quality"
   - "Product-photography-grade rendering, NOT clipart or stock illustration"

2. **Check color contrast:**
   - Light bg (cream/beige) → brown text
   - Dark bg (#1e1614) → cream text
   - Colored bg (sage/lavender/clay) → white or very dark text
   - Verify WCAG AA compliance

3. **Write explicit contextual copy:**
   - Not: "after someone filled out a form"
   - Yes: "after HR filled out the offboarding form"
   - Connect outcome to specific pain point

4. **Match concept to visual format:**
   - Don't force every post into the same format
   - Browser tabs worked better as realistic tabs, not metaphorical shapes
   - Some concepts need product UI, some need objects, some need data viz

### Key Insight

**The problem isn't AI limitations. It's prompt quality.**

Bad prompt + pure AI = cheap clipart
Good prompt + pure AI = v6 Swiss Army knife

Hybrid pipeline doesn't fix bad prompting. It just adds complexity and creates disjointed compositions.

---

---

## CRITICAL: CEO Jay Feedback — Cofounders & Sales Posts (Feb 23, 2026)

### Summary of Feedback

| Post | Verdict | Issue |
|------|---------|-------|
| Post 1 (beige chat bubbles) | Best but text heavy | Too much text in composition |
| Post 2 | Fine | — |
| Post 3 (2x-8x graph) | **Cannot use** | Data is fabricated — wrong |
| Post 3 valli | Fine | — |
| Post 11 valli | Confusing data viz | Color coding unclear |
| Post 21 | Missing context | Image doesn't stand alone |
| Post 3 company | Fine | — |
| Post 7 | Fine but stale | Numbers already updated to 10x |

---

### CRITICAL: Never Fabricate Data (Post 3 — 2x-8x Graph)

**What happened:** I generated a bar chart with specific heights/progressions for the 2x-8x range as if each bar represented different individuals at different jobs.

**What Jay actually meant:** "2x-10x" is an informal RANGE, not a dataset. It means individuals vary based on different jobs, different capabilities. There are no specific data points — it's a conceptual range.

**The rule: NEVER invent specific data points in a visualization.**

- If content says "2x-8x range" → show a RANGE concept (a span, a spectrum), not a bar chart with invented values
- If content gives specific numbers (e.g., "44 green, 3 yellow, 47 total") → use exactly those numbers
- If no specific data exists → don't visualize it as a precise chart. Find a different visual format.

**Data fabrication = broken trust. Never guess what the numbers mean.**

---

### CRITICAL: Images Must Stand Alone (Post 21 — All Images)

**Jay's exact words:** "feedback for this image but all images — the images need to stand alone — so what is this image explaining? e.g., when doing a user access review, seven steps became one. three hours became two minutes."

**What this means:**
- Someone who has NOT read the LinkedIn post should understand the image completely
- The specific use case must be named: "User access review" — not just "access review" or abstract "before/after"
- The specific numbers must appear: "7 steps → 1" and "3 hours → 2 minutes"
- Image = self-contained story, not a teaser for the caption

**Before every image ask:** "If I saw this image with NO caption, would I know exactly what it's explaining?"

If the answer is no → the image is incomplete.

**Checklist for standalone images:**
- [ ] Use case explicitly named (e.g., "User access review", "Offboarding", "App audit")
- [ ] Specific numbers visible (not generic "faster" — actual "3 hours → 2 minutes")
- [ ] Context clear without reading post copy

---

### Text Heavy = Bad (Post 1)

Post 1 was the best but still too text heavy. Reinforces the core rule:
- Objects tell the story, not text
- If a viewer needs to READ to understand, the visual has failed
- Reduce text to: Headline + one line subtext. That's it.

---

### Data Can Go Stale (Post 7)

Post 7 was "fine" but Jay noted: "we've updated the numbers already — I'm now saying 10x"

**Rule:** Data-driven images use EXACT numbers from the CURRENT version of content.
- Never assume. Pull the number from the actual post.
- If generating from CSV/content file — use the exact figure written there.
- "2x-8x" was in the original content. Jay now says 10x. Image is now stale.

**Implication for bulk generation:** When content is updated, images with specific numbers need regeneration.

---

---

## CRITICAL: Week1/Jay Generation Failures (Feb 25, 2026)

### Post-46 (K-shape salary split) — Both variants failed

**Problem:** AI added doors, clouds, and helpdesk icons instead of clean diverging lines. "A lot of elements to signify cloud and helpdesk but doesn't really convey."

**Root cause:** Concept was underspecified. Gemini filled gaps with stereotyped IT imagery (doors, cloud icons, helpdesk icons) not in the prompt.

**Rule:** Concept must enumerate EVERY element allowed. Anything not named will be fabricated. If bars are the visual, say "only these two bars, nothing else."

---

### Post-47 (95% stat) — Consistently fails

**Pattern:** Every iteration of the stat hero format for this post has failed. User: "No idea why this specific post gets bad iterations always."

**Why it fails:** Big number floating with surrounding text creates clutter. AI adds unrelated graphic elements that aren't relatable to the IT audience.

**Rule:** Stat hero format (giant number + text) is unreliable for AI generation. Use a proportion visual instead (e.g., 95 gray dots + 5 orange dots in a 10×10 grid) — tangible and countable, not abstract.

---

### Post-48 (calendar metaphor) — Both variants had AI artifacts

**Problem:** Calendar pages produce smudgy text leaks and rendering errors. User: "Month calendar got some leaks or smudgy AI errors." "Text leaks."

**User suggestion:** "If it's not doable, better to keep UI skeletons like shimmer lines."

**Rule: Never use calendar pages, paper pages, or textured document objects in AI generation.** These reliably produce artifact text leaks. Use abstract shape substitutes:
- "Months" → long gray horizontal arrow or tall gray bar
- "Days" → short orange arrow or small bar
- Generic time → horizontal bars with size contrast

---

### Post-49 (three doors) — Perspective was bad

**Post-49-a:** "The perspective of doors is so bad."
**Post-49-b:** "Better." (This was closer to flat/front-facing)

**Rule: Never describe objects with 3D perspective, depth, or angled views.** AI renders perspective inconsistently and badly. Use flat, front-facing objects only:
- Doors → flat rectangular panels (no perspective, no depth)
- Boxes/containers → flat rectangles
- Shelves, crates, buildings → flat silhouettes

---

### Font Enforcement — Impossible in AI Generation

**User observation:** "I'm definitely sure that the fonts used in the creatives are not Geist."

**Root cause:** AI image generation cannot enforce a specific named font. "Geist only" in the style rules is aspirational, not enforceable. Gemini renders text in whatever geometric sans-serif it produces.

**Rule:** Do not specify named fonts in prompts (Geist, Inter, etc.). Use descriptive characteristics instead: "clean geometric sans-serif, no serif, no decorative fonts." The style rules have been updated accordingly.

---

---

## Company Week1 Generation Failures (Feb 25, 2026)

**Context:** First round of company week1 posts (70–73) generated 8 images. All 8 failed with systemic issues.

### Systemic Failures

| Issue | Posts | Rule |
|-------|-------|------|
| Broken cables / tangled wires | post-70, post-71 | FORBIDDEN. Use flow arrows or comparison bars instead. |
| H1 text repeated inside image | post-70, post-71, post-72, post-73 | FORBIDDEN. Headline lives in caption only. Image uses stat or supporting line as visual anchor. |
| Loose elements not in spec (weighing scale, door, yellow arrows) | post-71, post-72 | FORBIDDEN section is mandatory per prompt. Enumerate every element NOT to include. |
| Operator direction wrong | post-72 | ">" open mouth faces winner. MUST state explicitly in prompt: "open mouth faces RIGHT toward [winner]." Never leave direction ambiguous. |
| "Build" = spanner/tools clichés | post-72 | FORBIDDEN: spanners, wrenches, gears, hard hats for "Build." Correct: dark rectangle (#1e1614) with two thin horizontal muted-gray lines = code terminal. |
| Equation format too simple | post-73 | Three-card layout with real logos and specific missing APIs = much richer visual. |

### Root Cause

Prompts were 3-5 sentence prose with no FORBIDDEN section. AI fabricated unlisted elements (cables, scales, doors) and regenerated the headline as overlay text.

### Fix Applied

- Switched to section-header format (VISUAL CONCEPT:, ELEMENTS:, FORBIDDEN:, TEXT:)
- FORBIDDEN section is now mandatory — must enumerate specific objects not to include
- Real logos via `logos:` metadata + referenceImages passed to Gemini
- Stitchflow logo composited onto every output (top-right, Sharp post-processing)

---

*Last updated: February 25, 2026*
*Reference this file before every batch.*
