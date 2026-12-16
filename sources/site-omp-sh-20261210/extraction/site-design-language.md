# Design Language: omp — a coding agent with the IDE wired in

> Extracted from `https://omp.sh/` on December 10, 2026
> 332 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f84fcc` | rgb(248, 79, 204) | hsl(316, 92%, 64%) | 5 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#ffcfff` | `#ffbfff` | `#ffa7fe` | `#ff84e9` | **`#f84fcc`** | `#d629ad` | `#b90594` | `#9a007a` | `#810066` | `#6b0054` | `#410031` |
| neutral | `#f4f5f9` | `#e9e9ed` | `#d8d9dd` | `#bfc0c5` | `#9e9fa4` | `#818287` | **`#626368`** | `#55565b` | `#46464a` | `#38383c` | `#1e1f21` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#000000` | `#f5f5f5` | 19.26:1 | AAA |
| `surface.raised` | `#09090b` | `#f5f5f5` | 18.25:1 | AAA |
| `action.primary` | `#f84fcc` | `#000000` | 6.98:1 | AA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#050507` — 74%
- `#09090b` — 25%
- `#ffffff` — 1%
- `#f84fcc` — 0%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#f5f5f5` | hsl(0, 0%, 96%) | 455 |
| `#626368` | hsl(230, 3%, 40%) | 177 |
| `#c3c4c7` | hsl(225, 3%, 77%) | 11 |
| `#ffffff` | hsl(0, 0%, 100%) | 8 |
| `#09090b` | hsl(240, 10%, 4%) | 3 |

### Background Colors

Used on large-area elements: `#000000`, `#09090b`, `#050507`

### Text Colors

Text color palette: `#f5f5f5`, `#c3c4c7`, `#f84fcc`, `#626368`, `#000000`, `#00dbe4`

### Gradients

```css
background-image: conic-gradient(oklch(1 0 0 / 0.03) 90deg, rgba(0, 0, 0, 0) 90deg, rgba(0, 0, 0, 0) 180deg, oklch(1 0 0 / 0.03) 180deg, oklch(1 0 0 / 0.03) 270deg, rgba(0, 0, 0, 0) 270deg), none;
```

```css
background-image: repeating-linear-gradient(rgba(0, 0, 0, 0.4) 0px, rgba(0, 0, 0, 0.4) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 3px);
```

```css
background-image: linear-gradient(105deg, oklch(0.81 0.14 200 / 0.42) 38%, oklch(0.97 0 0) 50%, oklch(0.81 0.14 200 / 0.42) 62%);
```

```css
background-image: linear-gradient(to top, rgb(9, 9, 11) 0%, oklab(0.140765 0.00119585 -0.00421971 / 0.55) 50%, rgba(0, 0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#f5f5f5` | text, border | 455 |
| `#626368` | text, border | 177 |
| `#050507` | background, text, border | 21 |
| `#c3c4c7` | text, border | 11 |
| `#ffffff` | border, background | 8 |
| `#f84fcc` | background, text, border | 5 |
| `#09090b` | background | 3 |
| `#00dbe4` | text, border | 2 |

## Typography

### Font Families

- **Geist** — used for all (41 elements)
- **JetBrains Mono** — used for mono (2 elements)

### Type System

- **Scale ratio** — 1.067 (minor second), anchored at 8px · 100% of sizes sit on the ladder
- **Measure** — ~56 characters per line (comfortable, low confidence from 1 sample)
- **Fluid type** — 8 clamp/viewport font sizes, 12px → 70px

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `h1` | 67.84px / 4.24rem | 500 | 66.4832px | -2.0352px |
| `title-1` | 17.28px / 1.08rem | 400 | 28.08px | normal |
| `title-2` | 17px / 1.0625rem | 600 | 25.5px | -0.425px |
| `title-3` | 16px / 1rem | 400 | 24px | normal |
| `title-4` | 15px / 0.9375rem | 700 | 22.5px | -0.375px |
| `title-5` | 13.44px / 0.84rem | 400 | 20.832px | -0.1344px |
| `title-6` | 12px / 0.75rem | 400 | 18px | 2.16px |
| `title-7` | 11px / 0.6875rem | 400 | 16.5px | 2.64px |
| `title-8` | 10px / 0.625rem | 400 | 15px | 2.2px |
| `body` | 8px / 0.5rem | 400 | 12px | 0.8px |

### Fluid Declarations

```css
.text-\[clamp\(2\.4rem\,1\.2rem\+3\.8vw\,4\.4rem\)\] { font-size: clamp(2.4rem, 1.2rem + 3.8vw, 4.4rem); }
.text-\[clamp\(2rem\,1\.4rem\+2vw\,3\.2rem\)\] { font-size: clamp(2rem, 1.4rem + 2vw, 3.2rem); }
.prose h2 { font-size: clamp(1.5rem, 1.2rem + 0.8vw, 1.95rem); }
.prose h3 { font-size: clamp(1.18rem, 1.05rem + 0.4vw, 1.4rem); }
.text-\[clamp\(1rem\,0\.92rem\+0\.25vw\,1\.12rem\)\] { font-size: clamp(1rem, 0.92rem + 0.25vw, 1.12rem); }
.text-\[clamp\(0\.98rem\,0\.92rem\+0\.3vw\,1\.08rem\)\] { font-size: clamp(0.98rem, 0.92rem + 0.3vw, 1.08rem); }
.prose { font-size: clamp(0.97rem, 0.9rem + 0.2vw, 1.04rem); }
.terminal { font-size: clamp(0.78rem, 0.6rem + 0.3vw, 0.9rem); }
```

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 67.84px | 4.24rem | 500 | 66.4832px | -2.0352px | h1, span, br |
| 17.28px | 1.08rem | 400 | 28.08px | normal | p |
| 17px | 1.0625rem | 600 | 25.5px | -0.425px | span |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 15px | 0.9375rem | 700 | 22.5px | -0.375px | span |
| 13.44px | 0.84rem | 400 | 20.832px | -0.1344px | span, code |
| 12px | 0.75rem | 400 | 18px | 2.16px | a, svg, path, span |
| 11px | 0.6875rem | 400 | 16.5px | 2.64px | p, button, span |
| 10px | 0.625rem | 400 | 15px | 2.2px | span, p, nav, a |
| 8px | 0.5rem | 400 | 12px | 0.8px | span |

### Heading Scale

```css
h1 { font-size: 67.84px; font-weight: 500; line-height: 66.4832px; }
```

### Body Text

```css
body { font-size: 8px; font-weight: 400; line-height: 12px; }
```

### Font Weights in Use

`400` (322x), `500` (7x), `600` (2x), `700` (1x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-8 | 8px | 0.5rem |
| spacing-12 | 12px | 0.75rem |
| spacing-16 | 16px | 1rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--color-ink-1: #0a0a0c;
--accent: oklch(70% .24 340);
--tw-border-style: solid;
--accent-2: oklch(81% .14 200);
--tw-ring-offset-width: 0px;
--color-ink-9: oklch(97% 0 0);
--bg: #000;
--tw-inset-ring-shadow: 0 0 #0000;
--color-cyan: oklch(81% .14 200);
--color-ink-5: oklch(50% .008 280);
--bg-elev: #0a0a0c;
--color-magenta: oklch(70% .24 340);
--color-ink-0: #000;
--color-ink-7: oklch(82% .005 280);
--tw-ring-offset-color: #fff;
```

### Spacing

```css
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--tracking-tight: -.025em;
--leading-relaxed: 1.625;
--font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
--font-weight-bold: 700;
--default-font-family: "Geist", ui-sans-serif, system-ui, sans-serif;
--font-weight-medium: 500;
--font-mono: "JetBrains Mono", ui-monospace, monospace;
--font-display: "Geist", ui-sans-serif, system-ui, sans-serif;
--font-weight-semibold: 600;
--font-brand: "Geist", ui-sans-serif, system-ui, sans-serif;
--default-mono-font-family: "JetBrains Mono", ui-monospace, monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
--tw-inset-shadow: 0 0 #0000;
```

### Other

```css
--tw-gradient-from: rgba(0, 0, 0, 0);
--rule-strong: oklch(100% 0 0/.14);
--tw-gradient-to: rgba(0, 0, 0, 0);
--fg-faint: oklch(50% .008 280);
--lightningcss-light: ;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-translate-x: 0;
--tw-gradient-via-position: 50%;
--tw-outline-style: solid;
--fg-dim: oklch(82% .005 280);
--selection: oklch(70% .24 340/.32);
--fg: oklch(97% 0 0);
--lightningcss-dark: ;
--tw-translate-z: 0;
--tw-gradient-to-position: 100%;
--tw-gradient-via: rgba(0, 0, 0, 0);
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--tw-translate-y: 0;
--blur-md: 12px;
--tw-gradient-from-position: 0%;
--rule: oklch(100% 0 0/.08);
```

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.4, 0, 0.2, 1)`

**Durations:** `0.3s`, `0.15s`

### Common Transitions

```css
transition: all;
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), display 0.15s cubic-bezier(0.4, 0, 0.2, 1), content-visibility 0.15s cubic-bezier(0.4, 0, 0.2, 1), overlay 0.15s cubic-bezier(0.4, 0, 0.2, 1), pointer-events 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**sunray-sweep**
```css
@keyframes sunray-sweep {
  0% { text-shadow: none; background-position: 100% 0px; }
  8% { text-shadow: 0 0 16px color-mix(in oklch, var(--accent-2) 65%, transparent); }
  18%, 100% { text-shadow: none; background-position: 0px 0px; }
}
```

**marquee-drift**
```css
@keyframes marquee-drift {
  100% { transform: translate(-50%); }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (22 instances)

```css
.buttons {
  background-color: rgb(5, 5, 7);
  color: oklch(0.5 0.008 280);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Links (8 instances)

```css
.links {
  color: oklch(0.97 0 0);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigation {
  color: oklch(0.97 0 0);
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
  color: oklch(0.97 0 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Tabs (5 instances)

```css
.tabs {
  color: oklch(0.5 0.008 280);
  font-size: 11px;
  font-weight: 400;
  padding-top: 4px;
  padding-right: 10px;
  border-color: oklch(0.7 0.24 340);
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: oklch(0.97 0 0);
  padding: 4px 10px 4px 10px;
  border-radius: 0px;
  border: 0px 0px 1px solid oklch(0.7 0.24 340);
  font-size: 11px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: oklch(0.82 0.005 280);
  padding: 0px 14px 0px 14px;
  border-radius: 0px;
  border: 0px 0px 0px 1px solid oklch(1 0 0 / 0.08);
  font-size: 11px;
  font-weight: 400;
```

### Button — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgb(5, 5, 7);
  color: oklch(0.5 0.008 280);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid oklch(0.5 0.008 280);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**18 grid containers** and **20 flex containers** detected.

### The System

- **Content column** — 640px wide
  - Width ladder: 640px · 1280px
- **Section rhythm** — 96px vertical padding (ladder: 96px · 112px)
- **Gap scale** — 1px · 4px · 6px · 10px · 12px · 16px · 20px · 24px
- **Fluid layout** — 1 clamp/viewport declarations

```css
.p-\[4vmin\] { padding: 4vmin; }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1280px | 160px |
| 640px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 9x |
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 56px;
gap: 1px;
grid-template-columns: 56px;
grid-template-columns: 56px;
grid-template-columns: 56px;
grid-template-columns: 56px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 16x |
| column/nowrap | 2x |
| row/wrap | 2x |

**Gap values:** `1px`, `4px`, `6px`, `10px`, `12px 24px`, `16px`, `20px`, `24px`

## Interaction States

### Button States

**"curl"**
```css
/* Focus */
outline: 3px none oklch(0.97 0 0) → 2px solid oklab(0.822737 -0.121084 -0.0440711);
```

**"brew"**
```css
/* Hover */
color: oklch(0.5 0.008 280) → oklab(0.794689 0.000909445 -0.00515772);
outline: 3px none oklch(0.5 0.008 280) → 3px none oklab(0.794689 0.000909445 -0.00515772);
```
```css
/* Focus */
color: oklch(0.5 0.008 280) → oklch(0.82 0.005 280);
outline: 3px none oklch(0.5 0.008 280) → 2px solid oklab(0.811624 -0.110046 -0.0409047);
```

**"bun"**
```css
/* Hover */
color: oklch(0.5 0.008 280) → oklab(0.794568 0.000909643 -0.00515884);
outline: 3px none oklch(0.5 0.008 280) → 3px none oklab(0.794568 0.000909643 -0.00515884);
```
```css
/* Focus */
color: oklch(0.5 0.008 280) → oklch(0.82 0.005 280);
outline: 3px none oklch(0.5 0.008 280) → 2px solid oklab(0.811631 -0.109961 -0.0408769);
```

### Link Hover

```css
color: oklch(0.82 0.005 280) → oklch(0.97 0 0);
border-color: oklch(0.82 0.005 280) → oklch(0.97 0 0);
outline: 3px none oklch(0.82 0.005 280) → 3px none oklch(0.97 0 0);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 1 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#f84fcc` | 6.98:1 | AA |

## Design System Score

**Overall: 94/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 90/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 381 duplicate CSS declarations

## Gradients

**4 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| conic | — | 6 | complex |
| repeating-linear | — | 4 | bold |
| linear | 105deg | 3 | bold |
| linear | to top | 3 | bold |

```css
background: conic-gradient(oklch(1 0 0 / 0.03) 90deg, rgba(0, 0, 0, 0) 90deg, rgba(0, 0, 0, 0) 180deg, oklch(1 0 0 / 0.03) 180deg, oklch(1 0 0 / 0.03) 270deg, rgba(0, 0, 0, 0) 270deg);
background: repeating-linear-gradient(rgba(0, 0, 0, 0.4) 0px, rgba(0, 0, 0, 0.4) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 3px);
background: linear-gradient(105deg, oklch(0.81 0.14 200 / 0.42) 38%, oklch(0.97 0 0) 50%, oklch(0.81 0.14 200 / 0.42) 62%);
background: linear-gradient(to top, rgb(9, 9, 11) 0%, oklab(0.140765 0.00119585 -0.00421971 / 0.55) 50%, rgba(0, 0, 0, 0) 100%);
```

## Z-Index Map

**2 unique z-index values** across 1 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,40 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .l.g.:.h.i.d.d.e.n, div.a.b.s.o.l.u.t.e. .l.e.f.t.-.5. .t.o.p.-.1./.2. .z.-.1.0. .h.i.d.d.e.n. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2. .l.g.:.b.l.o.c.k, header.f.i.x.e.d. .i.n.s.e.t.-.x.-.0. .t.o.p.-.0. .z.-.4.0. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .d.u.r.a.t.i.o.n.-.3.0.0. .b.o.r.d.e.r.-.b. .b.o.r.d.e.r.-.t.r.a.n.s.p.a.r.e.n.t |

## SVG Icons

**12 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 1 |
| md | 10 |

**Icon colors:** `url(#pi-mark-1-grad)`, `rgb(0, 0, 0)`, `currentColor`, `white`, `black`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist | google-fonts | 300, 300 700, 700 | normal |
| JetBrains Mono | google-fonts | 400, 500, 600 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 104 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (104x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `md` | `300ms` | 300 |

### Easing Families

- **custom** (29 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `sunray-sweep` | custom | text-shadow, background-position | 1 |
| `marquee-drift` | slide | transform | 2 |

## Component Anatomy

### button — 14 instances

**Slots:** label
**Sizes:** sm

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **curl** (1)
- **brew** (1)
- **bun** (1)
- **ps** (1)
- **mise** (1)
- **copy** (1)

### Button Copy Patterns

- "curl" (1×)
- "brew" (1×)
- "bun" (1×)
- "ps1" (1×)
- "mise" (1×)
- "copy
✓ copied" (1×)
- "01" (1×)
- "02" (1×)
- "03" (1×)
- "04" (1×)

### Sample Headings

> A coding agent
with the
IDE wired in.
> A coding agent
with the
IDE wired in.

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** omp is a coding agent for the terminal: subagents, plan mode, LSP, DAP, hindsight memory, hashline edits, and time-traveling rules — with a native Rust engine doing the heavy lifting. Built by Stencil

## Section Roles

Reading order (top→bottom): hero → hero → nav → nav → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | hero | A coding agent
with the
IDE wired in. | 0.85 |
| 3 | hero | A coding agent
with the
IDE wired in. | 0.85 |
| 4 | footer | — | 0.95 |
| 5 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.278 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 4 |

## Imagery Style

**Label:** `mixed` (confidence 0.019)
**Counts:** total 104, svg 104, icon 104, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.638)

Evidence:
- tailwind-like class density 63%

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
