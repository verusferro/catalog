# Design Language: Lichii: Nintendo Switch 2 Emulator | Official Website

> Extracted from `https://web.archive.org/web/20261107172650if_/https://lichii.org/` on December 10, 2026
> 511 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#d6004e` | rgb(214, 0, 78) | hsl(338, 100%, 42%) | 40 |
| Secondary | `#43001d` | rgb(67, 0, 29) | hsl(334, 100%, 13%) | 561 |
| Accent | `#e8ef00` | rgb(232, 239, 0) | hsl(62, 100%, 47%) | 14 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#ffcfdc` | `#ffbfce` | `#ffa8ba` | `#ff859e` | `#ff557a` | `#e7275c` | **`#d6004e`** | `#a70037` | `#8d002a` | `#760020` | `#48000e` |
| secondary | `#ffe6f2` | `#ffd8e6` | `#ffc5d5` | `#efaabc` | `#d2869b` | `#b3687d` | `#995367` | `#7e4053` | `#693243` | `#572736` | **`#43001d`** |
| accent | `#f7fe9c` | **`#e8ef00`** | `#dce363` | `#c4ca1e` | `#a5a900` | `#888a00` | `#727300` | `#5c5c00` | `#4c4b00` | `#3d3d00` | `#222100` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#fff4ec` | `#43001d` | 15.44:1 | AAA |
| `surface.raised` | `#ffeadd` | `#43001d` | 14.38:1 | AAA |
| `action.primary` | `#d6004e` | `#ffffff` | 5.29:1 | AA |
| `action.secondary` | `#43001d` | `#ffffff` | 16.71:1 | AAA |
| `action.accent` | `#e8ef00` | `#43001d` | 13.35:1 | AAA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#ffeee5` — 57%
- `#ffe9df` — 17%
- `#e6edbd` — 11%
- `#d6004e` — 9%
- `#8c0037` — 3%
- `#43001d` — 3%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 228 |
| `#000000` | hsl(0, 0%, 0%) | 74 |

### Background Colors

Used on large-area elements: `#fff4ec`, `#ffeadd`, `#e6edbd`, `#d6004e`, `#43001d`, `#8c0037`

### Text Colors

Text color palette: `#d6004e`, `#43001d`, `#ffffff`, `#6f1a3d`, `#e8ef00`, `#ffeee5`, `#2f7a00`, `#ffeee6`, `#fff0e8`, `#ffe9df`

### Gradients

```css
background-image: radial-gradient(70vmax 34vmax at 100% -6%, rgb(230, 237, 189) 0px, rgb(230, 237, 189) 62%, rgba(0, 0, 0, 0) 62.4%), radial-gradient(88vmax 44vmax at 106% -10%, rgba(230, 237, 189, 0.5) 0px, rgba(230, 237, 189, 0.5) 66%, rgba(0, 0, 0, 0) 66.4%), radial-gradient(70vmax 46vmax at 10% 8%, rgb(255, 255, 255) 0px, rgb(255, 255, 255) 28%, rgba(0, 0, 0, 0) 78%), linear-gradient(165deg, rgb(255, 244, 236), rgb(255, 234, 221) 62%);
```

```css
background-image: radial-gradient(circle at 50% 30%, rgb(255, 58, 114) 0px, rgb(255, 58, 114) 56%, rgb(217, 0, 76) 57%, rgb(217, 0, 76) 60%, rgba(0, 0, 0, 0) 61%), none;
```

```css
background-image: linear-gradient(rgb(255, 106, 52) 8%, rgb(255, 43, 82) 42%, rgb(255, 10, 94) 72%);
```

```css
background-image: radial-gradient(circle at 50% 0px, rgb(255, 234, 221) 37.5px, rgba(0, 0, 0, 0) 38px);
```

```css
background-image: radial-gradient(circle at 50% 100%, rgb(214, 0, 78) 37.5px, rgba(0, 0, 0, 0) 38px);
```

```css
background-image: radial-gradient(circle at 50% 0px, rgb(214, 0, 78) 37.5px, rgba(0, 0, 0, 0) 38px);
```

```css
background-image: radial-gradient(circle at 50% 100%, rgb(140, 0, 55) 37.5px, rgba(0, 0, 0, 0) 38px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#43001d` | text, border, background | 561 |
| `#ffffff` | text, border, background | 228 |
| `#6f1a3d` | text, border | 80 |
| `#000000` | text, border | 74 |
| `#ffeee5` | background, text, border | 47 |
| `#d6004e` | background, text, border | 40 |
| `#e8ef00` | background, text, border | 14 |
| `#ffe9df` | background, text, border | 6 |
| `#2f7a00` | text, border | 6 |
| `#e6edbd` | background | 3 |
| `#ff0a5e` | background | 2 |
| `#8c0037` | background | 1 |

## Typography

### Font Families

- **Figtree Variable** — used for all (181 elements)
- **Bagel Fat One** — used for all (17 elements)
- **JetBrains Mono Variable** — used for mono (3 elements)

### Type System

- **Scale ratio** — irregular (11 distinct sizes, no modular ratio fits)
- **Measure** — ~62 characters per line (comfortable)
- **Fluid type** — 2 clamp/viewport font sizes, 44px → 136px

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `h1` | 84.48px / 5.28rem | 400 | 86.1696px | 0.4224px |
| `h2` | 69.12px / 4.32rem | 400 | 71.8848px | normal |
| `h3` | 33.28px / 2.08rem | 400 | 35.9424px | 0.3328px |
| `title-1` | 20.48px / 1.28rem | 800 | 28px | -0.2048px |
| `title-2` | 19.2px / 1.2rem | 400 | 27.84px | normal |
| `title-3` | 18px / 1.125rem | 800 | 20.7px | normal |
| `body` | 17px / 1.0625rem | 400 | 26.35px | normal |
| `body-sm` | 16px / 1rem | 400 | normal | normal |
| `h4` | 15px / 0.9375rem | 400 | 23.25px | normal |
| `micro` | 14.62px / 0.9137rem | 400 | 22.661px | normal |
| `sm-3` | 12.75px / 0.7969rem | 400 | 17.2125px | normal |

### Fluid Declarations

```css
.title[data-astro-cid-ge2uvauf] { font-size: clamp(3rem, min(6.6vw, 11.4svh), 8.5rem); }
.title[data-astro-cid-ge2uvauf] { font-size: clamp(2.75rem, min(13.4vw, 8.6svh), 4.5rem); }
```

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 84.48px | 5.28rem | 400 | 86.1696px | 0.4224px | h1, span |
| 69.12px | 4.32rem | 400 | 71.8848px | normal | h2 |
| 33.28px | 2.08rem | 400 | 35.9424px | 0.3328px | strong, h3 |
| 20.48px | 1.28rem | 800 | 28px | -0.2048px | h3, h4, p, summary |
| 19.2px | 1.2rem | 400 | 27.84px | normal | p, a, span |
| 18px | 1.125rem | 800 | 20.7px | normal | a, svg, path, span |
| 17px | 1.0625rem | 400 | 26.35px | normal | body, a, header, div |
| 16px | 1rem | 400 | normal | normal | html, head, script, link |
| 15px | 0.9375rem | 400 | 23.25px | normal | p, h4, span, a |
| 14.62px | 0.9137rem | 400 | 22.661px | normal | code |
| 12.75px | 0.7969rem | 400 | 17.2125px | normal | code |

### Heading Scale

```css
h1 { font-size: 84.48px; font-weight: 400; line-height: 86.1696px; }
h2 { font-size: 69.12px; font-weight: 400; line-height: 71.8848px; }
h3 { font-size: 33.28px; font-weight: 400; line-height: 35.9424px; }
h3 { font-size: 20.48px; font-weight: 800; line-height: 28px; }
h2 { font-size: 17px; font-weight: 400; line-height: 26.35px; }
h4 { font-size: 15px; font-weight: 400; line-height: 23.25px; }
```

### Body Text

```css
body { font-size: 17px; font-weight: 400; line-height: 26.35px; }
```

### Font Weights in Use

`400` (273x), `800` (118x), `450` (68x), `600` (52x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-6 | 6px | 0.375rem |
| spacing-7 | 7px | 0.4375rem |
| spacing-8 | 8px | 0.5rem |
| spacing-10 | 10px | 0.625rem |
| spacing-11 | 11px | 0.6875rem |
| spacing-14 | 14px | 0.875rem |
| spacing-16 | 16px | 1rem |
| spacing-17 | 17px | 1.0625rem |
| spacing-18 | 18px | 1.125rem |
| spacing-20 | 20px | 1.25rem |
| spacing-26 | 26px | 1.625rem |
| spacing-50 | 50px | 3.125rem |
| spacing-51 | 51px | 3.1875rem |
| spacing-64 | 64px | 4rem |
| spacing-77 | 77px | 4.8125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| lg | 11px | 2 |
| lg | 16px | 11 |
| xl | 19px | 13 |
| xl | 24px | 1 |
| full | 51px | 1 |
| full | 999px | 14 |

## Elevation

3 levels from 6 raw shadows · colored tint

**xs** — blur 0px, y 6px, used 2× · 2 layers · tinted (hue 15°)
```css
box-shadow: rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 6px 0px 2px;
```

**sm** — blur 16px, y 8px, used 6× · tinted (hue 334°)
```css
box-shadow: rgba(67, 0, 29, 0.2) 0px 8px 16px 0px;
```

**md** — blur 40px, y 16px, used 1× · tinted (hue 334°)
```css
box-shadow: rgba(67, 0, 29, 0.28) 0px 16px 40px 0px;
```

## CSS Custom Properties

### Spacing

```css
--col-gap: clamp(1.5rem, 4vw, 4rem);
--gap-text: 1rem;
--gap-item: 1.5rem;
--gap-content: clamp(2rem, 4vw, 3.5rem);
--gap-block: clamp(3.5rem, 6vw, 5rem);
--gap-section: clamp(4.5rem, 10vw, 8.5rem);
```

### Other

```css
--skin: #ff0a5e;
--skin-deep: #d6004e;
--rind: #8c0037;
--wine: #43001d;
--wine-soft: #6f1a3d;
--flesh: #fff4ec;
--flesh-2: #ffeadd;
--blush: #ffcdbc;
--ember: #ff6a34;
--lime: #e8ef00;
--leaf: #2f7a00;
--leaf-pale: #e6edbd;
--white: #fff;
--display: "Bagel Fat One", "Arial Rounded MT Bold", "Trebuchet MS", sans-serif;
--body: "Figtree Variable", "Segoe UI", system-ui, sans-serif;
--code: "JetBrains Mono Variable", ui-monospace, Consolas, monospace;
--gutter: clamp(1.25rem, 5vw, 5rem);
--type-page: clamp(3rem, 8vw, 6rem);
--type-section: clamp(2.35rem, 5.4vw, 4.5rem);
--type-subsection: clamp(2.1rem, 4vw, 3.25rem);
--type-title: clamp(1.6rem, 2.6vw, 2.25rem);
--type-subhead: clamp(1.1875rem, 1.6vw, 1.375rem);
--type-lede: clamp(1.125rem, 1.5vw, 1.3125rem);
--type-label: 1.125rem;
--type-body: 1.0625rem;
--type-small: .9375rem;
--weight-label: 600;
--weight-head: 800;
--measure: 32em;
--ease-out: cubic-bezier(.16, 1, .3, 1);
--wm-toolbar-height: 65px;
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| 414px | 414px | max-width |
| lg | 1054px | max-width |
| lg | 1055px | min-width |
| 1163px | 1163px | max-width |

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.16, 1, 0.3, 1)`

**Durations:** `0.15s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: background-color 0.15s;
transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1);
transition: background-color 0.15s, color 0.15s;
transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.15s;
transition: color 0.15s;
```

### Keyframe Animations

**slap**
```css
@keyframes slap {
  0% { opacity: 0; transform: scale(1.5) rotate(10deg); }
  60% { opacity: 1; }
  100% { transform: none; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (7 instances)

```css
.buttons {
  background-color: rgb(214, 0, 78);
  color: rgb(67, 0, 29);
  font-size: 18px;
  font-weight: 800;
  padding-top: 11.2px;
  padding-right: 25.6px;
  border-radius: 999px;
}
```

### Links (49 instances)

```css
.links {
  color: rgb(67, 0, 29);
  font-size: 17px;
  font-weight: 600;
}
```

### Navigation (6 instances)

```css
.navigation {
  background-color: rgb(255, 244, 236);
  color: rgb(67, 0, 29);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(67, 0, 29, 0.28) 0px 16px 40px 0px;
}
```

### Footer (4 instances)

```css
.footer {
  background-color: rgb(140, 0, 55);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 17px;
}
```

### Modals (1 instances)

```css
.modals {
  border-radius: 0px;
  padding-top: 16px;
  padding-right: 0px;
}
```

### Dropdowns (1 instances)

```css
.dropdowns {
  border-radius: 0px;
  border-color: rgb(67, 0, 29);
  padding-top: 0px;
}
```

### Badges (4 instances)

```css
.badges {
  color: rgb(67, 0, 29);
  font-size: 17px;
  font-weight: 800;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Tabs (3 instances)

```css
.tabs {
  background-color: rgb(255, 244, 236);
  color: rgb(67, 0, 29);
  font-size: 18px;
  font-weight: 800;
  padding-top: 8px;
  padding-right: 21.6px;
  border-color: rgb(255, 255, 255);
  border-radius: 999px;
}
```

### Accordions (18 instances)

```css
.accordions {
  background-color: rgb(67, 0, 29);
  color: rgb(67, 0, 29);
  font-size: 17px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(67, 0, 29);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(67, 0, 29);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(67, 0, 29);
  font-size: 17px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(214, 0, 78);
  color: rgb(255, 255, 255);
  padding: 11.2px 25.6px 11.2px 25.6px;
  border-radius: 999px;
  border: 4px solid rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 800;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(214, 0, 78);
  padding: 11.2px 25.6px 11.2px 25.6px;
  border-radius: 999px;
  border: 4px solid rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 800;
```

### Button — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgb(255, 244, 236);
  color: rgb(67, 0, 29);
  padding: 8px 21.6px 8px 21.6px;
  border-radius: 999px;
  border: 3px solid rgba(0, 0, 0, 0);
  font-size: 18px;
  font-weight: 800;
```

**Variant 2** (1 instance)

```css
  background: rgb(214, 0, 78);
  color: rgb(255, 255, 255);
  padding: 8px 21.6px 8px 21.6px;
  border-radius: 999px;
  border: 3px solid rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 800;
```

## Layout System

**29 grid containers** and **38 flex containers** detected.

### The System

- **Content column** — 1280px wide (full-bleed — no constrained container found), 64px gutters (5% edge density)
  - Widest constrained block inside it: 544px
  - Width ladder: 544px · 614px · 1280px
- **Column system** — 3 columns
- **Section rhythm** — 77px vertical padding (ladder: 32px · 40px · 51px · 77px · 128px)
- **Gap scale** — 6.4px · 8px · 9.6px · 12px · 14.4px · 16px · 17.92px · 24px
- **Fluid layout** — 11 clamp/viewport declarations

```css
.sticker[data-astro-cid-ge2uvauf] { width: min(39vw, 74svh); }
.sticker[data-astro-cid-ge2uvauf] { width: min(37vw, 70svh); }
.intro[data-astro-cid-ge2uvauf] { max-width: 46vw; }
.cta__buttons[data-astro-cid-ge2uvauf] { max-width: 52vw; }
.sticker[data-astro-cid-ge2uvauf] { width: min(62vw, 38svh); }
.tinker[data-astro-cid-lcdefpme] { padding: clamp(1.75rem, 4vw, 3.5rem); }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1408px | 64px |
| 625.152px | 0px |
| 544px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 13x |
| 2-column | 9x |
| 1-column | 3x |
| 4-column | 2x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 349.875px 349.875px 349.875px;
gap: 51.2px;
grid-template-columns: 349.875px 349.875px 349.875px;
gap: 24px 51.2px;
grid-template-columns: 349.875px 349.875px 349.875px;
gap: 51.2px;
grid-template-columns: 349.875px 349.875px 349.875px;
gap: 51.2px;
grid-template-columns: subgrid [] [] [] [];
gap: 24px 51.2px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 34x |
| column/nowrap | 1x |
| row/wrap | 3x |

**Gap values:** `6.4px`, `8px`, `8px 24px`, `9.6px`, `12px 51.2px`, `14.4px`, `16px`, `17.92px`, `19.2px`, `24px 51.2px`, `38.4px`, `51.2px`

## Interaction States

### Button States

**"Download for Linux"**
```css
/* Hover */
box-shadow: rgb(255, 205, 188) 0px 0px 0px 1px, rgb(140, 0, 55) 0px 6px 0px 1px → rgb(255, 205, 188) 0px 0px 0px 1px, rgb(140, 0, 55) 0px 7.89337px 0px 1px;
transform: none → matrix(1, 0, 0, 1, 0, -1.89338);
text-decoration: none → rgb(255, 10, 94);
```
```css
/* Focus */
box-shadow: rgb(255, 205, 188) 0px 0px 0px 1px, rgb(140, 0, 55) 0px 6px 0px 1px → rgb(255, 205, 188) 0px 0px 0px 1px, rgb(140, 0, 55) 0px 8px 0px 1px;
transform: none → matrix(1, 0, 0, 1, 0, -2);
outline: 3px none rgb(255, 255, 255) → 3px solid rgb(67, 0, 29);
text-decoration: none → rgb(255, 10, 94);
```

**"Other platforms"**
```css
/* Hover */
box-shadow: rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 6px 0px 2px → rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 7.89332px 0px 2px;
transform: none → matrix(1, 0, 0, 1, 0, -1.89332);
text-decoration: none → rgb(255, 10, 94);
```
```css
/* Focus */
box-shadow: rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 6px 0px 2px → rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 8px 0px 2px;
transform: none → matrix(1, 0, 0, 1, 0, -2);
outline: 3px none rgb(214, 0, 78) → 3px solid rgb(67, 0, 29);
text-decoration: none → rgb(255, 10, 94);
```

**"Windows"**
```css
/* Hover */
background-color: rgb(255, 244, 236) → rgb(255, 253, 252);
```
```css
/* Focus */
background-color: rgb(255, 244, 236) → rgb(255, 255, 255);
outline: 3px none rgb(67, 0, 29) → 3px solid rgb(67, 0, 29);
```

### Link Hover

```css
text-decoration: underline 1.53px → underline 1.53px rgb(255, 10, 94);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 11 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#43001d` | 16.71:1 | AAA |
| `#d6004e` | `#ffffff` | 5.29:1 | AAA |
| `#43001d` | `#e8ef00` | 13.35:1 | AAA |
| `#43001d` | `#fff4ec` | 15.44:1 | AAA |
| `#ffe9df` | `#43001d` | 14.31:1 | AAA |
| `#ffffff` | `#d6004e` | 5.29:1 | AAA |

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 54 !important rules — prefer specificity over overrides
- 57% of CSS is unused — consider purging
- 304 duplicate CSS declarations

## Gradients

**10 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | — | 4 | bold |
| radial | — | 4 | bold |
| radial | — | 4 | bold |
| linear | 165deg | 2 | brand |
| radial | circle at 50% 30% | 5 | complex |
| linear | — | 3 | bold |
| radial | circle at 50% 0px | 2 | brand |
| radial | circle at 50% 100% | 2 | brand |
| radial | circle at 50% 0px | 2 | brand |
| radial | circle at 50% 100% | 2 | brand |

```css
background: radial-gradient(70vmax 34vmax at 100% -6%, rgb(230, 237, 189) 0px, rgb(230, 237, 189) 62%, rgba(0, 0, 0, 0) 62.4%);
background: radial-gradient(88vmax 44vmax at 106% -10%, rgba(230, 237, 189, 0.5) 0px, rgba(230, 237, 189, 0.5) 66%, rgba(0, 0, 0, 0) 66.4%);
background: radial-gradient(70vmax 46vmax at 10% 8%, rgb(255, 255, 255) 0px, rgb(255, 255, 255) 28%, rgba(0, 0, 0, 0) 78%);
background: linear-gradient(165deg, rgb(255, 244, 236), rgb(255, 234, 221) 62%);
background: radial-gradient(circle at 50% 30%, rgb(255, 58, 114) 0px, rgb(255, 58, 114) 56%, rgb(217, 0, 76) 57%, rgb(217, 0, 76) 60%, rgba(0, 0, 0, 0) 61%);
```

## Z-Index Map

**7 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 20,50 | header.s.i.t.e.-.h.e.a.d.e.r. .s.i.t.e.-.h.e.a.d.e.r.-.-.o.v.e.r.l.a.y, a.s.k.i.p |
| base | -3,1 | div.f.l.e.s.h, div.w.a.l.l, canvas.c.a.n.v.a.s |

## SVG Icons

**10 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 1 |
| md | 5 |
| xl | 3 |

**Icon colors:** `currentColor`, `#3f9400`, `#fff`, `#ff0a5e`, `#d6004e`, `#ffe3d6`, `rgb(0, 0, 0)`, `#ff5c85`, `#f0306c`, `#ffe6da`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Bagel Fat One | self-hosted | 400 | normal |
| Figtree Variable | self-hosted | 300 900 | normal |
| JetBrains Mono Variable | self-hosted | 100 800 | normal |
| Iconochive-Regular | self-hosted | normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 8 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 1 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (4x), 1:1 (4x), 21:9 (2x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |

### Easing Families

- **ease-out** (17 uses) — `cubic-bezier(0.16, 1, 0.3, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `slap` | reveal | opacity, transform | 1 |

## Component Anatomy

### button — 8 instances

**Slots:** label, icon

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **download** (2)
- **see** (2)
- **other** (1)
- **windows** (1)
- **linux** (1)
- **macos** (1)

### Button Copy Patterns

- "download for linux
other platforms" (1×)
- "download for linux" (1×)
- "other platforms" (1×)
- "windows" (1×)
- "linux" (1×)
- "macos" (1×)
- "see all 11 games" (1×)
- "see more builds" (1×)

### Sample Headings

> A Switch 2 emulator, still ripening.
> Get the latest build
> Install on Windows
> Install on Linux
> Install on macOS
> A Switch 2 emulator, still ripening.
> Get the latest build
> Install on Windows
> Install on Linux
> Install on macOS

## Page Intent

**Type:** `blog-post` (confidence 0.23)
**Description:** The official website of Lichii, a free, open-source Nintendo Switch and Switch 2 emulator for Windows, Linux and macOS. Games and keys not included.

Alternates: landing (0.3)

## Section Roles

Reading order (top→bottom): nav → nav → steps → hero → content → content → nav → steps → steps → content → nav → content → nav → content → nav → content → nav → content → nav → feature-grid → content → faq → footer → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | steps | A Switch 2 emulator, still ripening. | 0.75 |
| 4 | hero | A Switch 2 emulator, still ripening. | 0.85 |
| 5 | steps | Get the latest build | 0.75 |
| 6 | content | Install on Windows | 0.3 |
| 7 | steps | Install on Linux | 0.75 |
| 8 | content | Install on macOS | 0.3 |
| 9 | content | How ripe is each game? | 0.3 |
| 10 | nav | How ripe is each game? | 0.4 |
| 11 | content | Fully ripe | 0.3 |
| 12 | nav | Fully ripe | 0.4 |
| 13 | content | Getting sweet | 0.3 |
| 14 | nav | Getting sweet | 0.4 |
| 15 | content | Still ripening | 0.3 |
| 16 | nav | Still ripening | 0.4 |
| 17 | content | It changes fast | 0.3 |
| 18 | nav | It changes fast | 0.4 |
| 19 | feature-grid | What's under the skin | 0.8 |

## Material Language

**Label:** `mixed` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.596 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 10 |

## Imagery Style

**Label:** `photography` (confidence 0.15)
**Counts:** total 10, svg 0, icon 2, screenshot-like 0, photo-like 3
**Dominant aspect:** square-ish
**Radius profile on images:** soft

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Figtree Variable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
