# Example: Stitchflow Editorial Style

A real example of style definition from start to finish.

---

# Style: Stitchflow Editorial

**Locked in:** February 2026
**Iterations to define:** 4
**Final score:** 9/11

---

## Quick Reference

**One-line description:** 
Modern SaaS editorial illustrations with warm colors, clean lines, and human characters.

**Use for:** 
Blog post images, in-article illustrations, concept visualizations for IT/SaaS content.

**Reference styles:** 
Google Workspace, Slack, Asana blog illustrations

**Mood words:**
Warm, clean, professional, approachable, modern

---

## The Working Prompt Structure

```
A modern Google-style editorial illustration of [SUBJECT].

[SCENE DESCRIPTION]: [Detailed description of what's happening, who's in it, what elements are present].

Style: The image uses clean vector lines in warm brown (#2d201d), never pure black. Colors are flat fills inside shapes and characters - no gradients, no textures. The palette uses warm beige background (#f7f5f2) with limited accent colors from the brand palette.

Composition: [LAYOUT DESCRIPTION] with [SPACING DESCRIPTION].

Characters: Simplified human figures with minimal facial features (small dots for eyes), flat-colored clothing in brand colors. [CHARACTER ACTIONS/POSES].

Mood: Warm, clean, and [SPECIFIC MOOD FOR THIS IMAGE].

Do not include: pure black lines, drop shadows, gradients, textures, harsh contrast, overly playful or cartoonish styling, 3D effects.
```

---

## Technical Specifications

### Line Work

| Attribute | Specification |
|-----------|---------------|
| Color | #2d201d (warm brown) - NEVER pure black |
| Weight | Medium, consistent throughout |
| Quality | Clean vector lines |

### Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| Background | #f7f5f2 | Always - warm beige canvas |
| Lines/outlines | #2d201d | All line work |
| Frame borders | #ccbaa5 | Panel borders, dividers |
| Primary accent (blue) | #72a5cf | Data, IdP, trust, information |
| Secondary accent (green) | #618d57 | Success, automation, connected |
| Warning/error | #eb6548 | Problems, alerts, errors |
| Cost/attention | #d66b99 | Cost indicators, warnings |
| Highlight | #f07e10 | Key callouts, attention |
| Neutral/shadow | #aca8b2 | Muted areas, inactive elements |

### Fills & Shapes

| Attribute | Specification |
|-----------|---------------|
| Fill approach | Flat fills inside shapes (NOT outline only) |
| Shape edges | Rounded corners |
| Shape style | Clean, geometric, friendly |

### Characters

| Attribute | Specification |
|-----------|---------------|
| Proportions | Simplified but natural |
| Face detail | Minimal - dots for eyes, simple expressions |
| Clothing colors | Blue #72a5cf, green #618d57, gray #7b7481 |
| Typical poses | Working, pointing, gesturing, concerned, confident |

### Composition

| Attribute | Specification |
|-----------|---------------|
| Typical layout | Side-by-side panels, single scenes, or multi-panel |
| Density | Balanced, not overcrowded |
| Whitespace | Generous |
| Background treatment | Solid warm beige, frames have thin borders |

### Effects

| Effect | Allowed? |
|--------|----------|
| Shadows | NO - never |
| Gradients | NO - never |
| Textures | NO - completely flat |
| 3D/depth | NO - flat 2D only |

---

## Critical Rules

1. Line color is ALWAYS warm brown #2d201d, NEVER pure black
2. Background is ALWAYS warm beige #f7f5f2
3. Human characters MUST be included
4. All fills are FLAT - no gradients, no textures
5. Use only colors from the Stitchflow brand palette
6. Characters are the heroes (IT admins), not robots
7. Style reference "Google Workspace / Slack blog style" helps anchor the aesthetic

---

## Must Avoid

1. Pure black lines (#000000)
2. Drop shadows on any elements
3. Gradients of any kind
4. Textures or patterns
5. Cold colors (pure white, cold blue, cold gray)
6. Robots replacing humans
7. Overly playful or cartoonish styling
8. Harsh contrast
9. Complex 3D effects

---

## API Settings

```
aspect_ratio: "16:9"
output_format: "image/png"
```

---

## Example Prompt (Complete)

```
A modern Google-style editorial illustration comparing an ideal IT architecture with the messy operational reality, shown as two framed panels side by side. Includes simplified human characters interacting with the systems.

Style: The image uses clean vector lines in warm brown (#2d201d), never pure black. Colors are flat fills inside shapes and characters. The palette uses warm beige background (#f7f5f2).

Left panel - "The Auditor Diagram": An idealized identity architecture diagram with people calmly reviewing it. Elements: IdP box with user and shield icon, three app boxes below, Users box at the bottom, straight connecting lines, two illustrated people seated and discussing while holding a tablet. Blue accent (#72a5cf) behind the IdP area.

Right panel - "The Real Spreadsheet": A cluttered spreadsheet UI showing operational confusion with stressed people. Elements: Browser window with tab bar, spreadsheet grid with columns (Name, Email, Apps, Status), warning icons and question marks in cells, visible text "Last updated: Mar 2023", multiple sheet tabs at bottom, two illustrated people looking stressed while reviewing a laptop. Red-orange (#eb6548) for warnings, yellow (#f07e10) for attention highlights.

Composition: Two framed panels side by side with thin borders (#ccbaa5). Balanced but visually dense.

Characters: Simplified human figures with minimal facial features, flat-colored clothing in brand colors. Left side calm and confident, right side concerned and stressed.

Mood: Warm, clean, and trustworthy. Calm on the left, visibly messy on the right.

Do not include: pure black lines, drop shadows, gradients, textures, harsh contrast, overly playful styling.
```

---

## Iteration History

| # | Changes | Score | Key Learning |
|---|---------|-------|--------------|
| 1 | Initial: "outline only, color as Mondrian blocks" | 2.5/11 | Theory-based approach failed |
| 2 | Tested with ChatGPT, got working output | - | Reverse-engineering works |
| 3 | Adopted "flat fills inside shapes" approach | 8/11 | Major improvement |
| 4 | Added explicit style reference, refined avoids | 9/11 | Locked in |

**Key insight:** The phrase "flat fills inside shapes and characters" was critical. My original theory of "outline only with color as separate blocks" completely failed. The working approach came from reverse-engineering ChatGPT's successful output.

---

## Known Limitations

- Generic app icons (AI doesn't render real logos well) → Use post-processing in Figma
- Dollar symbols can be misleading (down arrow = decreasing costs) → Be explicit about meaning
- Very complex scenes get crowded → Keep to 3-5 main elements

---

## Notes

- Always include human characters - they add warmth and narrative
- IT admins are the heroes - show them in control, investigating, solving
- Never use robots as replacements for humans (Stitchflow is human-in-the-loop)
- The "Google Workspace / Slack blog style" reference helps the AI anchor to the right aesthetic
- Test with simple subjects first before complex scenes

---

## Original Reference Images

Category B reference images from Google Workspace, Slack, and similar SaaS editorial illustrations showing:
- Clean vector lines
- Flat color fills
- Human characters
- Warm, professional aesthetic
- Modern SaaS blog style
