# Stitchflow Brand Guidelines

**Last Updated**: January 2026
**Source**: Stitchflow Design System (Supernova Docs)

---

## Colors

### Color System Overview
The design system uses **8 base color families**, each with 11 shades (50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950).

**Important**: These colors should not be used directly in design components. Instead, components use tokens that reference this global palette.

### Color Families

#### Gray
- **50**: `#f9f8fa` (lightest)
- **950**: `#363338` (darkest)

#### Beige
- **50**: `#f7f5f2` (lightest)
- **950**: `#2d201d` (darkest)

#### Rose
- **50**: `#fbf4f8` (lightest)
- **950**: `#451223` (darkest)

#### Violet
- **50**: `#f3f2fb` (lightest)
- **950**: `#31273f` (darkest)

#### Red Orange
- **50**: `#fef4f2` (lightest)
- **950**: `#44150b` (darkest)

#### Emerald
- **50**: `#f5f9f4` (lightest)
- **950**: `#152013` (darkest)

#### Blue
- **50**: `#f3f7fb` (lightest)
- **950**: `#253346` (darkest)

#### Yellow
- **50**: `#fff8eb` (lightest)
- **950**: `#441104` (darkest)

### Color Philosophy
- Neutral-to-saturated progression within each family
- No explicit primary/secondary/accent categorization at primitives level
- Logo border color: `#CCBAA5` (Beige accent)

---

## Typography

### Font Family
**Primary Typeface**: **Geist** (Vercel's typeface)

**Full Font Stack**:
```
"Geist Mono", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif
```

### Font Sizes & Hierarchy

| Style | Size (px) | Size (rem) | Line Height |
|-------|-----------|------------|-------------|
| H1 | 40px | 2.5rem | 48px |
| H2 | 32px | 2rem | 40px |
| H3 | 28px | 1.75rem | 32px |
| H4 | 24px | 1.5rem | 28px |
| H5 | 20px | 1.25rem | 24px |
| H6 | 16px | 1rem | 20px |
| Body | 14px | 0.875rem | 20px |
| Caption | 12px | 0.75rem | 16px |

### Font Weights
- **Regular**: 400
- **Medium**: 500
- **SemiBold**: 600

---

## Logo

### Logo File
**Location**: `blog-writer/exports/brand-assets/logo-stitchflow-wrapped.svg`

### Logo Specifications
- **Dimensions**: 1017 x 296 pixels
- **Format**: SVG (vector)
- **Background**: White (`#FFFFFF`)
- **Border**: `#CCBAA5` (Beige), 2.92px stroke width, 56.97px rounded corners
- **Icon**: Black square with rounded corners containing white "S" mark
- **Wordmark**: "Stitchflow" in black, using Geist font

### Logo Components
1. **Icon Mark**: Black rounded square with interlocking "S" letterform (white)
2. **Wordmark**: "stitchflow" in lowercase, black text
3. **Container**: Rounded rectangle frame with beige border

---

## Design Tokens Reference

- **Colors**: https://stitchflow.supernova-docs.io/latest/design-tokens/primitives-1hW8dYc7-1hW8dYc7
- **Typography**: https://stitchflow.supernova-docs.io/latest/design-tokens/typography-gF05uOqu

---

## Notes for Image Generation

### Key Brand Elements to Incorporate
1. **Color Palette**: Use beige, gray, and violet as primary neutrals; emerald and blue for accents
2. **Typography**: Geist font for all text elements (H1-H6 hierarchy)
3. **Logo**: Always use the full wrapped SVG logo (avoid recreating or modifying)
4. **Visual Style**: Clean, professional, data-driven aesthetic
5. **Tone**: Direct, confident, empathetic to IT teams

### Recommended Applications
- **Blog Thumbnails**: Use beige/gray backgrounds, bold H2-H3 headings, incorporate data visualizations
- **Inner Blog Images**: Charts/diagrams using emerald/blue for data points, white backgrounds
- **Marketing Collateral**: Feature logo prominently, maintain clean spacing, use tables/infographics
