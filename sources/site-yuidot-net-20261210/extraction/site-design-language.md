# Design Language: ゆいどっと

> Extracted from `https://yuidot.net/` on December 10, 2026
> 1586 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| neutral | `#f5f5f5` | `#eaeaea` | `#d9d9d9` | `#c0c0c0` | `#9f9f9f` | `#828282` | `#6c6c6c` | `#575757` | `#464646` | **`#333333`** | `#1f1f1f` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#f9f9f9` | `#000000` | 19.95:1 | AAA |
| `surface.raised` | `#ffffff` | `#000000` | 21:1 | AAA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#ffffff` — 100%
- `#333333` — 0%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 1541 |
| `#ffffff` | hsl(0, 0%, 100%) | 826 |
| `#333333` | hsl(0, 0%, 20%) | 735 |
| `#97785a` | hsl(30, 25%, 47%) | 156 |
| `#999999` | hsl(0, 0%, 60%) | 12 |
| `#aaaaaa` | hsl(0, 0%, 67%) | 12 |
| `#eeeeee` | hsl(0, 0%, 93%) | 5 |
| `#cccccc` | hsl(0, 0%, 80%) | 2 |

### Background Colors

Used on large-area elements: `#f9f9f9`, `#ffffff`, `#fff7ef`, `#f5f5f5`

### Text Colors

Text color palette: `#ffffff`, `#333333`, `#999999`, `#97785a`, `#aaaaaa`, `#000000`

### Gradients

```css
background-image: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 1541 |
| `#ffffff` | background, text, border | 826 |
| `#333333` | background, text, border | 735 |
| `#97785a` | text, border | 156 |
| `#999999` | text, border | 12 |
| `#aaaaaa` | text, border | 12 |
| `#eeeeee` | border | 5 |
| `#cccccc` | border | 2 |

## Typography

### Font Families

- **Noto Sans JP** — used for all (344 elements)

### Type System

- **Scale ratio** — irregular (10 distinct sizes, no modular ratio fits)
- **Measure** — ~55 characters per line (comfortable, medium confidence from 3 samples)
- **Fluid type** — none; sizes are fixed per breakpoint

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `h2` | 50px / 3.125rem | 800 | 72.5px | normal |
| `h3` | 20px / 1.25rem | 700 | 28px | normal |
| `title-1` | 18px / 1.125rem | 700 | 25.2px | 0.36px |
| `title-2` | 16px / 1rem | 800 | 18.4px | normal |
| `title-3` | 15px / 0.9375rem | 800 | 21px | 1.5px |
| `title-4` | 14px / 0.875rem | 400 | 19.6px | normal |
| `title-5` | 13px / 0.8125rem | 400 | 18.2px | normal |
| `body` | 12px / 0.75rem | 400 | 16.8px | normal |
| `body-sm` | 10px / 0.625rem | 700 | 14px | normal |
| `micro` | 9.6px / 0.6rem | 400 | 28px | normal |

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 50px | 3.125rem | 800 | 72.5px | normal | h2, strong, span, div |
| 20px | 1.25rem | 700 | 28px | normal | h3 |
| 18px | 1.125rem | 700 | 25.2px | 0.36px | h3 |
| 16px | 1rem | 800 | 18.4px | normal | html, head, meta, title |
| 15px | 0.9375rem | 800 | 21px | 1.5px | a |
| 14px | 0.875rem | 400 | 19.6px | normal | div, button |
| 13px | 0.8125rem | 400 | 18.2px | normal | div, span |
| 12px | 0.75rem | 400 | 16.8px | normal | p, span, br, div |
| 10px | 0.625rem | 700 | 14px | normal | div |
| 9.6px | 0.6rem | 400 | 28px | normal | small, span |

### Heading Scale

```css
h2 { font-size: 50px; font-weight: 800; line-height: 72.5px; }
h3 { font-size: 20px; font-weight: 700; line-height: 28px; }
h3 { font-size: 18px; font-weight: 700; line-height: 25.2px; }
h2 { font-size: 12px; font-weight: 400; line-height: 16.8px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 400; line-height: 16.8px; }
```

### Font Weights in Use

`800` (1213x), `400` (270x), `700` (59x), `300` (38x), `900` (6x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-8 | 8px | 0.5rem |
| spacing-12 | 12px | 0.75rem |
| spacing-16 | 16px | 1rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-32 | 32px | 2rem |
| spacing-60 | 60px | 3.75rem |
| spacing-84 | 84px | 5.25rem |
| spacing-100 | 100px | 6.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 10px | 1 |
| lg | 16px | 86 |
| xl | 24px | 1 |
| full | 50px | 63 |
| full | 999px | 5 |

## Elevation

2 levels from 4 raw shadows · neutral tint

**xs** — blur 6px, y 2px, used 9×
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 6px 0px;
```

**sm** — blur 16px, y 6px, used 1×
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 6px 16px 0px;
```

## CSS Custom Properties

### Typography

```css
--font-family: "Noto Sans JP",sans-serif;
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| md | 767px | max-width |
| md | 768px | min-width |

## Transitions & Animations

**Easing functions:** `ease`, `cubic-bezier(0, 0, 0.28, 1)`, `cubic-bezier(0, 0.15, 0.25, 0.99)`

**Durations:** `0.2s`, `0.5s`, `0.6s`, `2.6s`, `0.85s`, `0.01s`, `0.65s`, `1.15s`, `0.84s`, `0.4s`, `0.16s`, `0.55s`

### Common Transitions

```css
transition: all;
transition: 0.2s ease-out;
transition: opacity 0.4s ease-in-out 0.2s;
transition: 0.16s ease-out;
transition: opacity 0.4s cubic-bezier(0, 0, 0.28, 1);
transition: transform 0.55s cubic-bezier(0, 0.15, 0.25, 0.99);
```

### Keyframe Animations

**animation-plwpox**
```css
@keyframes animation-plwpox {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**animation-plwpox**
```css
@keyframes animation-plwpox {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**animation-1wm6y8f**
```css
@keyframes animation-1wm6y8f {
  0% { transform: translateY(110%) scale(1.15, 0.9); }
  50% { transform: translateY(-8%) scale(0.9, 1.12); }
  100% { transform: scale(1, 1); }
}
```

**animation-1wm6y8f**
```css
@keyframes animation-1wm6y8f {
  0% { transform: translateY(110%) scale(1.15, 0.9); }
  50% { transform: translateY(-8%) scale(0.9, 1.12); }
  100% { transform: scale(1, 1); }
}
```

**animation-vozujz**
```css
@keyframes animation-vozujz {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

**animation-vozujz**
```css
@keyframes animation-vozujz {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

**animation-plwpox**
```css
@keyframes animation-plwpox {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**animation-plwpox**
```css
@keyframes animation-plwpox {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**animation-vozujz**
```css
@keyframes animation-vozujz {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

**animation-vozujz**
```css
@keyframes animation-vozujz {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (6 instances)

```css
.buttons {
  background-color: rgb(51, 51, 51);
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (1 instances)

```css
.cards {
  background-color: rgb(255, 255, 255);
  border-radius: 24px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 20px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (67 instances)

```css
.links {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 800;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 6 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(51, 51, 51);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 800;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**145 grid containers** and **45 flex containers** detected.

### The System

- **Content column** — 1232px wide
  - Width ladder: 400px · 740px · 800px · 1080px · 1232px
- **Column system** — 2 columns
- **Section rhythm** — 100px vertical padding (ladder: 24px · 100px · 120px)
- **Gap scale** — 4px · 8px · 10px · 16px · 20px · 24px · 32px · 40px

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 740px | 0px |
| 800px | 24px |
| 750px | 0px |
| 1500px | 0px |
| 400px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 65x |
| 2-column | 65x |
| 3-column | 7x |
| 5-column | 3x |
| 6-column | 2x |
| 4-column | 2x |
| 9-column | 1x |

### Grid Templates

```css
grid-template-columns: 1280px;
grid-template-columns: 1280px;
gap: 24px normal;
grid-template-columns: 604px 604px;
gap: 24px;
grid-template-columns: 1280px;
gap: 24px normal;
grid-template-columns: 1280px;
gap: 24px normal;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/wrap | 45x |

**Gap values:** `normal 32px`, `normal 10px`, `normal 20px`, `normal 24px`, `normal 4.8px`, `normal 40px`, `4px normal`, `8px`, `16px normal`, `16px`, `20px normal`, `24px normal`, `24px`, `80px normal`, `100px normal`

## Interaction States

### Link Hover

```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 6px 0px → rgba(0, 0, 0, 0.1) 0px 4.36375px 11.9094px 0px;
transform: none → matrix(1, 0, 0, 1, 0, -2.17465);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 3 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#333333` | 12.63:1 | AAA |
| `#333333` | `#ffffff` | 12.63:1 | AAA |

## Design System Score

**Overall: 88/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 90/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- No clear primary brand color detected
- 8 !important rules — prefer specificity over overrides
- 97% of CSS is unused — consider purging
- 5895 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | to top | 2 | brand |

```css
background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
```

## Z-Index Map

**2 unique z-index values** across 1 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| base | 1,2 | div.c.s.s.-.8.k.b.1.l.2, div.c.s.s.-.2.t.3.9.5.b, div.c.s.s.-.s.9.u.c.d.w |

## SVG Icons

**4 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xl | 4 |

**Icon colors:** `rgb(0, 0, 0)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| M PLUS 1p | cdn | 100, 300, 400, 500, 700, 800, 900 | normal |
| Noto Sans JP | cdn | 100, 100 900, 200, 300, 400, 500, 600, 700, 800, 900 | normal |
| Yomogi | cdn | 400 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| hero | 87 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 25 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 1 | objectFit: fill, borderRadius: 50%, shape: circular |

**Aspect ratios:** 16:9 (86x), 1:1 (21x), 2.92:1 (4x), 2.61:1 (1x), 2.49:1 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `160ms` | 160 |
| `md` | `400ms` | 400 |
| `lg` | `550ms` | 550 |

### Easing Families

- **ease-in-out** (23 uses) — `ease`
- **ease-out** (141 uses) — `cubic-bezier(0, 0, 0.28, 1)`, `cubic-bezier(0, 0.15, 0.25, 0.99)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `animation-plwpox` | fade | opacity | 27 |
| `animation-plwpox` | fade | opacity | 27 |
| `animation-1wm6y8f` | slide-y | transform | 1 |
| `animation-1wm6y8f` | slide-y | transform | 1 |
| `animation-vozujz` | fade | opacity | 2 |
| `animation-vozujz` | fade | opacity | 2 |
| `animation-plwpox` | fade | opacity | 27 |
| `animation-plwpox` | fade | opacity | 27 |
| `animation-vozujz` | fade | opacity | 2 |
| `animation-vozujz` | fade | opacity | 2 |
| `animation-plwpox` | fade | opacity | 27 |
| `animation-plwpox` | fade | opacity | 27 |
| `animation-1s0ownb` | slide-y | transform | 1 |
| `animation-1s0ownb` | slide-y | transform | 1 |
| `animation-1sgkznn` | scale | transform | 1 |
| `animation-1sgkznn` | scale | transform | 1 |
| `animation-1mpa3px` | rotate | transform | 2 |
| `animation-1mpa3px` | rotate | transform | 2 |
| `animation-fl1qea` | rotate | transform | 2 |
| `animation-fl1qea` | rotate | transform | 2 |

## Component Anatomy

### button — 6 instances

**Slots:** label

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **motion** (1)
- **web** (1)
- **oss** (1)
- **blog** (1)
- **logo** (1)

### Button Copy Patterns

- "motion" (1×)
- "web" (1×)
- "oss" (1×)
- "blog" (1×)
- "logo" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** yui.のポートフォリオサイトです。

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.05 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.043)
**Counts:** total 113, svg 0, icon 12, screenshot-like 0, photo-like 6
**Dominant aspect:** landscape
**Radius profile on images:** square

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Noto Sans JP` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
