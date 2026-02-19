# Style: Colorful Smooth

**Locked in:** February 10, 2026
**Iterations to define:** 5 (Gemini) + 1 (ChatGPT — worked)
**Generation model:** ChatGPT / DALL-E (NOT Gemini — see Known Limitations)
**Reference artist:** Valeria Nauman

---

## Quick Reference

**One-line description:**
Warm, flat vector editorial illustrations with bold color shapes, minimal outlines, and friendly simplified characters — inspired by Valeria Nauman.

**Use for:**
Blog post hero images, in-article illustrations, social media visuals, editorial content for Stitchflow.

**Reference styles:**
Valeria Nauman, Muti Studio, Owen Davey — modern magazine/editorial illustration with flat vector shapes.

**Mood words:**
Warm, bright, cheerful, inviting, storybook-like, clean

---

## The Working Prompt Structure

This JSON structure produces consistent results when used with **ChatGPT/DALL-E**:

```json
{
  "prompt": {
    "overview": "[Single sentence describing what the image shows, referencing the style]",

    "style": {
      "medium": "2D flat vector illustration",
      "reference_feel": "modern editorial / magazine illustration, Valeria Nauman style",
      "linework": {
        "presence": "minimal",
        "weight": "thin",
        "color": "slightly darker than local fill (not black)",
        "notes": "Most forms defined by flat shapes; outlines only where needed."
      },
      "shading": {
        "type": "none",
        "notes": "No gradients, no realistic shadows. If any shadow exists, it is a single flat shape."
      },
      "texture": "none",
      "rendering": "crisp, clean vector edges, no noise"
    },

    "composition": {
      "framing": "[Describe the scene layout — single scene, split, panels, etc.]",
      "camera": "slightly elevated viewpoint, mild perspective, not isometric",
      "depth_layers": [
        "[foreground elements]",
        "[midground elements]",
        "[background elements]"
      ],
      "balance": "busy but readable; evenly distributed elements; clear negative space"
    },

    "scene": {
      "setting": "[Where the scene takes place]",
      "time_of_day": "[If relevant]",
      "main_landmarks": [
        "[Key visual anchors in the scene]"
      ],
      "props": [
        "[List of objects and props in the scene]"
      ]
    },

    "characters": {
      "count": "[Number]",
      "look": "friendly simplified people, rounded features, diverse appearances",
      "wardrobe": "bright casual clothing with bold color blocks using Stitchflow brand colors",
      "activities": [
        "[What each character is doing]"
      ],
      "facial_detail": "simple, minimal features; no realism"
    },

    "color_palette": {
      "mood": "warm, optimistic, Stitchflow brand",
      "dominant_colors": [
        "[List key colors with hex codes]"
      ],
      "rules": [
        "Use warm muted tones, not neon",
        "Keep colors flat, no gradients",
        "Maintain strong color separation between adjacent shapes",
        "Never use pure black or pure white"
      ]
    },

    "typography": {
      "include_text": false
    },

    "negative_prompt": [
      "photorealistic",
      "3D rendering",
      "heavy outlines",
      "black outlines everywhere",
      "pure black (#000000) anywhere",
      "gradients",
      "drop shadows",
      "noise texture",
      "hyper-detailed faces",
      "cinematic lighting",
      "blur",
      "watercolor wash",
      "airbrushed shading",
      "sketchy linework",
      "gradient blending between colors",
      "chibi or baby proportions",
      "bald characters",
      "pure white background",
      "cold blue or gray tones",
      "rounded corner frames or borders"
    ]
  },

  "output_specifications": {
    "aspect_ratio": "[16:9, 1:1, etc. based on use case]",
    "format": "PNG",
    "canvas": "fill edge-to-edge, no frames, no borders"
  }
}
```

### Placeholder Guide

| Placeholder | Description | Example |
|-------------|-------------|---------|
| overview | What the image shows + style reference | "A bright, warm editorial vector illustration of an IT admin discovering shadow IT apps" |
| composition.framing | Scene layout | "wide office scene with foreground desk, midground character, background app ecosystem" |
| composition.depth_layers | Foreground/mid/background breakdown | ["foreground plants and desk items", "midground characters at desks", "background city skyline"] |
| scene.setting | Where it takes place | "modern open-plan office", "city park", "home workspace" |
| characters.count | Number of people | "3-5" |
| characters.activities | What people are doing | ["someone reviewing a dashboard", "a person walking with laptop"] |
| color_palette.dominant_colors | Key colors with hex | ["soft blue #72a5cf", "emerald green #618d57", "warm beige #f7f5f2"] |

---

## Example Prompt (Complete)

For the blog post "IT tools: fantasy vs reality":

```json
{
  "prompt": {
    "overview": "A bright, cheerful editorial vector illustration of a city park plaza on a sunny day, with many people relaxing and doing activities around a central fountain. Flat shapes, pastel colors, clean edges, minimal shading, storybook-like composition.",
    "style": {
      "medium": "2D flat vector illustration",
      "reference_feel": "modern editorial / magazine illustration",
      "linework": {
        "presence": "minimal",
        "weight": "thin",
        "color": "slightly darker than local fill (not black)",
        "notes": "Most forms defined by flat shapes; outlines only where needed."
      },
      "shading": {
        "type": "none",
        "notes": "No gradients, no realistic shadows. If any shadow exists, it is a single flat shape."
      },
      "texture": "none",
      "rendering": "crisp, clean vector edges, no noise"
    },
    "composition": {
      "framing": "wide park scene with foreground flowers, midground plaza and people, background trees and skyline",
      "camera": "slightly elevated viewpoint, mild perspective, not isometric",
      "depth_layers": [
        "foreground flower bed and plants",
        "midground paved terrace with steps and cafe chairs",
        "central fountain as focal point",
        "tree line behind fountain",
        "pastel city skyline buildings in the far background"
      ],
      "balance": "busy but readable; evenly distributed characters and props; clear negative space"
    },
    "scene": {
      "setting": "urban park plaza (similar to a classic city park)",
      "time_of_day": "daytime",
      "weather": "clear and sunny",
      "main_landmarks": [
        "large decorative fountain centered in the scene with stylized water arcs",
        "rows of leafy green trees behind the fountain",
        "pastel skyline with simplified historic and modern buildings"
      ],
      "props": [
        "green metal cafe chairs and small round tables",
        "2-3 patio umbrellas",
        "stone steps / terrace railings",
        "potted plants near seating areas",
        "flower bed with colorful flowers in the foreground"
      ]
    },
    "characters": {
      "count": "8-12",
      "look": "friendly simplified people, rounded features, diverse appearances",
      "wardrobe": "bright casual clothing with bold color blocks (jackets, sweaters, shorts, scarves)",
      "activities": [
        "someone reading on a chair",
        "a couple talking at a table",
        "a person sketching or writing on a pad",
        "someone sitting by the fountain looking at a phone",
        "a person walking a dog"
      ],
      "facial_detail": "simple, minimal features; no realism"
    },
    "color_palette": {
      "mood": "pastel, warm, optimistic",
      "dominant_colors": [
        "soft yellow sky",
        "greens for trees",
        "muted teals/blue-greens for distant buildings",
        "warm pinks/oranges for clothing accents",
        "light stone beige for plaza"
      ],
      "rules": [
        "Use muted pastels, not neon",
        "Keep colors flat, no gradients",
        "Maintain strong color separation between adjacent shapes"
      ]
    },
    "typography": {
      "include_text": false
    },
    "negative_prompt": [
      "photorealistic",
      "3D rendering",
      "heavy outlines",
      "black outlines everywhere",
      "gradients",
      "drop shadows",
      "noise texture",
      "hyper-detailed faces",
      "cinematic lighting",
      "blur",
      "watercolor wash"
    ]
  }
}
```

---

## Technical Specifications

### Line Work

| Attribute | Specification |
|-----------|---------------|
| Presence | Minimal — most shapes defined by flat color blocks, not outlines |
| Weight | Thin where present |
| Color | Slightly darker than local fill color (NOT black, NOT a single hex for all lines) |

### Color Palette (Stitchflow Brand Mapping)

| Role | Hex | Usage |
|------|-----|-------|
| Background | `#f7f5f2` (beige-50) | Primary canvas, always warm beige |
| Greens (nature, success) | `#618d57` / `#85ad7b` / `#afcca9` | Trees, plants, positive states |
| Blues (data, trust, calm) | `#72a5cf` / `#abd0e5` / `#83b7d7` | Sky tints, clothing, calm elements |
| Red-orange (warning, attention) | `#eb6548` / `#f58b74` | Alerts, errors, warm accents |
| Rose (warmth, cost) | `#d66b99` / `#e086af` | Pink accents, clothing, warmth |
| Violet (special, accent) | `#9d88cc` / `#c1bbe6` | Purple accents, differentiation |
| Yellow (attention, highlight) | `#f07e10` / `#f8ba51` / `#fbd68c` | Sticky notes, highlights, sun |
| Warm neutrals | `#f0ebe4` / `#e0d5c8` / `#ccbaa5` | Paths, buildings, surfaces |

### Fills & Shapes

| Attribute | Specification |
|-----------|---------------|
| Fill approach | Flat color fills — one confident color per shape |
| Shading | None. If shadow needed, use a single flat darker shape — never gradient |
| Shape edges | Crisp, clean vector edges |
| Shape style | Rounded, organic, simplified — objects reduced to basic forms |
| Color separation | Strong contrast between adjacent shapes — shapes defined by color meeting color |

### Characters

| Attribute | Specification |
|-----------|---------------|
| Proportions | Friendly, simplified, natural adult proportions with rounded features |
| Face detail | Simple minimal features — small eyes, simple mouth. No realism |
| NOT | Chibi, baby-like, bald blobs, dot-only faces, or realistic cartoon |
| Wardrobe | Bold flat color blocks from brand palette |
| Diversity | Varied appearances, hair styles, clothing colors |

### Composition

| Attribute | Specification |
|-----------|---------------|
| Depth | Layered — foreground, midground, background explicitly defined |
| Camera | Slightly elevated viewpoint, mild perspective |
| Balance | Busy but readable, evenly distributed, clear negative space |
| Canvas | Edge-to-edge, no frames, no borders, no rounded corners |

### Effects

| Effect | Allowed? |
|--------|----------|
| Shadows | NO — or single flat shape only |
| Gradients | NO — never |
| Textures | NO — completely flat |
| 3D/depth | NO — 2D flat only |
| Noise | NO |

---

## Critical Rules

1. **Model: ChatGPT/DALL-E ONLY** — Gemini cannot produce this style (tested 5 iterations across multiple models)
2. Shapes defined by **flat color blocks meeting each other**, not by outlines
3. **Strong color separation** between adjacent shapes
4. Characters are **friendly simplified adults with rounded features** — not chibi/baby blobs
5. **No gradients, no airbrushing, no soft shading** — completely flat
6. Clean crisp vector edges
7. Fill canvas edge-to-edge — no frames or borders
8. Use **Stitchflow brand palette** colors

---

## Must Avoid

1. Pure black lines or fills (`#000000`)
2. Gradients of any kind
3. Drop shadows
4. Noise or texture
5. Airbrushed or soft-blended shading
6. Hyper-detailed faces
7. Chibi/baby proportions or bald characters
8. Sketchy linework
9. Pure white background
10. Cold blue or gray tones outside brand palette
11. Rounded corner frames or borders
12. Cinematic lighting or blur effects
13. Watercolor wash effects

---

## API Settings / Generation Notes

```
Model: ChatGPT (GPT-4o with DALL-E image generation)
Prompt format: JSON structure (see template above)
Aspect ratio: Match use case (16:9 for blog, 1:1 for social, etc.)
Output format: PNG
```

**Why not Gemini:** After 5 iterations with gemini-3-pro-image-preview, gemini-2.0-flash-exp-image-generation, and structured JSON prompts, Gemini consistently produces "generic digital cartoon" output with soft shading and gradient-like effects. It cannot achieve the truly flat vector look this style requires. ChatGPT/DALL-E produces this style naturally.

---

## Iteration History

| # | Model | Prompt Approach | Result | Score | Key Learning |
|---|-------|----------------|--------|-------|---|
| 1 | Gemini 3 Pro | Narrative paragraph, descriptive | Generic webcomic cartoon, sketchy, airbrushed | 2/11 | Gemini defaults to digital cartoon |
| 2 | Gemini 3 Pro | Added "Valeria Nauman" + chunky/simplified | Slightly rounder but still airbrushed | 4/11 | Artist name alone doesn't change style |
| 3 | Gemini 3 Pro | "Gouache style" + Muti Studio reference | Flatter fills on left, right still detailed | 5/11 | "Gouache" keyword helped partially |
| 4 | Gemini 3 Pro | Enforced simplified characters both sides | Baby/blob characters, not Nauman | 4/11 | Over-corrected to chibi, inflated scoring |
| 5 | Gemini 3 Pro | Structured JSON prompt (ChatGPT format) | Still generic cartoon with soft shading | 4/11 | JSON structure helps organization but Gemini still can't do flat vector |
| 6 | ChatGPT/DALL-E | Same JSON structure | Flat vector, clean shapes, storybook quality | 9/11 | ChatGPT nails this style naturally |

**Key insight:** The prompt structure matters, but the model matters more. ChatGPT/DALL-E inherently understands "flat vector editorial illustration" in a way Gemini does not.

---

## Known Limitations

- **Gemini cannot produce this style** — tested extensively, always adds soft shading and cartoon detail
- Complex scenes (15+ elements) may lose readability — keep to 8-12 characters/objects max
- Very specific text in images (app names, labels) may not render correctly — add in post-processing
- AI-drawn logos are approximations — use descriptive references ("Slack colorful hashtag shape") and add text labels

---

## Reference Images

1. Valeria Nauman — still-life vignettes (gardening tools + baking scene)
2. Valeria Nauman — city park plaza with fountain, multiple characters, layered composition
3. ChatGPT-generated park scene — benchmark output showing the target quality

Located in: `references/illustration valeria nauman/`

---

*Style Definition Framework v1.0 — colorful-smooth*
