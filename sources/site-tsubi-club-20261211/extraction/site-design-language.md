# Design Language: tsubi.club

> Extracted from `https://tsubi.club/` on December 11, 2026
> 183 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#a1c8bc` | rgb(161, 200, 188) | hsl(162, 26%, 71%) | 7 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#e4fcf4` | `#d7f1e8` | `#c4e1d7` | **`#a1c8bc`** | `#84a99e` | `#668b80` | `#52746a` | `#3f5e55` | `#324d45` | `#263e37` | `#12231e` |
| neutral | `#f5f5f5` | `#eaeaea` | `#d9d9d9` | **`#b1b1b1`** | `#9f9f9f` | `#828282` | `#6c6c6c` | `#575757` | `#464646` | `#393939` | `#1f1f1f` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#a1c8bc` | `#000000` | 11.5:1 | AAA |
| `action.primary` | `#a1c8bc` | `#000000` | 11.5:1 | AAA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#a1c8bc` — 92%
- `#ffffff` — 8%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 265 |
| `#000000` | hsl(0, 0%, 0%) | 100 |
| `#b1b1b1` | hsl(0, 0%, 69%) | 2 |

### Background Colors

Used on large-area elements: `#a1c8bc`

### Text Colors

Text color palette: `#ffffff`, `#000000`, `#b1b1b1`

### Gradients

```css
background-image: linear-gradient(rgb(255, 255, 255), rgb(0, 0, 0));
```

```css
background-image: linear-gradient(45deg, rgb(255, 255, 255) 0px, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 40%, rgb(255, 255, 255), rgba(255, 255, 255, 0) 60%, rgba(255, 255, 255, 0) 90%, rgb(255, 255, 255) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 265 |
| `#000000` | text, border | 100 |
| `#a1c8bc` | background | 7 |
| `#b1b1b1` | text, border | 2 |

## Typography

### Font Families

- **Archivo** — used for headings (8 elements)
- **font_biz_ud_mincho** — used for all (5 elements)
- **font_mono** — used for mono (5 elements)

### Type System

- **Scale ratio** — 1.2 (minor third), anchored at 11.52px · 88% of sizes sit on the ladder
- **Measure** — ~49 characters per line (comfortable)
- **Fluid type** — 1 clamp/viewport font sizes

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `display` | 36px / 2.25rem | 100 | normal | normal |
| `h1` | 28.8px / 1.8rem | 700 | normal | normal |
| `h3` | 16.848px / 1.053rem | 300 | normal | normal |
| `body` | 14.4px / 0.9rem | 400 | normal | normal |
| `body-sm` | 13.3333px / 0.8333rem | 400 | normal | normal |
| `micro` | 12.96px / 0.81rem | 100 | normal | normal |
| `sm-3` | 11.52px / 0.72rem | 400 | normal | 1.152px |
| `sm-4` | 10px / 0.625rem | 200 | normal | normal |

### Fluid Declarations

```css
.home_pageNumber__L2zJ3 { font-size: 60vh; }
```

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 36px | 2.25rem | 100 | normal | normal | a |
| 28.8px | 1.8rem | 700 | normal | normal | h1 |
| 16.848px | 1.053rem | 300 | normal | normal | h3 |
| 14.4px | 0.9rem | 400 | normal | normal | html, head, meta, link |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, div |
| 12.96px | 0.81rem | 100 | normal | normal | p |
| 11.52px | 0.72rem | 400 | normal | 1.152px | div, span |
| 10px | 0.625rem | 200 | normal | normal | div |

### Heading Scale

```css
h1 { font-size: 28.8px; font-weight: 700; line-height: normal; }
h3 { font-size: 16.848px; font-weight: 300; line-height: normal; }
```

### Body Text

```css
body { font-size: 14.4px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (168x), `100` (8x), `300` (4x), `700` (2x), `200` (1x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-8 | 8px | 0.5rem |
| spacing-12 | 12px | 0.75rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 1 |
| full | 50px | 2 |

## Elevation

1 levels from 2 raw shadows · neutral tint

**xs** — blur 0px, y 2px, used 1×
```css
box-shadow: rgba(255, 255, 255, 0.5) 2px 2px 0px 0px;
```

## Inset Shadows

```css
box-shadow: rgb(255, 255, 255) 2px 0px 0px 0px inset;
```

## CSS Custom Properties

### Colors

```css
--font-primary: var(--font-biz-ud-mincho);
```

### Spacing

```css
--font-monospace: var(--font-mono);
```

### Typography

```css
--font-dot-gothic12: "font_dot_gothic12","font_dot_gothic12 Fallback";
--font-rodin-ntlg: "font_rodin_ntlg","font_rodin_ntlg Fallback";
--font-basis33: "font_basis33","font_basis33 Fallback";
--font-archivo: "Archivo","Archivo Fallback";
--font-biz-ud-mincho: "font_biz_ud_mincho","font_biz_ud_mincho Fallback";
--font-mono: "font_mono","font_mono Fallback";
--font-club-system: "font_club_system","font_club_system Fallback";
```

### Other

```css
--native-scale: 12px;
```

### Dependencies

```css
0: --font-biz-ud-mincho;
0: --font-mono;
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| xs | 300px | max-width |
| sm | 479px | max-width |
| 549px | 549px | max-width |
| sm | 600px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| 959px | 959px | max-width |

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.22, 1, 0.36, 1)`, `ease`, `linear`

**Durations:** `0.5s`, `0.2s`, `1.1s`, `1.3s`

### Common Transitions

```css
transition: all;
transition: background-color 0.5s cubic-bezier(0.22, 1, 0.36, 1);
transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1);
transition: filter 0.2s cubic-bezier(0.22, 1, 0.36, 1), transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
transition: background-color 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1), width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
transition: 0.2s cubic-bezier(0.22, 1, 0.36, 1);
transition: background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s cubic-bezier(0.22, 1, 0.36, 1), border 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-style 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s cubic-bezier(0.22, 1, 0.36, 1);
transition: font-weight 0.2s ease-out, font-stretch 0.2s, letter-spacing 0.2s ease-out;
transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1), right 0.2s cubic-bezier(0.22, 1, 0.36, 1), top 0.2s cubic-bezier(0.22, 1, 0.36, 1);
transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1);
```

### Keyframe Animations

**style_slide__kUbh4**
```css
@keyframes style_slide__kUbh4 {
  0% { transform: translateZ(0px); }
  100% { transform: translate3d(var(--bg-grid-scale-inv),var(--bg-grid-scale-inv),0); }
}
```

**slide**
```css
@keyframes slide {
  0% { transform: translateZ(0px); }
  100% { transform: translate3d(var(--bg-grid-scale-inv),var(--bg-grid-scale-inv),0); }
}
```

**typing**
```css
@keyframes typing {
  0% { width: 0px; }
  100% { width: 100%; }
}
```

**loading-bar**
```css
@keyframes loading-bar {
  0% { content: "░░░░░░░░░░ 0%"; }
  5% { content: "█░░░░░░░░░ 10%"; }
  10% { content: "██░░░░░░░░ 20%"; }
  12% { content: "███░░░░░░░ 30%"; }
  40% { content: "████░░░░░░ 40%"; }
  80% { content: "█████░░░░░ 50%"; }
  82% { content: "██████░░░░ 60%"; }
  84% { content: "███████░░░ 70%"; }
  87% { content: "████████░░ 80%"; }
  90% { content: "█████████░ 90%"; }
  99% { content: "██████████ 99%"; }
}
```

**spin**
```css
@keyframes spin {
  0% { transform: translate(-25%) rotate(0deg); }
  100% { transform: translate(-25%) rotate(1turn); }
}
```

**style_appear__NzT7i**
```css
@keyframes style_appear__NzT7i {
  0% { transform: scale(1) translateY(20px); filter: blur(4px); opacity: 0; }
  66% { filter: blur(0px); }
  100% { transform: scale(1) translateY(0px); }
}
```

**style_appear__NJxWO**
```css
@keyframes style_appear__NJxWO {
  0% { transform: scale(1) translateY(20px); filter: blur(4px); opacity: 0; }
  100% { transform: scale(1) translateY(0px); filter: blur(0px); }
}
```

**style_noiseFade__04aVR**
```css
@keyframes style_noiseFade__04aVR {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**style_tagAppear__2Cm79**
```css
@keyframes style_tagAppear__2Cm79 {
  0% { opacity: 0; transform: translateX(10px); }
  20% { filter: drop-shadow(red 0px 0px 5px); }
  40% { filter: drop-shadow(red 0px 0px 3px); }
  50% { filter: drop-shadow(rgba(255, 0, 0, 0.533) 0px 0px 1px); }
  100% { transform: translateX(0px); filter: none; }
}
```

**style_viewerAppear__UqyLK**
```css
@keyframes style_viewerAppear__UqyLK {
  0% { filter: blur(6px) saturate(50%) brightness(20%); transform: scale(20) translate(-50%, -50%); opacity: 0; }
  50% { filter: blur(3px) saturate(80%) brightness(80%); transform: scale(3) translate(-50%, -50%); opacity: 1; }
  51% { transform: scale(1) translate(-50%, -50%); filter: blur(0px); }
  90% { filter: blur(3px) saturate(80%) brightness(80%); }
  100% { filter: none; transform: scale(1) translate(-50%, -50%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (6 instances)

```css
.buttons {
  background-color: rgb(255, 255, 255);
  color: rgb(255, 255, 255);
  font-size: 36px;
  font-weight: 100;
  padding-top: 2px;
  padding-right: 24px;
  border-radius: 0px;
}
```

### Links (16 instances)

```css
.links {
  color: rgb(255, 255, 255);
  font-size: 14.4px;
  font-weight: 400;
}
```

### Navigation (7 instances)

```css
.navigation {
  background-color: rgb(161, 200, 188);
  color: rgb(255, 255, 255);
  padding-top: 2px;
  padding-bottom: 2px;
  padding-left: 24px;
  padding-right: 24px;
  position: relative;
  box-shadow: rgb(255, 255, 255) 2px 0px 0px 0px inset;
}
```

### Modals (2 instances)

```css
.modals {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 400px;
}
```

### Badges (1 instances)

```css
.badges {
  background-color: rgb(161, 200, 188);
  color: rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 200;
  padding-top: 4px;
  padding-right: 4px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14.4px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 1px 6px 1px 6px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

## Layout System

**0 grid containers** and **17 flex containers** detected.

### The System

- **Content column** — 600px wide
  - Width ladder: 480px · 600px
- **Gap scale** — 6px · 8px · 24px · 32px
- **Fluid layout** — 4 clamp/viewport declarations

```css
.style_backdrop__jK0PR { width: 100vw; }
.background { width: 100vw; }
.style_viewerContainer__jnpK3 { width: min(max(60vw, 360px), 100%); }
.home_embed__n0Gdt, .home_hero__npRiW { width: 100vw; }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 400px | 0px |
| 600px | 0px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 9x |
| column/nowrap | 6x |
| row/wrap | 2x |

**Gap values:** `6px`, `8px`, `24px`, `32px`

## Interaction States

### Button States

**""**
```css
/* Hover */
transform: none → matrix(1, 0, 0, 1, 0, 0);
```
```css
/* Focus */
transform: none → matrix(1.1, 0, 0, 1.1, 0, 0);
outline: 3px none rgb(0, 0, 0) → 1px auto rgb(16, 16, 16);
```

**""**
```css
/* Hover */
transform: none → matrix(1, 0, 0, 1, 0, 0);
```
```css
/* Focus */
transform: none → matrix(1.1, 0, 0, 1.1, 0, 0);
outline: 3px none rgb(0, 0, 0) → 1px auto rgb(16, 16, 16);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 91/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 75/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 6 !important rules — prefer specificity over overrides
- 77% of CSS is unused — consider purging
- 1199 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | 45deg | 7 | complex |

```css
background: linear-gradient(rgb(255, 255, 255), rgb(0, 0, 0));
background: linear-gradient(45deg, rgb(255, 255, 255) 0px, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 40%, rgb(255, 255, 255), rgba(255, 255, 255, 0) 60%, rgba(255, 255, 255, 0) 90%, rgb(255, 255, 255) 100%);
```

## Z-Index Map

**7 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,9999 | img.s.t.y.l.e._.c.u.r.s.o.r._._.G.p.0.n.6 |
| dropdown | 100,100 | div.s.t.y.l.e._.c.l.o.s.e.d.M.o.d.a.l._._.D.q.S.f.l |
| base | -11,4 | div.s.t.y.l.e._.b.a.c.k.d.r.o.p._._.j.K.0.P.R, img.h.o.m.e._.l.o.g.o._._.F.b.I.Y.s, div |

## SVG Icons

**9 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xl | 9 |

**Icon colors:** `#fff`, `rgb(0, 0, 0)`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| font_mono | self-hosted | 400, normal | normal |
| Archivo | self-hosted | 100 900 | normal |
| font_biz_ud_mincho | self-hosted | 400, 700 | normal |
| font_dot_gothic12 | self-hosted | 400, normal | normal |
| font_rodin_ntlg | self-hosted | 400, normal | normal |
| font_club_system | self-hosted | 400, normal | normal |
| font_basis33 | self-hosted | 400, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 1 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (2x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `lg` | `500ms` | 500 |
| `xl` | `1.1s` | 1100 |
| `xxl` | `1.3s` | 1300 |

### Easing Families

- **ease-out** (38 uses) — `cubic-bezier(0.22, 1, 0.36, 1)`
- **ease-in-out** (4 uses) — `ease`
- **linear** (1 uses) — `linear`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `IntroReveal_slam-in___Uk_O` | slide-x | opacity, transform | 6 |
| `style_appear__sA2o1` | slide-x | transform, opacity | 4 |
| `home_spin__WGgb0` | slide | transform | 1 |
| `home_socialIconAppear__NTs_y` | slide-x | transform, opacity | 8 |

## Component Anatomy

### button — 3 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** Title Case (tight)

### Sample Headings

> TRINKET OUT NOW!!
> JOIN THE TSUBIHQ DISCORD!
> TSUBI CLUB IS 5 YEARS OLD!
> NO PLACE LIKE HOME  

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** tsubi club

## Section Roles

Reading order (top→bottom): content → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | TRINKET OUT NOW!! | 0.3 |
| 1 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.049 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `photography` (confidence 0.05)
**Counts:** total 2, svg 0, icon 1, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Archivo` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
