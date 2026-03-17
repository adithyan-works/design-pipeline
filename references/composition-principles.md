# Composition & Layout Principles — For Image Generation Prompts

**Sources:** Webflow, DesignForce, DesignBuddy, NNGroup, Figma, Simplified
**Applied to:** LinkedIn 16:9 marketing images, pure AI generation
**Last updated:** February 23, 2026

---

## Why This Matters

Post5-accent was rejected: "colour contrast is so bad + no breathing space — all over the place."
Post1 cofounders: "best but text heavy."

These are composition failures. Prompts that don't specify composition will produce cluttered, unbalanced images. Every prompt must explicitly encode layout decisions.

---

## The 7 Principles That Matter Most for LinkedIn Images

### 1. Negative Space (Breathing Room)

**Rule:** 30–50% of the canvas should be empty.

Empty space is NOT wasted space. It is an active design element that:
- Reduces clutter → viewer knows where to look
- Creates emphasis → isolated element = important element
- Signals premium quality → crowded = cheap, spacious = premium

**How to apply in prompts:**
```
Generous white space around all elements.
Nothing touches the edges — at least 10% margin all sides.
Each element is isolated with breathing room — not packed against neighbors.
```

**What went wrong in post5-accent:**
- 4 app cards + big number + 3 badges each + multiple labels = 15+ elements
- No space between anything
- Eye had nowhere to rest

**Rule of thumb:** If I'm describing more than 3 main visual elements, I'm already too cluttered.

---

### 2. Visual Hierarchy (One Dominant Element)

**Rule:** ONE element dominates. Everything else supports it.

The viewer's eye follows a path: dominant → secondary → tertiary. If everything competes equally, nothing wins — the eye bounces around and the image feels chaotic.

**Three levels:**
1. **Dominant (Level 1):** The thing you see FIRST. Largest, most contrast, most color. Takes up most visual space.
2. **Supporting (Level 2):** Explains or contextualizes the dominant. Smaller, less contrast.
3. **Detail (Level 3):** Fine print. Smallest, lowest contrast. Can be skipped on first pass.

**How to apply in prompts:**
```
DOMINANT: [one big element — a number, a visual object, a chart]
SUPPORTING: [headline text — smaller than the dominant visual]
DETAIL: [subtext — one line, smallest]
```

**For LinkedIn specifically:**
- Dominant = the visual object (the number, the chart, the metaphor object)
- Supporting = the headline (bold, large but smaller than visual)
- Detail = the subtext (one line, regular weight)
- NEVER flip this order

---

### 3. Focal Point (Where the Eye Lands First)

**Rule:** Every image needs one — and only one — primary focal point.

The focal point is created by:
- **Size contrast:** Largest element on screen
- **Color contrast:** Most saturated/contrasting color
- **Isolation:** Surrounded by negative space
- **Implied motion:** Lines or shapes pointing toward it

**How to apply in prompts:**
```
Clear single focal point: [describe what it is]
Everything else recedes — smaller, lower contrast, less saturated.
```

**Test:** Cover the focal point with your thumb. Is the image now meaningless? Good. That means the focal point was doing all the work.

---

### 4. Rule of Thirds (Where to Place Things)

**Rule:** Divide the canvas into a 3×3 grid. Place the focal point at one of the 4 intersections — NOT dead center (unless intentionally centered for power/authority).

**The 4 power points (intersections):**
- Top-left (most natural for Western readers — eye enters here first)
- Top-right
- Bottom-left
- Bottom-right

**For LinkedIn landscape (16:9):**
- Top-left intersection = where headlines usually land
- Center or slightly left of center = where dominant visuals usually sit
- Bottom third = where subtext/supporting info lives

**How to apply in prompts:**
```
Focal element positioned at top-left rule-of-thirds intersection.
Headline in upper third, visual object in center-left, subtext in lower third.
```

**Alternative — Center composition (for bold, authoritative posts):**
A perfectly centered element with equal space on all sides reads as confident and deliberate — works for single stat hero images.

---

### 5. White Space as Layout Tool (Proximity + Separation)

**Gestalt Proximity Rule:** Things close together appear related. Things far apart appear unrelated.

**Applications:**
- Headline close to subtext → they read as a pair
- Gap between headline block and visual object → they read as separate elements in a hierarchy
- App cards tightly grouped → they read as a set
- Single stat isolated with space → it reads as the HERO

**Common mistake:** Uniform spacing everywhere → nothing feels related or separated → visual mud.

**How to apply in prompts:**
```
Headline and subtext grouped tightly together in upper area.
Generous gap separating text block from visual objects below.
Visual objects themselves have breathing room between them.
```

---

### 6. Balance (Visual Weight)

**Visual weight:** How much attention an element demands. Large, bright, saturated, complex elements = heavy. Small, muted, simple elements = light.

**Balance types:**
- **Symmetrical:** Same visual weight left and right. Reads as stable, trustworthy, formal.
- **Asymmetrical:** Different weights balanced by negative space. Reads as dynamic, modern, editorial.

**For Stitchflow images:** Asymmetrical balance is the goal.

**How to create asymmetric balance:**
- Large visual element (heavy) → counterbalanced by generous empty space opposite it
- Big number on left → empty space on right, small text labels
- App cards on one side → headline text with lots of breathing room on other side

**How to apply in prompts:**
```
Asymmetric layout: large [element] on [left/right],
counterbalanced by generous empty [right/left] space.
Text stays lightweight — doesn't compete with the visual.
```

**What NOT to do:** Pack elements into both halves equally. This creates visual congestion, not balance.

---

### 7. Contrast (What Pops, What Recedes)

**Four types of contrast that matter:**

1. **Size contrast:** Big vs. small. The bigger the gap, the more dramatic the emphasis.
   - Good: "10x" huge → "before Stitchflow" tiny
   - Bad: everything roughly the same size

2. **Color contrast:** WCAG AA compliance for text. Key visual elements in brand accent colors.
   - Light bg (#f7f5f2) → text in warm brown (#2d201d) ✓
   - Dark bg (#1e1614) → text in cream (#f7f5f2) ✓
   - Colored bg (coral/sage/lavender) → text in white (#f7f5f2) ✓ NOT brown ✗

3. **Weight contrast:** Bold headline vs. regular subtext. Creates reading order automatically.

4. **Density contrast:** Dense visual object vs. empty surrounding space. The space makes the object pop.

---

## Practical Composition Templates for LinkedIn 16:9

### Template A: Single Stat Hero
```
LAYOUT: Perfect center. One massive number dominates.
VISUAL WEIGHT DISTRIBUTION:
  - Center: Dominant stat (huge, brand color)
  - Below stat: Short label (medium weight)
  - Upper area: Headline text (bold, smaller than stat)
  - Lower area: Subtext (one line, regular)
  - Edges: Empty — 15% margin all sides minimum
BREATHING ROOM: 40%+ empty space
FOCAL POINT: The number — isolated, dominant, inevitable
```

### Template B: Left/Right Split (Asymmetric)
```
LAYOUT: Heavy element left, text right (or vice versa)
VISUAL WEIGHT DISTRIBUTION:
  - Left 40-50%: Dominant visual (chart, object, icon group)
  - Right 50-60%: Text elements with lots of breathing room
    - Headline (bold, top of text area)
    - Subtext (one line, regular, below headline)
    - Remaining space: EMPTY
BREATHING ROOM: Text area should feel airy, not packed
FOCAL POINT: The visual element — text is secondary
```

### Template C: Stacked (Top/Bottom)
```
LAYOUT: Visual object fills upper 60%, text anchors lower 40%
VISUAL WEIGHT DISTRIBUTION:
  - Upper 60%: Dominant visual (flows from top, centered)
  - Lower 40%: Headline + one line subtext, centered
  - Sides: Empty — symmetrical margins
BREATHING ROOM: Visual shouldn't touch edges — minimum 8% margin
FOCAL POINT: Visual object top-center
```

### Template D: Data Viz with Annotation
```
LAYOUT: Chart/viz dominates, minimal annotation
VISUAL WEIGHT DISTRIBUTION:
  - 70%: The chart itself — large, readable at thumbnail
  - 20%: Headline (short, bold, above or below chart)
  - 10%: Subtext (one line only)
BREATHING ROOM: Chart should NOT touch edges. Labels inside chart are large.
FOCAL POINT: The most dramatic data point (biggest bar, biggest number)
RULE: If data viz has labels, they ARE the annotation. No additional floating text.
```

---

## Anti-Patterns (Composition Failures)

### ❌ Element Overload
Too many elements = eye doesn't know where to go = image feels chaotic.
- **Rule:** Max 2-3 visual elements per image. If you're at 4+, cut.
- **Test:** Can you describe the image in one noun? "A number." "A chart." "Two app cards." If it takes 5 nouns, it's too many.

### ❌ Equal Spacing Everywhere
When every element has the same gap from its neighbors, nothing feels related and nothing feels separate.
- **Rule:** Related elements cluster. Unrelated elements have larger gaps. Create rhythm.

### ❌ Centering Everything
When every element is perfectly centered on the same vertical axis, the layout feels static and corporate.
- **Rule:** Offset elements. Use rule of thirds. Let things breathe asymmetrically.
- **Exception:** Single-stat hero images where centering creates deliberate power.

### ❌ Text Competing With Visuals
If headline text and visual elements are similar sizes, they compete. Viewer doesn't know where to look first.
- **Rule:** Visual object ALWAYS larger than headline text. Headline ALWAYS larger than subtext.

### ❌ Floating Orphan Text
Text element that sits alone with no clear relationship to other elements.
- **Rule:** Every text element must be grouped with something. No orphaned labels, no stray annotations.
- **Previous failure:** "Long silence." text in post3 had no purpose or relationship.

### ❌ Edge Touching
Elements that press against the image edges feel claustrophobic.
- **Rule:** Minimum 8% margin from all edges. More = better for premium feel.

### ❌ Identical Visual Weight
When all elements have similar size, color, and placement, nothing dominates.
- **Rule:** Exaggerate the size difference between dominant and supporting elements.

---

## The Prompt Checklist for Composition

Before finalizing any prompt, verify:

**Layout:**
- [ ] Which template am I using? (Single stat, Left/Right, Stacked, Data viz)
- [ ] Is negative space explicitly specified? ("generous empty space", "at least 10% margin")
- [ ] How many visual elements? (should be ≤ 3)

**Hierarchy:**
- [ ] What is the single dominant element?
- [ ] Is size contrast dramatic? (dominant element clearly LARGER than everything else)
- [ ] Does visual object dominate over text?

**Balance:**
- [ ] Is there a visual counterweight to heavy elements? (space OR smaller elements)
- [ ] Is it asymmetric balance, not equal-weight chaos?

**Breathing Room:**
- [ ] Do elements have space between them?
- [ ] Do elements have margin from the edges?
- [ ] Is 30-50% of canvas empty?

**Text Elements:**
- [ ] Headline only + one subtext line — nothing else
- [ ] No floating orphan text
- [ ] Text lighter weight than visual dominant element

**Contrast:**
- [ ] Color contrast verified? (light bg → dark text, dark bg → light text, colored bg → white text)
- [ ] Size contrast between dominant and supporting?

---

## Translating Into Prompt Language

**Instead of:** "Show four app cards on the right with logos, labels, and badges"
**Write:** "Two app cards only, right side. Each card: app logo + name. Clean, minimal. Generous space between cards and around them. Left side: big headline text with breathing room."

**Instead of:** "Show the 40% number prominently"
**Write:** "DOMINANT element: '40%' in massive orange text, centered left. Visually 3x larger than any other element on screen. Surrounded by empty space — it is completely isolated and impossible to miss."

**Instead of:** "Include headline, subtext, chart, app icons, and label badges"
**Write:** (Stop. That's 5 things. Reduce to 2-3.)
"DOMINANT: the bar chart. SUPPORTING: headline above chart. DETAIL: one-line subtext below. Nothing else."

---

*Read this file before writing any image prompt.*
*The most important rule: if you can't describe the composition in a single sentence, it's too complex.*
