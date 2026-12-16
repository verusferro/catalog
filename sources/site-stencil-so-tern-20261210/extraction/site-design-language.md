# Design Language: Tern · Stencil

> Extracted from `https://stencil.so/tern` on December 10, 2026
> 3851 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#1f9fdc` | rgb(31, 159, 220) | hsl(199, 75%, 49%) | 227 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#c1ffff` | `#aff4ff` | `#96e4ff` | `#70ccff` | **`#1f9fdc`** | `#008cc8` | `#0075ad` | `#005e90` | `#004d79` | `#003e64` | `#00223c` |
| neutral | `#f4f5f9` | `#e8eaee` | `#d7d9dd` | **`#c8cad0`** | `#9e9fa5` | `#808287` | `#6a6c71` | `#55565b` | `#45464a` | `#37393c` | `#1e1f21` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#000000` | `#f5f6f8` | 19.42:1 | AAA |
| `surface.raised` | `#0b0e16` | `#f5f6f8` | 17.84:1 | AAA |
| `action.primary` | `#1f9fdc` | `#000000` | 7.05:1 | AAA * |

\* No colour the site already uses for text reaches 4.5:1 on that surface — the foreground shown is black or white, substituted in.

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#0b0e16` — 40%
- `#151820` — 39%
- `#080808` — 11%
- `#ffffff` — 4%
- `#22242e` — 3%
- `#1f9fdc` — 1%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#c8cad0` | hsl(225, 8%, 80%) | 2243 |
| `#979ca7` | hsl(221, 8%, 62%) | 1059 |
| `#f5f6f8` | hsl(220, 18%, 97%) | 838 |
| `#e5e5e7` | hsl(240, 4%, 90%) | 745 |
| `#ffffff` | hsl(0, 0%, 100%) | 716 |
| `#5f646e` | hsl(220, 7%, 40%) | 401 |
| `#7b818e` | hsl(221, 8%, 52%) | 350 |
| `#b3b8c3` | hsl(221, 12%, 73%) | 143 |
| `#abacb0` | hsl(228, 3%, 68%) | 134 |
| `#151820` | hsl(224, 21%, 10%) | 100 |
| `#6b7280` | hsl(220, 9%, 46%) | 84 |
| `#444444` | hsl(0, 0%, 27%) | 60 |

### Background Colors

Used on large-area elements: `#000000`, `#0b0e16`, `#151820`, `#16181f`, `#020204`, `#0c0e16`, `#22252b`, `#1a1c3a`, `#1d1e22`, `#2a2b2f`, `#1d2028`, `#0f1218`, `#ffffff`, `#090a11`, `#040509`

### Text Colors

Text color palette: `#f5f6f8`, `#c8cad0`, `#e5e5e7`, `#b3b8c3`, `#7b818e`, `#eef0f3`, `#979ca7`, `#6b7280`, `#5f646e`, `#c8cbd3`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(100deg, rgb(52, 228, 201) 0%, rgb(143, 155, 255) 100%);
```

```css
background-image: radial-gradient(85% 70% at 100% 0%, rgba(22, 60, 116, 0.42), rgba(0, 0, 0, 0) 70%), radial-gradient(70% 60% at 0% 100%, rgba(38, 30, 96, 0.22), rgba(0, 0, 0, 0) 70%), none;
```

```css
background-image: radial-gradient(120% 120% at 30% 0%, rgb(36, 48, 86), rgb(11, 14, 24) 70%);
```

```css
background-image: linear-gradient(rgba(18, 22, 36, 0.94), rgba(8, 10, 17, 0.94));
```

```css
background-image: linear-gradient(145deg, rgb(90, 93, 102), rgb(37, 39, 45) 28%, rgb(26, 27, 32) 60%, rgb(74, 77, 85));
```

```css
background-image: linear-gradient(100deg, rgb(151, 156, 167) 0%, rgb(151, 156, 167) 38%, rgb(242, 255, 252) 50%, rgb(151, 156, 167) 62%, rgb(151, 156, 167) 100%);
```

```css
background-image: radial-gradient(circle at 12% 112%, rgb(5, 6, 10) 0px, rgb(5, 6, 10) 30%, rgba(5, 6, 10, 0) 31%), radial-gradient(circle at 12% 112%, rgba(52, 228, 201, 0.95) 0px, rgba(52, 228, 201, 0.95) 31.5%, rgba(52, 228, 201, 0) 35%), radial-gradient(circle at 12% 112%, rgba(143, 155, 255, 0.85) 0px, rgba(143, 155, 255, 0.85) 34%, rgba(143, 155, 255, 0.25) 50%, rgba(143, 155, 255, 0) 70%);
```

```css
background-image: radial-gradient(60% 80% at 22% 100%, rgba(52, 228, 201, 0.55), rgba(0, 0, 0, 0) 70%), radial-gradient(70% 90% at 90% 0%, rgba(143, 155, 255, 0.6), rgba(0, 0, 0, 0) 70%), none;
```

```css
background-image: repeating-linear-gradient(rgba(200, 202, 208, 0.28) 0px, rgba(200, 202, 208, 0.28) 2.816px, rgba(0, 0, 0, 0) 2.816px, rgba(0, 0, 0, 0) 7.936px), none;
```

```css
background-image: conic-gradient(rgb(32, 36, 45) 25%, rgb(24, 27, 34) 0deg, rgb(24, 27, 34) 50%, rgb(32, 36, 45) 0deg, rgb(32, 36, 45) 75%, rgb(24, 27, 34) 0deg);
```

```css
background-image: linear-gradient(135deg, rgb(143, 155, 255), rgb(107, 115, 240) 45%, rgb(52, 228, 201));
```

```css
background-image: linear-gradient(135deg, rgb(90, 219, 226), rgb(39, 120, 206));
```

```css
background-image: linear-gradient(135deg, rgb(90, 226, 185), rgb(39, 178, 206));
```

```css
background-image: linear-gradient(135deg, rgb(90, 226, 140), rgb(39, 206, 178));
```

```css
background-image: linear-gradient(135deg, rgb(226, 90, 194), rgb(206, 39, 89));
```

```css
background-image: radial-gradient(60% 75% at 88% 96%, rgba(240, 120, 86, 0.75), rgba(0, 0, 0, 0) 70%), radial-gradient(55% 70% at 8% 90%, rgba(132, 64, 196, 0.8), rgba(0, 0, 0, 0) 72%), radial-gradient(70% 60% at 55% 0%, rgba(40, 96, 220, 0.75), rgba(0, 0, 0, 0) 75%), linear-gradient(160deg, rgb(15, 28, 74), rgb(42, 22, 80) 60%, rgb(58, 26, 62));
```

```css
background-image: radial-gradient(60% 90% at 30% 100%, rgb(255, 159, 67), rgba(0, 0, 0, 0) 70%), linear-gradient(120deg, rgb(91, 108, 255), rgb(176, 92, 255) 60%, rgb(255, 111, 160));
```

```css
background-image: linear-gradient(90deg, rgb(43, 140, 245) 50%, rgb(233, 242, 255) 50%);
```

```css
background-image: radial-gradient(circle, rgb(255, 59, 48) 0px, rgb(255, 59, 48) 8%, rgba(0, 0, 0, 0) 9%), radial-gradient(circle, rgb(255, 255, 255) 0px, rgb(255, 255, 255) 46%, rgb(30, 140, 240) 48%);
```

```css
background-image: linear-gradient(rgb(111, 240, 122), rgb(31, 191, 58));
```

```css
background-image: linear-gradient(rgb(95, 194, 255), rgb(26, 111, 242));
```

```css
background-image: linear-gradient(135deg, rgb(122, 216, 112) 0px, rgb(122, 216, 112) 45%, rgb(245, 215, 106) 45%, rgb(245, 215, 106) 55%, rgb(159, 215, 255) 55%);
```

```css
background-image: radial-gradient(circle, rgb(255, 255, 255) 0px, rgb(255, 255, 255) 18%, rgba(0, 0, 0, 0) 19%), conic-gradient(rgb(255, 159, 10), rgb(255, 214, 10), rgb(48, 209, 88), rgb(100, 210, 255), rgb(94, 92, 230), rgb(255, 55, 95), rgb(255, 159, 10));
```

```css
background-image: linear-gradient(rgb(255, 106, 136), rgb(249, 50, 79));
```

```css
background-image: radial-gradient(circle, rgb(142, 142, 147) 0px, rgb(142, 142, 147) 22%, rgb(209, 209, 214) 24%, rgb(209, 209, 214) 44%, rgb(142, 142, 147) 46%);
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0), rgba(52, 228, 201, 0.1) 55%, rgba(52, 228, 201, 0.34) 96%, rgba(160, 245, 230, 0.95));
```

```css
background-image: linear-gradient(to top, rgb(80, 240, 149), rgb(242, 226, 102) 55%, rgb(250, 30, 30));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.05));
```

```css
background-image: linear-gradient(160deg, rgba(120, 128, 150, 0.4), rgba(52, 56, 72, 0.5));
```

```css
background-image: linear-gradient(160deg, rgba(100, 108, 136, 0.36), rgba(40, 44, 60, 0.5));
```

```css
background-image: radial-gradient(120% 120% at 30% 0%, rgb(38, 52, 94), rgb(11, 14, 24) 70%);
```

```css
background-image: radial-gradient(90% 70% at 0% 0%, color(srgb 0 0.705882 1 / 0.08), rgba(0, 0, 0, 0) 68%), radial-gradient(100% 80% at 100% 100%, color(srgb 0 0.705882 1 / 0.07), rgba(0, 0, 0, 0) 64%), none;
```

```css
background-image: linear-gradient(160deg, rgb(242, 106, 61), rgb(217, 72, 31));
```

```css
background-image: linear-gradient(rgb(52, 228, 201), rgb(143, 155, 255));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#d5d7dc` | text, border | 4717 |
| `#7b818e` | text, border, background | 2098 |
| `#1f9fdc` | border, background, text | 446 |
| `#22242e` | background | 294 |
| `#5cc43a` | text, border, background | 291 |
| `#e8a33d` | text, border | 185 |
| `#34e4c9` | background, text, border | 118 |
| `#b98cff` | text, border, background | 107 |
| `#f0524f` | text, border | 101 |
| `#00ff88` | text, border, background | 39 |
| `#ff8db2` | text, border | 24 |
| `#db55d3` | background, text, border | 22 |

## Typography

### Font Families

- **Geist** — used for all (483 elements)
- **Instrument Sans** — used for body (1 elements)
- **Ioskeley Mono Term** — used for mono (840 elements)

### Type System

- **Scale ratio** — irregular (108 distinct sizes, no modular ratio fits)
- **Measure** — ~78 characters per line (wide)
- **Fluid type** — 7 clamp/viewport font sizes, 15px → 94px

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `display` | 112px / 7rem | 500 | 100.8px | -5.04px |
| `h1` | 80.64px / 5.04rem | 500 | 78.2208px | -4.032px |
| `h2` | 42.24px / 2.64rem | 500 | 44.7744px | -1.4784px |
| `title-1` | 30.08px / 1.88rem | 500 | 29.4784px | -1.504px |
| `h4` | 28.672px / 1.792rem | 650 | 34.4064px | -0.57344px |
| `title-2` | 25.6px / 1.6rem | 400 | 40.96px | normal |
| `title-3` | 24.32px / 1.52rem | 500 | 38.912px | -0.4864px |
| `title-4` | 22px / 1.375rem | 600 | 35.2px | -0.22px |
| `title-5` | 19.84px / 1.24rem | 400 | 31.744px | normal |
| `title-6` | 19px / 1.1875rem | 600 | 30.4px | -0.38px |
| `title-7` | 18.56px / 1.16rem | 500 | 25.056px | normal |
| `title-8` | 18px / 1.125rem | 600 | 28.8px | -0.36px |
| `h5` | 17.4899px / 1.0931rem | 600 | 22.7369px | normal |
| `title-9` | 16.896px / 1.056rem | 600 | 21.9648px | -0.270336px |
| `title-10` | 16px / 1rem | 400 | normal | normal |

### Fluid Declarations

```css
.tn-hero-title { font-size: clamp(44px, 6.3vw, 94px); }
.tn-outro-title { font-size: clamp(34px, 4.4vw, 64px); }
.about h1, .blog-index h1, .post-header h1 { font-size: clamp(32px, 5vw, 52px); }
.tn-scene-title { font-size: clamp(30px, 3.3vw, 46px); }
.tn-hero-lede { font-size: clamp(16px, 1.25vw, 19px); }
.tn-outro-lede { font-size: clamp(15px, 1.15vw, 18px); }
.tn-scene-lede { font-size: clamp(15px, 1.1vw, 17px); }
```

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 112px | 7rem | 500 | 100.8px | -5.04px | span |
| 80.64px | 5.04rem | 500 | 78.2208px | -4.032px | h1, span, em |
| 42.24px | 2.64rem | 500 | 44.7744px | -1.4784px | h2, em |
| 30.08px | 1.88rem | 500 | 29.4784px | -1.504px | div, span, em |
| 28.672px | 1.792rem | 650 | 34.4064px | -0.57344px | h4 |
| 25.6px | 1.6rem | 400 | 40.96px | normal | span, kbd |
| 24.32px | 1.52rem | 500 | 38.912px | -0.4864px | b |
| 22px | 1.375rem | 600 | 35.2px | -0.22px | a, svg, circle, path |
| 19.84px | 1.24rem | 400 | 31.744px | normal | div, span, b |
| 19px | 1.1875rem | 600 | 30.4px | -0.38px | a, svg, defs, mask |
| 18.56px | 1.16rem | 500 | 25.056px | normal | p |
| 18px | 1.125rem | 600 | 28.8px | -0.36px | a, svg, path, span |
| 17.4899px | 1.0931rem | 600 | 22.7369px | normal | h5 |
| 16.896px | 1.056rem | 600 | 21.9648px | -0.270336px | h4 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |

### Heading Scale

```css
h1 { font-size: 80.64px; font-weight: 500; line-height: 78.2208px; }
h2 { font-size: 42.24px; font-weight: 500; line-height: 44.7744px; }
h4 { font-size: 28.672px; font-weight: 650; line-height: 34.4064px; }
h5 { font-size: 17.4899px; font-weight: 600; line-height: 22.7369px; }
h4 { font-size: 16.896px; font-weight: 600; line-height: 21.9648px; }
```

### Body Text

```css
body { font-size: 10.24px; font-weight: 400; line-height: 16.384px; }
```

### Font Weights in Use

`400` (3418x), `600` (224x), `500` (201x), `550` (4x), `700` (3x), `650` (1x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-3 | 3px | 0.1875rem |
| spacing-4 | 4px | 0.25rem |
| spacing-5 | 5px | 0.3125rem |
| spacing-6 | 6px | 0.375rem |
| spacing-7 | 7px | 0.4375rem |
| spacing-8 | 8px | 0.5rem |
| spacing-9 | 9px | 0.5625rem |
| spacing-10 | 10px | 0.625rem |
| spacing-11 | 11px | 0.6875rem |
| spacing-12 | 12px | 0.75rem |
| spacing-13 | 13px | 0.8125rem |
| spacing-14 | 14px | 0.875rem |
| spacing-15 | 15px | 0.9375rem |
| spacing-17 | 17px | 1.0625rem |
| spacing-18 | 18px | 1.125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 152 |
| sm | 4px | 87 |
| md | 7px | 33 |
| md | 10px | 49 |
| lg | 13px | 20 |
| xl | 18px | 2 |
| xl | 22px | 1 |
| full | 27px | 1 |
| full | 32px | 1 |
| full | 50px | 195 |
| full | 999px | 55 |
| full | 12787px | 2 |

## Elevation

7 levels from 105 raw shadows · neutral tint

**xs** — blur 0px, y 0.768px, used 31×
```css
box-shadow: rgba(0, 0, 0, 0.55) 0px 0.768px 0px 0px;
```

**sm** — blur 6.4px, y 0px, used 1×
```css
box-shadow: rgba(255, 255, 255, 0.6) 0px 0px 6.4px 0px;
```

**md** — blur 12.8px, y 3.84px, used 2×
```css
box-shadow: rgba(0, 0, 0, 0.45) 0px 3.84px 12.8px 0px;
```

**lg** — blur 18.5295px, y 9.26476px, used 1× · 2 layers
```css
box-shadow: rgba(255, 255, 255, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.8) 0px 9.26476px 18.5295px -6.94857px;
```

**xl** — blur 28.16px, y 11.264px, used 1× · 2 layers
```css
box-shadow: rgba(52, 228, 201, 0.35) 0px 0px 0px 1px, rgba(0, 0, 0, 0.8) 0px 11.264px 28.16px -8.448px;
```

**2xl** — blur 41.2038px, y 19.0171px, used 3× · 2 layers
```css
box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px, rgba(0, 0, 0, 0.9) 0px 19.0171px 41.2038px -12.6781px;
```

**3xl** — blur 53.3333px, y 26.6667px, used 2× · 2 layers
```css
box-shadow: rgba(255, 255, 255, 0.16) 0px 0px 0px 1px, rgba(0, 0, 0, 0.85) 0px 26.6667px 53.3333px -16px;
```

## Inset Shadows

```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 0.768px inset;
```

```css
box-shadow: rgba(27, 166, 224, 0.5) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.035) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.07) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 0.731429px inset;
```

```css
box-shadow: rgb(166, 126, 245) 0px 0px 0px 1.46286px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.12) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.16) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.08) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 0.50688px inset;
```

```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 0.55296px inset;
```

```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 0.384px inset;
```

```css
box-shadow: rgba(255, 164, 72, 0.3) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(52, 228, 201, 0.32) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(52, 228, 201, 0.3) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgb(27, 166, 224) 0px 0px 0px 1.29024px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.3) 0px 0px 0px 1.29024px inset;
```

```css
box-shadow: rgb(218, 221, 227) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(27, 166, 224, 0.7) 0px 0px 0px 1px inset;
```

```css
box-shadow: color(srgb 0.72549 0.54902 1 / 0.26) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(245, 177, 61, 0.3) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.06) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(27, 166, 224, 0.22) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.28) 0px 0px 0px 1.408px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.35) 0px 0px 0px 0.64px inset;
```

```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 0.64px inset;
```

```css
box-shadow: color(srgb 0 0.705882 1 / 0.5) 0px 0px 0px 1px inset;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.15) 0px 0px 0px 1px inset;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.1) 0px 0px 0px 1px inset;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.15) 0px 0px 0px 1px inset, color(srgb 0 0.705882 1 / 0.3) 0px 0px 0px 1.57248px;
```

```css
box-shadow: rgb(0, 180, 255) 0px 0px 0px 1.536px inset, color(srgb 0 0.705882 1 / 0.16) 0px 0px 0px 3.2px;
```

```css
box-shadow: rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.05) 0px -1px 0px 0px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.1) 0px -1px 0px 0px inset;
```

```css
box-shadow: color(srgb 0.72549 0.54902 1 / 0.3) 1px 0px 0px 0px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.07) 0px 1px 0px 0px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.05) 0px 1px 0px 0px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.06) 0px -1px 0px 0px inset;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.06) 0px -1px 0px 0px inset;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.1) -1px 0px 0px 0px inset;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.06) 0px 1px 0px 0px inset;
```

```css
box-shadow: rgb(27, 166, 224) 1.84648px 0px 0px 0px inset;
```

```css
box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.5) 0px 3.072px 0px 0px;
```

```css
box-shadow: rgba(255, 255, 255, 0.2) 0px 1px 0px 0px inset, rgba(27, 166, 224, 0.35) 0px 1px 3px 0px;
```

```css
box-shadow: rgba(255, 255, 255, 0.22) 0px 0px 0px 0.512px inset, rgba(0, 0, 0, 0.3) 0px 2.56px 7.68px 0px;
```

```css
box-shadow: rgba(0, 0, 0, 0.55) 0px 0px 0px 0.512px, rgba(255, 255, 255, 0.12) 0px 0px 0px 0.512px inset, rgba(0, 0, 0, 0.5) 0px 3.84px 11.52px 0px;
```

```css
box-shadow: rgba(255, 255, 255, 0.16) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.7) 0px 5.33333px 10.6667px -4.26667px;
```

```css
box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.7) 0px 6.09524px 12.1905px -4.87619px;
```

```css
box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.7) 0px 6.4px 12.8px -5.12px;
```

```css
box-shadow: rgba(255, 255, 255, 0.16) 0px 1px 0px 0px inset, rgba(255, 255, 255, 0.1) 0px -1px 0px 0px inset, rgba(143, 155, 255, 0.3) 0px 0px 19.5048px -4.87619px;
```

```css
box-shadow: rgba(255, 122, 133, 0.55) 0px 0px 0px 1px inset, rgba(255, 122, 133, 0.55) 0px 0px 19.5048px -2.4381px;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.6) 0px 7.68px 20.48px -7.68px;
```

```css
box-shadow: rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.7) 0px -15.36px 25.6px -12.8px;
```

```css
box-shadow: rgba(52, 228, 201, 0.35) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.8) 0px 12.8px 30.72px -7.68px;
```

```css
box-shadow: rgba(255, 255, 255, 0.22) 0px 0px 0px 1px inset, rgba(52, 228, 201, 0.6) 0px 12px 32px -12px;
```

```css
box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px, rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.85) 0px 12.8px 32px -8.53333px;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.75) 0px 15.8269px 39.5674px -7.91347px;
```

```css
box-shadow: rgba(255, 255, 255, 0.16) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.8) 0px 19.2px 38.4px -12.8px;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.6) -19.2px 0px 38.4px -12.8px;
```

```css
box-shadow: rgba(255, 255, 255, 0.1) 0px 0px 0px 1px, rgba(255, 255, 255, 0.05) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 21.9429px 48.7619px -12.1905px;
```

```css
box-shadow: rgba(255, 255, 255, 0.1) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(52, 228, 201, 0.3) 0px 0px 36.5714px -12.1905px, rgba(0, 0, 0, 0.85) 0px 24.381px 48.7619px -12.1905px;
```

```css
box-shadow: color(srgb 0.898039 0.898039 0.905882 / 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.75) 0px 25.6px 51.2px -12.8px;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px, rgba(255, 255, 255, 0.05) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 24px 60px -24px;
```

```css
box-shadow: rgba(255, 255, 255, 0.3) 0px 0px 0px 0.768px inset, rgba(0, 0, 0, 0.9) 0px 30.72px 57.6px -12.8px;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 27.648px 64.512px -13.824px;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 32px 74.6667px -16px;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 36.5714px 85.3333px -18.2857px;
```

```css
box-shadow: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 38.4px 89.6px -19.2px;
```

## CSS Custom Properties

### Colors

```css
--st-bg: #000000;
--st-border-subtle: rgba(255, 255, 255, .06);
--st-border-default: rgba(255, 255, 255, .09);
--st-border-strong: rgba(255, 255, 255, .14);
--st-border-heavy: rgba(255, 255, 255, .22);
--st-text-primary: #ededed;
--st-text-secondary: #a1a1a1;
--st-signal-muted: var(--st-signal-400);
--st-success-muted: var(--st-success-400);
--st-warning-muted: var(--st-warning-400);
--st-danger-muted: var(--st-danger-400);
--st-radius-card: 12px;
--st-on-accent: #000000;
--yr-muted: rgb(156, 163, 176);
--st-accent: rgb(68, 207, 255);
--st-accent-muted: color-mix(in oklab, rgb(68, 207, 255) 22%, #000000);
--yr-accent: rgb(0, 180, 255);
--st-focus-ring: 0 0 0 1px rgb(68, 207, 255), 0 0 0 4px color-mix(in oklab, rgb(68, 207, 255) 20%, transparent);
--st-accent-hover: color-mix(in oklab, rgb(68, 207, 255) 78%, #ffffff);
--st-accent-active: color-mix(in oklab, rgb(68, 207, 255) 80%, #000000);
--st-accent-subtle: color-mix(in oklab, rgb(68, 207, 255) 10%, transparent);
```

### Spacing

```css
--st-space-1: 4px;
--st-space-2: 8px;
--st-space-3: 12px;
--st-space-4: 16px;
--st-space-5: 24px;
--st-space-6: 32px;
--st-space-7: 48px;
--st-space-8: 64px;
--st-space-9: 96px;
--st-space-10: 160px;
```

### Typography

```css
--st-text-tertiary: #757575;
--st-text-disabled: #4f4f4f;
--st-font-sans: "Geist", "Geist Variable", ui-sans-serif, system-ui, -apple-system, sans-serif;
--st-font-mono: "Ioskeley Mono Term", ui-monospace, monospace;
--st-text-xs: 12px;
--st-text-sm: 13px;
--st-text-ui: 14px;
--st-text-base: 15px;
--st-text-lg: 18px;
--st-text-xl: 24px;
--st-text-2xl: 32px;
--st-text-3xl: 40px;
--st-text-display: 56px;
--st-tracking-lg: -.02em;
--st-tracking-xl: -.035em;
--st-tracking-2xl: -.045em;
--st-tracking-display: -.05em;
--st-font-sketch: "Excalifont", "Twemoji Mozilla", "Segoe Print", "Comic Sans MS", cursive;
```

### Shadows

```css
--st-shadow-1: 0 1px 2px rgba(0, 0, 0, .5), 0 12px 32px -18px rgba(0, 0, 0, .9);
--st-shadow-2: 0 0 0 1px rgba(255, 255, 255, .1), inset 0 1px 0 rgba(255, 255, 255, .06), 0 24px 60px -12px rgba(0, 0, 0, .8);
--st-shadow-3: 0 0 0 1px rgba(255, 255, 255, .11), inset 0 1px 0 rgba(255, 255, 255, .07), 0 40px 100px -20px rgba(0, 0, 0, .9), 0 0 120px -40px color-mix(in oklab, rgb(68, 207, 255) 35%, transparent);
```

### Radii

```css
--st-radius-chip: 6px;
--st-radius-control: 8px;
--st-radius-modal: 16px;
--st-radius-panel: 16px;
--st-radius-pill: 999px;
```

### Other

```css
--st-app-a: #44cfff;
--st-app-b: #3b6cff;
--st-surface-1: #0a0a0a;
--st-surface-2: #0f0f10;
--st-surface-3: #19191b;
--st-glass: rgba(18, 18, 20, .56);
--st-glass-strong: rgba(20, 20, 22, .78);
--st-blur: blur(18px) saturate(170%);
--st-blur-strong: blur(30px) saturate(180%);
--st-gray-100: rgba(255, 255, 255, .06);
--st-gray-200: rgba(255, 255, 255, .09);
--st-gray-300: rgba(255, 255, 255, .13);
--st-gray-400: rgba(255, 255, 255, .14);
--st-gray-500: rgba(255, 255, 255, .24);
--st-gray-600: rgba(255, 255, 255, .51);
--st-gray-700: #8f8f8f;
--st-gray-800: #7d7d7d;
--st-gray-900: #a1a1a1;
--st-gray-1000: #ededed;
--st-cyan-100: rgba(68, 207, 255, .0625);
--st-cyan-200: rgba(68, 207, 255, .125);
--st-cyan-300: rgba(68, 207, 255, .25);
--st-cyan-400: #0c3848;
--st-cyan-500: #165469;
--st-cyan-600: #257a98;
--st-cyan-700: #44cfff;
--st-cyan-800: #75deff;
--st-cyan-900: #8ae3ff;
--st-cyan-1000: #e6faff;
--st-cyan-base: #041d26;
--st-cyan-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%2344cfff'/></svg>");
--st-cyan-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%2344cfff'/><rect x='4' y='4' width='2' height='2' fill='%2344cfff'/></svg>");
--st-cyan-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%2344cfff'/><rect x='4' y='4' width='2' height='2' fill='%2344cfff'/><rect x='4' width='2' height='2' fill='%2344cfff'/><rect y='4' width='2' height='2' fill='%2344cfff'/></svg>");
--st-signal-100: rgba(168, 106, 244, .0625);
--st-signal-200: rgba(168, 106, 244, .125);
--st-signal-300: rgba(168, 106, 244, .25);
--st-signal-400: #2c1844;
--st-signal-500: #422764;
--st-signal-600: #623c91;
--st-signal-700: #a86af4;
--st-signal-800: #b885ff;
--st-signal-900: #c9a4ff;
--st-signal-1000: #f1e8ff;
--st-signal-base: #150924;
--st-signal-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23a86af4'/></svg>");
--st-signal-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23a86af4'/><rect x='4' y='4' width='2' height='2' fill='%23a86af4'/></svg>");
--st-signal-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23a86af4'/><rect x='4' y='4' width='2' height='2' fill='%23a86af4'/><rect x='4' width='2' height='2' fill='%23a86af4'/><rect y='4' width='2' height='2' fill='%23a86af4'/></svg>");
--st-success-100: rgba(74, 222, 128, .0625);
--st-success-200: rgba(74, 222, 128, .125);
--st-success-300: rgba(74, 222, 128, .25);
--st-success-400: #0e3d1f;
--st-success-500: #195a31;
--st-success-600: #28844a;
--st-success-700: #4ade80;
--st-success-800: #6fe79a;
--st-success-900: #8df0b0;
--st-success-1000: #e6fbee;
--st-success-base: #04200e;
--st-success-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%234ade80'/></svg>");
--st-success-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%234ade80'/><rect x='4' y='4' width='2' height='2' fill='%234ade80'/></svg>");
--st-success-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%234ade80'/><rect x='4' y='4' width='2' height='2' fill='%234ade80'/><rect x='4' width='2' height='2' fill='%234ade80'/><rect y='4' width='2' height='2' fill='%234ade80'/></svg>");
--st-warning-100: rgba(245, 176, 74, .0625);
--st-warning-200: rgba(245, 176, 74, .125);
--st-warning-300: rgba(245, 176, 74, .25);
--st-warning-400: #442e0e;
--st-warning-500: #644619;
--st-warning-600: #926728;
--st-warning-700: #f5b04a;
--st-warning-800: #f8c070;
--st-warning-900: #fbd08f;
--st-warning-1000: #fff4e0;
--st-warning-base: #241704;
--st-warning-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f5b04a'/></svg>");
--st-warning-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f5b04a'/><rect x='4' y='4' width='2' height='2' fill='%23f5b04a'/></svg>");
--st-warning-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f5b04a'/><rect x='4' y='4' width='2' height='2' fill='%23f5b04a'/><rect x='4' width='2' height='2' fill='%23f5b04a'/><rect y='4' width='2' height='2' fill='%23f5b04a'/></svg>");
--st-danger-100: rgba(244, 100, 74, .0625);
--st-danger-200: rgba(244, 100, 74, .125);
--st-danger-300: rgba(244, 100, 74, .25);
--st-danger-400: #44160e;
--st-danger-500: #642419;
--st-danger-600: #913828;
--st-danger-700: #f4644a;
--st-danger-800: #f7836e;
--st-danger-900: #fa9e8d;
--st-danger-1000: #ffeae5;
--st-danger-base: #240804;
--st-danger-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f4644a'/></svg>");
--st-danger-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f4644a'/><rect x='4' y='4' width='2' height='2' fill='%23f4644a'/></svg>");
--st-danger-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f4644a'/><rect x='4' y='4' width='2' height='2' fill='%23f4644a'/><rect x='4' width='2' height='2' fill='%23f4644a'/><rect y='4' width='2' height='2' fill='%23f4644a'/></svg>");
--st-signal: var(--st-signal-700);
--st-success: var(--st-success-700);
--st-warning: var(--st-warning-700);
--st-danger: var(--st-danger-700);
--st-topbar-h: 56px;
--st-sidebar-w: 244px;
--st-ease: cubic-bezier(.2, .7, .2, 1);
--st-ease-out: cubic-bezier(.16, 1, .3, 1);
--st-ease-in-out: cubic-bezier(.77, 0, .175, 1);
--st-ease-drawer: cubic-bezier(.32, .72, 0, 1);
--st-dur-press: .12s;
--st-dur-hover: .16s;
--st-dur-pop: .18s;
--st-dur-modal: .22s;
--st-dur-sheet: .4s;
--st-stagger: 45ms;
--st-dither-cyan: conic-gradient(rgba(68, 207, 255, .25) 90deg, transparent 90deg 180deg, rgba(68, 207, 255, .25) 180deg 270deg, transparent 270deg);
--st-dither-cyan-strong: conic-gradient(rgba(68, 207, 255, .6) 90deg, transparent 90deg 180deg, rgba(68, 207, 255, .6) 180deg 270deg, transparent 270deg);
--tn-sp-ms: 0;
--yr-blue: rgb(0, 180, 255);
--yr-page: rgb(11, 14, 22);
--yr-magenta: rgb(219, 85, 211);
--st-app-gradient: linear-gradient(135deg, rgb(68, 207, 255), rgb(59, 108, 255));
--st-my: -999px;
--tn-sp-t: 0;
--st-app-a-10: color-mix(in oklab, rgb(68, 207, 255) 10%, transparent);
--st-angle: 0deg;
--yr-green: rgb(0, 255, 136);
--yr-red: rgb(255, 71, 87);
--yr-panel: rgb(21, 24, 32);
--st-app-a-20: color-mix(in oklab, rgb(68, 207, 255) 20%, transparent);
--yr-cyan: rgb(0, 130, 179);
--yr-wash: rgb(0, 180, 255);
--st-mx: -999px;
--yr-ink2: rgb(171, 172, 176);
--yr-gray: rgb(107, 114, 128);
--st-app-a-35: color-mix(in oklab, rgb(68, 207, 255) 35%, transparent);
--yr-dim: rgb(107, 114, 128);
--yr-ink: rgb(229, 229, 231);
--yr-yellow: rgb(255, 179, 71);
--st-app-b-25: color-mix(in oklab, rgb(59, 108, 255) 25%, transparent);
```

### Dependencies

```css
0: --st-signal-700;
0: --st-signal-400;
0: --st-success-700;
0: --st-success-400;
0: --st-warning-700;
0: --st-warning-400;
0: --st-danger-700;
0: --st-danger-400;
```

### Semantic

```css
--st-success-100: rgba(74, 222, 128, .0625);
--st-success-200: rgba(74, 222, 128, .125);
--st-success-300: rgba(74, 222, 128, .25);
--st-success-400: #0e3d1f;
--st-success-500: #195a31;
--st-success-600: #28844a;
--st-success-700: #4ade80;
--st-success-800: #6fe79a;
--st-success-900: #8df0b0;
--st-success-1000: #e6fbee;
--st-success-base: #04200e;
--st-success-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%234ade80'/></svg>");
--st-success-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%234ade80'/><rect x='4' y='4' width='2' height='2' fill='%234ade80'/></svg>");
--st-success-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%234ade80'/><rect x='4' y='4' width='2' height='2' fill='%234ade80'/><rect x='4' width='2' height='2' fill='%234ade80'/><rect y='4' width='2' height='2' fill='%234ade80'/></svg>");
--st-success: var(--st-success-700);
--st-success-muted: var(--st-success-400);
--yr-green: rgb(0, 255, 136);
--st-warning-100: rgba(245, 176, 74, .0625);
--st-warning-200: rgba(245, 176, 74, .125);
--st-warning-300: rgba(245, 176, 74, .25);
--st-warning-400: #442e0e;
--st-warning-500: #644619;
--st-warning-600: #926728;
--st-warning-700: #f5b04a;
--st-warning-800: #f8c070;
--st-warning-900: #fbd08f;
--st-warning-1000: #fff4e0;
--st-warning-base: #241704;
--st-warning-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f5b04a'/></svg>");
--st-warning-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f5b04a'/><rect x='4' y='4' width='2' height='2' fill='%23f5b04a'/></svg>");
--st-warning-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f5b04a'/><rect x='4' y='4' width='2' height='2' fill='%23f5b04a'/><rect x='4' width='2' height='2' fill='%23f5b04a'/><rect y='4' width='2' height='2' fill='%23f5b04a'/></svg>");
--st-warning: var(--st-warning-700);
--st-warning-muted: var(--st-warning-400);
--yr-yellow: rgb(255, 179, 71);
--st-danger-100: rgba(244, 100, 74, .0625);
--st-danger-200: rgba(244, 100, 74, .125);
--st-danger-300: rgba(244, 100, 74, .25);
--st-danger-400: #44160e;
--st-danger-500: #642419;
--st-danger-600: #913828;
--st-danger-700: #f4644a;
--st-danger-800: #f7836e;
--st-danger-900: #fa9e8d;
--st-danger-1000: #ffeae5;
--st-danger-base: #240804;
--st-danger-tile-100: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f4644a'/></svg>");
--st-danger-tile-200: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f4644a'/><rect x='4' y='4' width='2' height='2' fill='%23f4644a'/></svg>");
--st-danger-tile-300: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><rect width='2' height='2' fill='%23f4644a'/><rect x='4' y='4' width='2' height='2' fill='%23f4644a'/><rect x='4' width='2' height='2' fill='%23f4644a'/><rect y='4' width='2' height='2' fill='%23f4644a'/></svg>");
--st-danger: var(--st-danger-700);
--st-danger-muted: var(--st-danger-400);
--yr-red: rgb(255, 71, 87);
--yr-blue: rgb(0, 180, 255);
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| sm | 640px | max-width |
| 860px | 860px | max-width |
| 900px | 900px | max-width |
| 1100px | 1100px | max-width |
| xl | 1264px | max-width |
| xl | 1265px | min-width |
| 1360px | 1360px | max-width |

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.2, 0.7, 0.2, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.55, 0, 0.78, 0.2)`, `linear`, `cubic-bezier(0.5, 0, 0.18, 1)`, `cubic-bezier(0.45, 0, 0.25, 1)`, `cubic-bezier(0.3, 0, 0.1, 1)`, `cubic-bezier(0.22, 1, 0.36, 1)`

**Durations:** `0.8s`, `0.16s`, `0.12s`, `0.22s`, `0.44s`, `0.32s`, `0.09s`, `0.3s`, `0.26s`, `0.52s`, `0.36s`, `0.2s`, `0.88s`, `0.28s`, `0.95s`, `0.11s`, `0.9s`, `1.1s`, `0.07s`, `0.14s`, `0.24s`, `0.563s`, `0.4s`, `0.18s`, `0.6s`, `0.42s`, `0.7s`, `0.887s`, `0.1s`, `0.48s`, `0.38s`, `0.06s`, `0.155s`, `0.25s`, `0.345s`, `0.535s`, `0.56s`, `0.64s`, `0.45s`, `0.5s`, `0.15s`

### Common Transitions

```css
transition: --st-app-a 0.8s cubic-bezier(0.2, 0.7, 0.2, 1), --st-app-b 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
transition: all;
transition: color 0.16s cubic-bezier(0.2, 0.7, 0.2, 1);
transition: transform 0.12s cubic-bezier(0.2, 0.7, 0.2, 1), background-color 0.16s cubic-bezier(0.2, 0.7, 0.2, 1), border-color 0.16s cubic-bezier(0.2, 0.7, 0.2, 1), box-shadow 0.16s cubic-bezier(0.2, 0.7, 0.2, 1);
transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
transition: transform 0.44s cubic-bezier(0.55, 0, 0.78, 0.2), opacity 0.32s cubic-bezier(0.2, 0.7, 0.2, 1) 0.09s, filter 0.32s cubic-bezier(0.2, 0.7, 0.2, 1);
transition: box-shadow 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
transition: opacity 0.26s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.52s linear(0 0%, 0.042 2.85714%, 0.1462 5.71429%, 0.2846 8.57143%, 0.4353 11.4286%, 0.5825 14.2857%, 0.7158 17.1429%, 0.829 20%, 0.9197 22.8571%, 0.9877 25.7143%, 1.0351 28.5714%, 1.0646 31.4286%, 1.0796 34.2857%, 1.0835 37.1429%, 1.0796 40%, 1.0707 42.8571%, 1.059 45.7143%, 1.0464 48.5714%, 1.0341 51.4286%, 1.0231 54.2857%, 1.0138 57.1429%, 1.0063 60%, 1.0007 62.8571%, 0.9969 65.7143%, 0.9945 68.5714%, 0.9933 71.4286%, 0.993 74.2857%, 0.9934 77.1429%, 0.9942 80%, 0.9951 82.8571%, 0.9962 85.7143%, 0.9972 88.5714%, 0.9981 91.4286%, 0.9989 94.2857%, 0.9995 97.1429%, 1 100%);
transition: opacity 0.36s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s, transform 0.88s linear(0 0%, 0.042 2.85714%, 0.1462 5.71429%, 0.2846 8.57143%, 0.4353 11.4286%, 0.5825 14.2857%, 0.7158 17.1429%, 0.829 20%, 0.9197 22.8571%, 0.9877 25.7143%, 1.0351 28.5714%, 1.0646 31.4286%, 1.0796 34.2857%, 1.0835 37.1429%, 1.0796 40%, 1.0707 42.8571%, 1.059 45.7143%, 1.0464 48.5714%, 1.0341 51.4286%, 1.0231 54.2857%, 1.0138 57.1429%, 1.0063 60%, 1.0007 62.8571%, 0.9969 65.7143%, 0.9945 68.5714%, 0.9933 71.4286%, 0.993 74.2857%, 0.9934 77.1429%, 0.9942 80%, 0.9951 82.8571%, 0.9962 85.7143%, 0.9972 88.5714%, 0.9981 91.4286%, 0.9989 94.2857%, 0.9995 97.1429%, 1 100%) 0.2s;
transition: opacity 0.28s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.52s cubic-bezier(0.16, 1, 0.3, 1);
```

### Keyframe Animations

**st-rise**
```css
@keyframes st-rise {
  0% { filter: blur(4px); opacity: 0; transform: translateY(10px); }
  100% { filter: none; opacity: 1; transform: none; }
}
```

**st-beam-fall**
```css
@keyframes st-beam-fall {
  0% { transform: translateY(0px); }
  100% { transform: translateY(620px); }
}
```

**st-beam-sweep**
```css
@keyframes st-beam-sweep {
  0% { transform: translate(0px); }
  100% { transform: translate(1500px); }
}
```

**st-pop-in**
```css
@keyframes st-pop-in {
  0% { opacity: 0; transform: scale(0.97) translateY(-4px); }
}
```

**st-ping**
```css
@keyframes st-ping {
  0% { opacity: 0.7; transform: scale(1); }
  80%, 100% { opacity: 0; transform: scale(3); }
}
```

**st-breathe**
```css
@keyframes st-breathe {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
```

**st-cmdk-sweep**
```css
@keyframes st-cmdk-sweep {
  0% { transform: translate(-100%); }
  100% { transform: translate(250%); }
}
```

**tn-mark-blink**
```css
@keyframes tn-mark-blink {
  50% { opacity: 0; }
}
```

**tn-db-hold**
```css
@keyframes tn-db-hold {
  0%, 100% { opacity: 1; }
}
```

**tn-db-hide**
```css
@keyframes tn-db-hide {
  0%, 100% { opacity: 0; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (5 instances)

```css
.buttons {
  background-color: rgba(10, 11, 18, 0.45);
  color: rgb(245, 246, 248);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 18px;
  border-radius: 999px;
}
```

### Cards (82 instances)

```css
.cards {
  background-color: rgb(21, 24, 32);
  border-radius: 10.24px;
  box-shadow: rgba(255, 255, 255, 0.035) 0px 0px 0px 1px inset;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (21 instances)

```css
.links {
  color: rgb(123, 129, 142);
  font-size: 11px;
  font-weight: 400;
}
```

### Navigation (14 instances)

```css
.navigation {
  color: rgb(95, 100, 110);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (1 instances)

```css
.footer {
  color: rgb(245, 246, 248);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Dropdowns (1 instances)

```css
.dropdowns {
  background-color: rgba(10, 12, 24, 0.38);
  border-radius: 0px;
  border-color: rgb(200, 202, 208);
  padding-top: 0px;
}
```

### Tables (1 instances)

```css
.tables {
  border-color: rgb(200, 202, 208);
  cell-style: [object Object];
}
```

### Badges (59 instances)

```css
.badges {
  background-color: rgba(255, 255, 255, 0.07);
  color: rgb(123, 129, 142);
  font-size: 10.24px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 999px;
}
```

### Tabs (27 instances)

```css
.tabs {
  background-color: rgba(255, 255, 255, 0.075);
  color: rgb(151, 156, 167);
  font-size: 13.44px;
  font-weight: 400;
  padding-top: 5.6448px;
  padding-right: 11.424px;
  border-color: rgb(151, 156, 167);
  border-radius: 8.3328px;
}
```

### ProgressBars (1 instances)

```css
.progressBars {
  color: rgb(245, 246, 248);
  border-radius: 0px;
  font-size: 16px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Card — 4 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 246, 248);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(245, 246, 248);
  font-size: 12.1905px;
  font-weight: 400;
```

**Variant 2** (3 instances)

```css
  background: rgb(23, 26, 33);
  color: rgb(200, 202, 208);
  padding: 0px 0px 0px 0px;
  border-radius: 10.24px;
  border: 0px none rgb(200, 202, 208);
  font-size: 12.8px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 246, 248);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(245, 246, 248);
  font-size: 12.1905px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(123, 129, 142);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(123, 129, 142);
  font-size: 8.77714px;
  font-weight: 400;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgb(18, 21, 28);
  color: rgb(200, 202, 208);
  padding: 6.4px 5.12px 6.4px 5.12px;
  border-radius: 8.32px;
  border: 0px none rgb(200, 202, 208);
  font-size: 12.8px;
  font-weight: 400;
```

## Layout System

**162 grid containers** and **709 flex containers** detected.

### The System

- **Content column** — 720px wide
  - Width ladder: 720px · 860px
- **Column system** — 2 columns
- **Section rhythm** — 104px vertical padding (ladder: 22px · 80px · 104px · 128px · 176px)
- **Gap scale** — 12px · 14px · 17.92px · 22px
- **Fluid layout** — 12 clamp/viewport declarations

```css
.st-shell-sidebar { width: min(280px, 86vw); }
.st-section-rule { width: 100vw; }
.st-popover { max-width: calc(-16px + 100vw); }
.st-modal { width: min(560px, -48px + 100vw); }
.st-sheet { max-width: calc(-16px + 100vw); }
.st-cmdk { width: min(640px, -48px + 100vw); }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 860px | 0px |
| 720px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 113x |
| 3-column | 16x |
| 2-column | 15x |
| 5-column | 11x |
| 4-column | 6x |

### Grid Templates

```css
grid-template-columns: 501.453px 501.453px;
gap: 7.04px;
grid-template-columns: 1024px;
gap: 17.92px;
grid-template-columns: 409.594px 593.312px;
gap: 7.04px;
grid-template-columns: 331.953px 331.953px 331.969px;
gap: 7.04px;
grid-template-columns: 609.516px 158.469px 256.016px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 637x |
| column/nowrap | 60x |
| row/wrap | 12x |

**Gap values:** `0px 14.336px`, `1.28px`, `1.4336px`, `1.632px`, `1.792px`, `1.8432px`, `1.92px`, `2px`, `2.176px`, `2.464px`, `2.5344px`, `2.56px`, `2.6752px`, `2.7648px`, `2.90304px`, `3.024px`, `3.14496px`, `3.2px`, `3.264px`, `3.456px`, `3.52px`, `3.584px`, `3.65714px`, `3.808px`, `3.83201px`, `3.84px`, `3.8528px`, `3.9424px`, `3.99168px`, `4.096px`, `4.18038px`, `4.26667px`, `4.35456px`, `4.38857px`, `4.4032px`, `4.48px`, `4.5056px`, `4.56192px`, `4.5696px`, `4.608px`, `4.6464px`, `4.7104px`, `4.7232px`, `4.8384px`, `4.896px`, `4.97664px`, `4.99323px`, `5.04px`, `5.0688px`, `5.12px`, `5.184px`, `5.2224px`, `5.23776px`, `5.32224px`, `5.376px`, `5.472px`, `5.48571px 7.31429px`, `5.5296px`, `5.632px`, `5.71392px`, `5.76px`, `5.80608px`, `5.86667px`, `5.8752px`, `5.94432px`, `6px`, `6.03429px`, `6.048px`, `6.08px`, `6.09524px`, `6.2976px`, `6.336px`, `6.33905px`, `6.4px`, `6.58286px`, `6.61333px`, `6.688px`, `6.70476px`, `6.72914px`, `6.912px`, `7.04px`, `7.1808px`, `7.296px`, `7.36px`, `7.46667px`, `7.5264px`, `7.5581px`, `7.68px`, `7.8848px`, `7.936px`, `8px`, `8.3968px`, `8.448px`, `8.53333px`, `8.55771px`, `8.58667px`, `8.96px`, `9px`, `9.23238px`, `9.32571px`, `9.6px`, `9.7152px`, `9.75238px`, `10px`, `10.24px`, `10.3219px`, `10.5984px`, `11.3152px`, `11.52px`, `11.552px`, `12px`, `12px 20px`, `12.16px`, `12.2667px`, `12.768px`, `12.8px`, `14px 36px`, `14.019px`, `14.08px`, `14.72px`, `14.88px`, `16px`, `17.92px`, `22px 28px`, `22px`

## Interaction States

### Button States

**"Join the waitlist"**
```css
/* Hover */
background-color: rgba(10, 11, 18, 0.45) → rgba(182, 182, 184, 0.094);
border-color: rgba(255, 255, 255, 0.16) → rgba(255, 255, 255, 0.294);
```
```css
/* Focus */
background-color: rgba(10, 11, 18, 0.45) → rgba(255, 255, 255, 0.07);
border-color: rgba(255, 255, 255, 0.16) → rgba(255, 255, 255, 0.3);
outline: 3px none rgb(245, 246, 248) → 2px solid rgb(52, 228, 201);
```

**"Join the waitlist"**
```css
/* Hover */
box-shadow: rgba(255, 255, 255, 0.22) 0px 0px 0px 1px inset, rgba(52, 228, 201, 0.6) 0px 12px 32px -12px → rgba(255, 255, 255, 0.345) 0px 0px 0px 1px inset, rgba(52, 228, 201, 0.745) 0px 13.934px 39.7359px -10.066px;
```
```css
/* Focus */
box-shadow: rgba(255, 255, 255, 0.22) 0px 0px 0px 1px inset, rgba(52, 228, 201, 0.6) 0px 12px 32px -12px → rgba(255, 255, 255, 0.35) 0px 0px 0px 1px inset, rgba(52, 228, 201, 0.75) 0px 14px 40px -10px;
outline: 3px none rgb(4, 19, 24) → 2px solid rgb(52, 228, 201);
```

**"See it work"**
```css
/* Hover */
background-color: rgba(10, 11, 18, 0.45) → rgba(182, 182, 184, 0.094);
border-color: rgba(255, 255, 255, 0.16) → rgba(255, 255, 255, 0.294);
```
```css
/* Focus */
background-color: rgba(10, 11, 18, 0.45) → rgba(255, 255, 255, 0.07);
border-color: rgba(255, 255, 255, 0.16) → rgba(255, 255, 255, 0.3);
outline: 3px none rgb(245, 246, 248) → 2px solid rgb(52, 228, 201);
```

### Link Hover

```css
color: rgb(179, 184, 195) → rgb(244, 245, 247);
border-color: rgb(179, 184, 195) → rgb(244, 245, 247);
outline: 3px none rgb(179, 184, 195) → 3px none rgb(244, 245, 247);
```

## Accessibility (WCAG 2.1)

**Overall Score: 46%** — 38 passing, 45 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#505561` | `#1b1e26` | 2.23:1 | FAIL | span (13x) |
| `#00afff` | `#444444` | 3.98:1 | FAIL | span (8x) |
| `#0087af` | `#444444` | 2.36:1 | FAIL | span (4x) |
| `#ffffff` | `#e0609c` | 3.32:1 | FAIL | span (3x) |
| `#ffffff` | `#3aa7b8` | 2.84:1 | FAIL | span (3x) |
| `#ffffff` | `#8e6cf0` | 3.78:1 | FAIL | span (3x) |
| `#eeeeee` | `#00b4ff` | 2.02:1 | FAIL | span (3x) |
| `#d70000` | `#444444` | 1.8:1 | FAIL | span (2x) |
| `#5f8787` | `#444444` | 2.46:1 | FAIL | span (2x) |
| `#e4e4e4` | `#00b4ff` | 1.84:1 | FAIL | span (2x) |
| `#ffb347` | `#ff4757` | 1.87:1 | FAIL | span (1x) |
| `#ff4757` | `#383b43` | 3.36:1 | FAIL | span (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#d5d7dc` | `#33363e` | 8.39:1 | AAA |
| `#b3b8c3` | `#151820` | 8.92:1 | AAA |
| `#eeeeee` | `#151820` | 15.29:1 | AAA |
| `#5fd700` | `#444444` | 5.2:1 | AA |
| `#d7af00` | `#444444` | 4.65:1 | AA |
| `#383b43` | `#ffb347` | 6.29:1 | AA |
| `#f5f6f8` | `#1d2029` | 15.04:1 | AAA |
| `#d9dbe0` | `#22252b` | 11.09:1 | AAA |
| `#c8cad0` | `#21242c` | 9.47:1 | AAA |
| `#aaaaaa` | `#151820` | 7.64:1 | AAA |

## Design System Score

**Overall: 57/100 (Grade: F)**

| Category | Score |
|----------|-------|
| Color Discipline | 35/100 |
| Typography Consistency | 70/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 50/100 |
| Border Radius Consistency | 65/100 |
| Accessibility | 46/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Good CSS variable tokenization

**Issues:**
- 131 unique colors detected — consider consolidating to a tighter palette
- 108 distinct font sizes — consider a tighter type scale
- 105 unique shadows — consider a 3-level elevation scale (sm/md/lg)
- 45 WCAG contrast failures
- 28 !important rules — prefer specificity over overrides
- 53% of CSS is unused — consider purging
- 6661 duplicate CSS declarations

## Gradients

**46 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | 100deg | 2 | brand |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| linear | — | 2 | brand |
| linear | 145deg | 4 | bold |
| linear | 100deg | 5 | complex |
| radial | circle at 12% 112% | 3 | bold |
| radial | circle at 12% 112% | 3 | bold |
| radial | circle at 12% 112% | 4 | bold |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| repeating-linear | — | 4 | bold |
| conic | — | 6 | complex |

```css
background: linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0));
background: linear-gradient(100deg, rgb(52, 228, 201) 0%, rgb(143, 155, 255) 100%);
background: radial-gradient(85% 70% at 100% 0%, rgba(22, 60, 116, 0.42), rgba(0, 0, 0, 0) 70%);
background: radial-gradient(70% 60% at 0% 100%, rgba(38, 30, 96, 0.22), rgba(0, 0, 0, 0) 70%);
background: radial-gradient(120% 120% at 30% 0%, rgb(36, 48, 86), rgb(11, 14, 24) 70%);
```

## Z-Index Map

**10 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,30 | span.t.n.-.d.m.-.t.i.p, div.t.n.-.d.m.-.p.a.l, div.t.n.-.d.m.-.d.a.r.k |
| base | 1,6 | div.t.n.-.d.m.-.d.o.c.k, div.t.n.-.d.m.-.l.i.n.k. .i.s.-.l.o.c.a.l, span.t.n.-.d.m.-.s.e.t. .i.s.-.i.d.l.e |

**Issues:**
- 10 unique values in a narrow range (1-30)

## SVG Icons

**116 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 94 |
| sm | 14 |
| md | 3 |
| lg | 2 |
| xl | 3 |

**Icon colors:** `currentColor`, `#0a0a0a`, `#fff`, `rgb(0, 0, 0)`, `rgb(179, 184, 195)`, `rgb(255, 255, 255)`, `#5b8dff`, `#4f86ff`, `rgba(255, 255, 255, 0.92)`, `rgb(10, 10, 10)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist | self-hosted | 400 600 | normal |
| Ioskeley Mono Term | self-hosted | 400, 500 | normal |
| Instrument Sans | self-hosted | 400 700 | normal |
| Twemoji Mozilla | self-hosted | 400, normal | normal |
| Excalifont | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 3 | objectFit: fill, borderRadius: 10.24px, shape: rounded |
| thumbnail | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (2x), 9:16 (1x), 4:3 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `60ms` | 60 |
| `xs` | `90ms` | 90 |
| `sm` | `155ms` | 155 |
| `md` | `260ms` | 260 |
| `lg` | `420ms` | 420 |
| `xl` | `800ms` | 800 |

### Easing Families

- **ease-out** (571 uses) — `cubic-bezier(0.2, 0.7, 0.2, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.22, 1, 0.36, 1)`
- **ease-in** (1 uses) — `cubic-bezier(0.55, 0, 0.78, 0.2)`
- **linear** (65 uses) — `linear`
- **custom** (14 uses) — `cubic-bezier(0.5, 0, 0.18, 1)`, `cubic-bezier(0.45, 0, 0.25, 1)`, `cubic-bezier(0.3, 0, 0.1, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `tn-mark-blink` | fade | opacity | 9 |
| `tn-gi-roll` | slide-y | opacity, transform | 2 |
| `tn-gi-spin` | rotate | transform | 2 |
| `tn-dm-left` | slide | opacity, transform | 22 |
| `tn-dm-right` | slide | opacity, transform | 4 |
| `tn-dm-in` | slide-y | opacity, transform | 3 |
| `tn-dm-line` | fade | opacity | 24 |
| `tn-dm-pop` | reveal | opacity, transform | 1 |
| `tn-dm-spin` | rotate | transform | 1 |
| `tn-dm-ping` | custom | box-shadow | 4 |
| `tn-ev-flow` | custom | stroke-dashoffset | 3 |
| `tn-fl-count` | slide-y | transform | 1 |
| `tn-fl-row` | slide-y | opacity, transform | 6 |
| `tn-fl-swap` | slide-y | filter, opacity, transform | 1 |
| `tn-fl-wave` | fade | opacity | 1 |
| `tn-fl-push` | slide | transform | 1 |
| `tn-fl-scroll` | custom | background-position | 1 |
| `tn-gx-write` | custom | visibility | 2 |
| `tn-gx-braille` | slide | transform | 1 |
| `tn-gx-done` | scale | transform | 1 |

## Component Anatomy

### card — 17 instances

**Slots:** media

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Title Case (verbose)

### Sample Headings

> A neoterminal
for the
Electron-weary.
> Quit it. Reboot it. You never lose work.
> Desktop, iPhone, browser tab. One session, exactly the same.
> Diagrams, math, web pages. Faster than a TUI draws text.
> Open anything. Never leave the terminal.
> A neoterminal
for the
Electron-weary.
> Quit it. Reboot it. You never lose work.
> Quit it. Reboot it. You never lose work.
> Desktop, iPhone, browser tab. One session, exactly the same.
> Desktop, iPhone, browser tab. One session, exactly the same.

## Page Intent

**Type:** `blog-post` (confidence 0.23)
**Description:** Tern is a native terminal from Stencil whose sessions outlive the window: shells, omp and browser panes keep running in a daemon, shared live across the Mac, iOS and a WebGPU browser tab, with git, SQ

Alternates: landing (0.3)

## Section Roles

Reading order (top→bottom): testimonials → nav → hero → nav → nav → footer → nav → content → nav → content → nav → testimonial → nav → nav → comparison → nav → feature-grid → nav → content → nav → testimonial → nav → testimonials → nav → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | testimonials | A neoterminal
for the
Electron-weary. | 0.4 |
| 1 | nav | — | 0.4 |
| 2 | nav | — | 0.9 |
| 3 | hero | A neoterminal
for the
Electron-weary. | 0.85 |
| 4 | content | Quit it. Reboot it. You never lose work. | 0.3 |
| 5 | nav | Quit it. Reboot it. You never lose work. | 0.4 |
| 6 | content | Desktop, iPhone, browser tab. One session, exactly the same. | 0.3 |
| 7 | nav | Desktop, iPhone, browser tab. One session, exactly the same. | 0.4 |
| 8 | testimonial | Diagrams, math, web pages. Faster than a TUI draws text. | 0.8 |
| 9 | nav | Diagrams, math, web pages. Faster than a TUI draws text. | 0.4 |
| 10 | nav | — | 0.9 |
| 11 | comparison | Open anything. Never leave the terminal. | 0.7 |
| 12 | nav | Open anything. Never leave the terminal. | 0.4 |
| 13 | feature-grid | Every app you ⌘-Tab to, a block beside your shell. | 0.8 |
| 14 | nav | Every app you ⌘-Tab to, a block beside your shell. | 0.4 |
| 15 | content | If you can click it, you can script it. | 0.3 |
| 16 | nav | If you can click it, you can script it. | 0.4 |
| 17 | testimonial | Up before the Dock icon finishes half a bounce. | 0.8 |
| 18 | nav | Up before the Dock icon finishes half a bounce. | 0.4 |
| 19 | testimonials | Four layouts, all the omp themes. Your prompt, drawn natively. | 0.4 |

## Material Language

**Label:** `mixed` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.555 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 12787px |
| backdrop-filter in use | no |
| Gradients | 46 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 4, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** soft

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
