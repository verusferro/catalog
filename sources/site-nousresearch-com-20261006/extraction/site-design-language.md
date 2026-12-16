# Design Language: Nous Research

> Extracted from `https://web.archive.org/web/20261006195825if_/https://nousresearch.com/` on December 10, 2026
> 895 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000f2` | rgb(0, 0, 242) | hsl(240, 100%, 47%) | 301 |
| Secondary | `#000091` | rgb(0, 0, 145) | hsl(240, 100%, 28%) | 390 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#b7f2ff` | `#a5e5ff` | `#8cd1ff` | `#68b3ff` | `#3d89ff` | `#1b63ff` | `#0949ff` | **`#0000f2`** | `#0022c5` | `#0015a7` | `#000269` |
| secondary | `#cbf5ff` | `#bce9ff` | `#a5d7ff` | `#86bcff` | `#5f98ff` | `#4077fb` | `#2e60db` | `#1f4bb9` | `#153b9d` | **`#000091`** | `#031752` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#0000f2` | `#f5f5f5` | 8.44:1 | AAA |
| `surface.raised` | `#f5f5f5` | `#000000` | 19.26:1 | AAA |
| `action.primary` | `#0000f2` | `#f5f5f5` | 8.44:1 | AAA |
| `action.secondary` | `#000091` | `#f5f5f5` | 13.67:1 | AAA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#0000f2` — 76%
- `#f2f2f2` — 24%
- `#ffffff` — 0%
- `#000091` — 0%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#f2f2f2` | hsl(0, 0%, 95%) | 775 |
| `#000000` | hsl(0, 0%, 0%) | 324 |
| `#ffffff` | hsl(0, 0%, 100%) | 3 |

### Background Colors

Used on large-area elements: `#0000f2`, `#f5f5f5`

### Text Colors

Text color palette: `#0000f2`, `#f5f5f5`, `#000091`, `#f2f2f2`, `#000000`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0), rgb(0, 0, 242) 86%);
```

```css
background-image: radial-gradient(180px 180px at 50% 0%, rgb(242, 242, 242), rgba(0, 0, 0, 0) 100%);
```

```css
background-image: radial-gradient(120px 240px at 0% 65.3881%, rgb(242, 242, 242), rgba(0, 0, 0, 0)), radial-gradient(120px 240px at 100% 65.3881%, rgb(242, 242, 242), rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(rgb(0, 0, 145), rgb(0, 0, 145));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#f2f2f2` | text, border, background | 775 |
| `#000091` | text, border, background | 390 |
| `#000000` | text, border | 324 |
| `#0000f2` | background, text, border | 301 |
| `#ffffff` | background | 3 |

## Typography

### Font Families

- **Rules Condensed** — used for all (111 elements)
- **Rules Variable** — used for all (20 elements)
- **Rules Gothic Compressed** — used for all (17 elements)
- **Aeonik Fono Pro TRIAL** — used for all (7 elements)
- **Rules Gothic Condensed** — used for body (4 elements)
- **Rules Extended** — used for body (3 elements)

### Type System

- **Scale ratio** — irregular (15 distinct sizes, no modular ratio fits)
- **Measure** — ~154 characters per line (wide, low confidence from 1 sample)
- **Fluid type** — none; sizes are fixed per breakpoint

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `display` | 329.109px / 20.5693rem | 400 | 329.109px | normal |
| `title-1` | 304px / 19rem | 400 | 304px | normal |
| `title-2` | 290.711px / 18.1694rem | 400 | 290.711px | normal |
| `h2` | 80px / 5rem | 500 | 80px | normal |
| `title-3` | 72px / 4.5rem | 400 | 66.24px | normal |
| `h3` | 48px / 3rem | 400 | 52.8px | normal |
| `title-4` | 36px / 2.25rem | 500 | 32.4px | normal |
| `title-5` | 32px / 2rem | 500 | 38.4px | normal |
| `title-6` | 15px / 0.9375rem | 400 | 21px | normal |
| `h1` | 14px / 0.875rem | 400 | 21px | normal |
| `body` | 13px / 0.8125rem | 400 | 19.5px | normal |
| `body-sm` | 12px / 0.75rem | 400 | 12px | 0.48px |
| `micro` | 11px / 0.6875rem | 400 | 11px | normal |
| `sm-3` | 10px / 0.625rem | 400 | 10px | normal |
| `sm-4` | 9px / 0.5625rem | 700 | 12.6px | 0.36px |

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 329.109px | 20.5693rem | 400 | 329.109px | normal | span |
| 304px | 19rem | 400 | 304px | normal | span |
| 290.711px | 18.1694rem | 400 | 290.711px | normal | span |
| 80px | 5rem | 500 | 80px | normal | h2 |
| 72px | 4.5rem | 400 | 66.24px | normal | span |
| 48px | 3rem | 400 | 52.8px | normal | h3 |
| 36px | 2.25rem | 500 | 32.4px | normal | span, h2 |
| 32px | 2rem | 500 | 38.4px | normal | h3, p |
| 15px | 0.9375rem | 400 | 21px | normal | p, a, span, button |
| 14px | 0.875rem | 400 | 21px | normal | html, head, script, link |
| 13px | 0.8125rem | 400 | 19.5px | normal | button, span, img, p |
| 12px | 0.75rem | 400 | 12px | 0.48px | span |
| 11px | 0.6875rem | 400 | 11px | normal | span, p |
| 10px | 0.625rem | 400 | 10px | normal | kbd, span |
| 9px | 0.5625rem | 700 | 12.6px | 0.36px | p, span |

### Heading Scale

```css
h2 { font-size: 80px; font-weight: 500; line-height: 80px; }
h3 { font-size: 48px; font-weight: 400; line-height: 52.8px; }
h2 { font-size: 36px; font-weight: 500; line-height: 32.4px; }
h3 { font-size: 32px; font-weight: 500; line-height: 38.4px; }
h1 { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Body Text

```css
body { font-size: 13px; font-weight: 400; line-height: 19.5px; }
```

### Font Weights in Use

`400` (818x), `500` (73x), `700` (4x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-5 | 5px | 0.3125rem |
| spacing-6 | 6px | 0.375rem |
| spacing-7 | 7px | 0.4375rem |
| spacing-8 | 8px | 0.5rem |
| spacing-10 | 10px | 0.625rem |
| spacing-12 | 12px | 0.75rem |
| spacing-13 | 13px | 0.8125rem |
| spacing-16 | 16px | 1rem |
| spacing-18 | 18px | 1.125rem |
| spacing-20 | 20px | 1.25rem |
| spacing-35 | 35px | 2.1875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-55 | 55px | 3.4375rem |
| spacing-60 | 60px | 3.75rem |
| spacing-77 | 77px | 4.8125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 41 |
| sm | 5px | 14 |
| full | 50px | 2 |

## Elevation

3 levels from 3 raw shadows · neutral tint

**xs** — blur 0px, y 1px, used 1× · 5 layers
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, color(srgb 0 0 0.94902 / 0.15) 0px 1px 0px 0px;
```

**sm** — blur 2px, y 1px, used 3× · 2 layers
```css
box-shadow: color(srgb 0 0 0.568627 / 0.12) 0px 1px 0px 0px, color(srgb 0 0 0.568627 / 0.07) 0px 1px 2px 0px;
```

**md** — blur 50px, y 0px, used 1×
```css
box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 50px 0px;
```

## CSS Custom Properties

### Colors

```css
--primary-50: #ebf5ff;
--primary-100: #e1effe;
--primary-200: #c3ddfd;
--primary-300: #a4cafe;
--primary-400: #76a9fa;
--primary-500: #3f83f8;
--primary-600: #1c64f2;
--primary-700: #1a56db;
--primary-800: #1e429f;
--primary-900: #233876;
--hermes-color-blue: #0000f2;
--hermes-color-white: #f2f2f2;
--hermes-color-red: #f20000;
--hermes-color-orange: #f27900;
--hermes-color-yellow: #f2f200;
--hermes-color-neon: #79f200;
--hermes-color-green: #00f279;
--hermes-color-cyan: #00f2f2;
--hermes-color-indigo: #7900f2;
--hermes-color-magenta: #f200f2;
--hermes-color-pink: #f20079;
--hermes-color-neutral: #616191;
--hermes-color-base: var(--hermes-color-blue);
--hpv2-chart-h: 360px;
--hpv2-chart-skel-h: 533px;
--hpv2-skel-card: 130px;
--admin-chart-h: 420px;
--hermes-primary: var(--hermes-color-blue);
--hermes-primary-20: var(--hermes-primary);
--hermes-accent: var(--hermes-color-yellow);
--hermes-bg: var(--hermes-primary);
--hermes-bg-primary: var(--hermes-white);
--hermes-bg-primary-pressed: var(--hermes-white-20);
--hermes-bg-secondary: var(--hermes-white-20);
--hermes-bg-ghost: transparent;
--hermes-bg-pressed: var(--hermes-bg-secondary);
--hermes-bg-card: var(--hermes-grey-50);
--hermes-fg-secondary: var(--hermes-white-60);
--hermes-fg-on-primary: var(--hermes-primary);
--foreground: var(--hermes-fg);
--foreground-base: var(--hermes-white);
--foreground-alpha: 1;
--text-primary: var(--hermes-fg);
--text-secondary: var(--hermes-fg-secondary);
--text-on-accent: var(--hermes-primary);
--selection-bg: var(--hermes-accent);
--destructive: #f0949e;
--hermes-outline-muted: var(--hermes-white-dark-40);
--hermes-outline-inset-muted: 1px 0 0 0 var(--hermes-outline-muted), -1px 0 0 0 var(--hermes-outline-muted), 0 1px 0 0 var(--hermes-outline-muted), 0 -1px 0 0 var(--hermes-outline-muted);
--hermes-dropdown-bg: var(--hermes-white);
--hermes-dropdown-fg-muted: var(--hermes-grey-500);
--color-neutral-600: lab(34.924% 0 0);
--color-neutral-300: lab(84.92% 0 -.0000119209);
--tw-inset-ring-shadow: 0 0 #0000;
--color-cyan-700: lab(44.7267% -21.5987 -26.118);
--color-cyan-200: lab(91.0821% -24.0435 -12.8306);
--color-gray-500: #6b7280;
--color-amber-300: lab(86.4156% 6.13147 78.3961);
--color-white: #fff;
--color-sky-600: lab(51.7754% -11.4712 -49.8349);
--color-slate-400: lab(65.5349% -2.25151 -14.5072);
--color-lime-200: lab(94.0718% -22.5338 42.5238);
--color-fuchsia-200: lab(87.7108% 19.9958 -18.2054);
--color-sky-300: lab(80.3307% -20.2945 -31.385);
--color-lime-800: lab(37.7655% -25.1694 43.0683);
--color-emerald-900: lab(28.8637% -26.9249 5.45986);
--color-slate-600: lab(35.5623% -1.74978 -15.4316);
--color-rose-900: lab(29.7104% 51.514 12.6253);
--color-gray-950: lab(1.90334% .278696 -5.48866);
--color-emerald-50: lab(97.8462% -6.94966 1.85487);
--color-border: ;
--color-amber-100: lab(95.916% -1.21653 23.111);
--color-violet-50: lab(96.2416% 2.28849 -5.51657);
--tw-ring-shadow: 0 0 #0000;
--color-neutral-500: lab(48.496% 0 0);
--color-amber-600: lab(60.3514% 40.5624 87.1228);
--color-slate-900: lab(7.78673% 1.82345 -15.0537);
--tw-border-spacing-x: 0px;
--color-violet-900: lab(24.3783% 45.7525 -61.4902);
--color-emerald-600: lab(55.0481% -49.9246 15.93);
--color-lime-300: lab(89.9218% -35.6546 68.5254);
--color-rose-100: lab(92.8221% 9.86832 2.60075);
--color-emerald-100: lab(94.9004% -17.0769 5.63836);
--tw-ring-offset-width: 0px;
--color-rose-800: lab(34.6481% 60.802 20.1957);
--color-amber-800: lab(37.8822% 37.1699 52.2718);
--color-hermes-fg: #f2f2f2;
--color-lime-500: lab(75.3197% -46.6547 86.1778);
--color-cyan-800: lab(36.5114% -17.1989 -21.6292);
--color-violet-700: lab(35.2783% 67.9912 -88.793);
--tw-ring-offset-shadow: 0 0 #0000;
--color-lime-700: lab(47.246% -32.2589 55.8249);
--color-indigo-950: lab(12.4853% 14.9672 -31.3418);
--color-lime-900: lab(31.9931% -20.7654 33.7379);
--color-sky-100: lab(94.3709% -4.56053 -8.23453);
--color-rose-50: lab(96.2369% 4.94155 1.28011);
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-violet-100: lab(93.0838% 4.35197 -9.88284);
--color-rose-300: lab(76.6339% 38.3549 9.68835);
--color-rose-600: lab(49.1882% 81.577 36.0311);
--color-gray-900: #111827;
--color-sky-950: lab(17.8299% -5.31271 -21.1584);
--color-hermes: #0000f2;
--color-cyan-600: lab(55.1767% -26.7496 -30.5139);
--color-lime-400: lab(83.7876% -45.0447 88.4738);
--color-red-950: lab(13.003% 29.04 16.7519);
--color-fuchsia-900: lab(27.755% 48.6174 -34.3553);
--color-sky-200: lab(88.6983% -11.3978 -16.8488);
--color-blue-950: lab(15.6723% 8.86232 -32.2945);
--color-amber-200: lab(91.7203% -.505269 49.9084);
--color-rose-200: lab(86.806% 19.1909 4.07754);
--color-violet-600: lab(41.088% 68.9966 -91.995);
--color-slate-500: lab(48.0876% -2.03595 -16.5814);
--color-neutral-200: lab(90.952% 0 -.0000119209);
--color-popover: ;
--color-teal-950: lab(16.6371% -15.3183 -3.81732);
--color-emerald-200: lab(90.2247% -31.039 9.47084);
--color-violet-800: lab(29.3188% 57.7986 -76.1493);
--color-neutral-700: lab(27.036% 0 0);
--color-sky-50: lab(97.3623% -2.33802 -4.13098);
--color-rose-950: lab(14.2323% 34.0086 9.80922);
--color-cyan-50: lab(98.3304% -5.97432 -2.62108);
--color-cyan-500: lab(67.805% -35.3952 -30.2018);
--color-sky-400: lab(70.687% -23.6078 -45.9483);
--color-hermes-accent: #f2f200;
--color-emerald-500: lab(66.9756% -58.27 19.5419);
--color-rose-700: lab(41.1651% 71.6251 30.3087);
--color-amber-700: lab(47.2709% 42.9082 69.2966);
--color-amber-900: lab(31.2288% 30.2627 40.0378);
--color-violet-200: lab(87.0888% 8.53688 -19.4189);
--color-hermes-paper: #f2f2f2;
--tw-border-style: solid;
--color-cyan-900: lab(30.372% -13.1853 -18.7887);
--color-black: #000;
--color-neutral-400: lab(66.128% -.0000298023 .0000119209);
--tw-border-spacing-y: 0px;
--color-emerald-800: lab(35.3675% -33.1188 8.04002);
--color-cyan-400: lab(76.6045% -40.9406 -29.6231);
--color-cyan-300: lab(85.3886% -36.7636 -21.5716);
--color-amber-400: lab(80.1641% 16.6016 99.2089);
--color-emerald-300: lab(83.9203% -48.7124 13.8849);
--color-emerald-700: lab(44.4871% -41.0396 11.0361);
--color-sky-800: lab(35.164% -9.57692 -34.4068);
--color-lime-600: lab(61.1055% -41.0235 73.1483);
--tw-ring-offset-color: #fff;
--color-slate-50: lab(98.1434% -.369519 -1.05966);
--color-emerald-950: lab(15.0582% -17.9507 2.38369);
--color-sky-900: lab(29.1959% -8.34689 -28.2453);
--color-cyan-100: lab(95.3146% -13.8285 -6.84732);
--color-slate-950: lab(1.76974% 1.32743 -9.28855);
--color-slate-100: lab(96.286% -.852436 -2.46847);
--color-lime-100: lab(96.8662% -11.7133 22.0854);
--color-amber-950: lab(15.8111% 20.9107 23.3752);
--color-gray-200: #e5e7eb;
--color-neutral-800: lab(15.204% 0 -.00000596046);
--color-amber-50: lab(98.6252% -.635922 8.42309);
```

### Spacing

```css
--hpv2-label-size: var(--hpv2-type-label);
--hpv2-rail-art-size: 978px;
--hpv2-nav-group-gap: max(0px, calc(15px - 2 * var(--hpv2-nav-row-pad)));
--space-2xs: .125rem;
--space-xs: .25rem;
--space-s: .5rem;
--space-m: .5rem;
--space-l: .75rem;
--space-xl: .75rem;
--space-2xl: 1rem;
--space-3xl: 1.5rem;
--space-4xl: 2rem;
--space-5xl: 2.5rem;
--space-section-h: .75rem;
--space-section-white: .5rem;
--space-section-v: 3.5rem;
--type-h1-size: 52px;
--type-h2-size: 36px;
--type-h3-size: 28px;
--type-h4-size: var(--hpv2-type-subtitle);
--type-button-size: var(--hpv2-type-label);
--type-body-xl-size: var(--hpv2-type-body);
--type-body-size: var(--hpv2-type-body);
--type-caption-size: var(--hpv2-type-small);
--tw-space-x-reverse: 0;
--tw-space-y-reverse: 0;
--spacing: .25rem;
```

### Typography

```css
--font-rules-gothic-cnd: "Rules Gothic Condensed", "Rules Variable", sans-serif;
--font-display: var(--font-rules-gothic-cmp);
--font-subtitle: var(--font-rules-gothic-cnd);
--font-extended: var(--font-mono);
--font-body: var(--font-aeonik-fono);
--font-ui: var(--font-body);
--font-mono: "Rules Condensed", "Rules Variable", sans-serif;
--font-rules-extended: "Rules Extended", "Rules Variable", sans-serif;
--font-rules-gothic-cmp: "Rules Gothic Compressed", "Rules Variable", sans-serif;
--font-aeonik-fono: "Aeonik Fono Pro TRIAL", var(--font-mono);
--hpv2-font-meta: var(--font-aeonik-fono);
--font-code: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
--font-rules: var(--font-body);
--font-sans: var(--font-body);
--hpv2-identity-leading: 1.3;
--hpv2-textarea-min-h: 60px;
--hpv2-fps-meter-text: 11px;
--text-tertiary: var(--hermes-white-60);
--text-disabled: var(--hermes-white-60);
--type-h1-tracking: -.02em;
--type-h2-tracking: 0;
--type-h3-tracking: 0;
--type-h4-tracking: 0;
--type-button-tracking: 0;
--type-caption-tracking: 0;
--text-base--line-height: calc(1.5 / 1);
--tracking-wider: .05em;
--nw-u-text: 1px;
--text-sm: .875rem;
--text-lg: 1.125rem;
--default-font-family: "Aeonik Fono Pro TRIAL", "Rules Condensed", "Rules Variable", sans-serif;
--tracking-tighter: -.05em;
--font-weight-extrabold: 800;
--text-sm--line-height: calc(1.25 / .875);
--text-3xl--line-height: calc(2.25 / 1.875);
--text-xs: .75rem;
--tracking-widest: .1em;
--text-3xl: 1.875rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-base: 1rem;
--default-mono-font-family: "Rules Condensed", "Rules Variable", sans-serif;
--font-weight-bold: 700;
--font-weight-extralight: 200;
--text-xs--line-height: calc(1 / .75);
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-2xl--line-height: calc(2 / 1.5);
--text-xl--line-height: calc(1.75 / 1.25);
--leading-tight: 1.25;
--text-4xl--line-height: calc(2.5 / 2.25);
--tracking-tight: -.025em;
--text-2xl: 1.5rem;
--text-5xl--line-height: 1;
--leading-normal: 1.5;
--text-lg--line-height: calc(1.75 / 1.125);
--font-weight-light: 300;
--tracking-wide: .025em;
--font-weight-semibold: 600;
--text-4xl: 2.25rem;
--tracking-normal: 0em;
--text-5xl: 3rem;
```

### Shadows

```css
--hpv2-shadow-ink: var(--hermes-blue-dark-60);
--hpv2-shadow-menu: 0 4px 2px var(--hpv2-shadow-ink);
--hpv2-shadow-menu-up: 0 -4px 2px var(--hpv2-shadow-ink);
--hpv2-shadow-overlay: 0 2.5px 8.5px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-popout: 0 4px 40px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-feature: inset 0 -2px 2px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-lift: 0 2px 8px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-lift-strong: 0 2px 8px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-press: inset 0 1px 4px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-press-strong: inset 0 1px 4px 0 var(--hpv2-shadow-ink);
--hpv2-shadow-hair: inset 0 0 0 .5px var(--hpv2-brand,var(--hermes-primary,#0000f2));
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
--tw-inset-shadow-alpha: 100%;
--drop-shadow-md: 0 3px 3px #0000001f;
```

### Radii

```css
--radius-sm: .25rem;
--radius-md: .375rem;
--radius-lg: .5rem;
--radius-2xl: 1rem;
--radius-xs: .125rem;
--radius-xl: .75rem;
```

### Other

```css
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;
--red-50: #fdf2f2;
--red-100: #fde8e8;
--red-200: #fbd5d5;
--red-300: #f8b4b4;
--red-400: #f98080;
--red-500: #f05252;
--red-600: #e02424;
--red-700: #c81e1e;
--red-800: #9b1c1c;
--red-900: #771d1d;
--orange-50: #fff8f1;
--orange-100: #feecdc;
--orange-200: #fcd9bd;
--orange-300: #fdba8c;
--orange-400: #ff8a4c;
--orange-500: #ff5a1f;
--orange-600: #d03801;
--orange-700: #b43403;
--orange-800: #8a2c0d;
--orange-900: #771d1d;
--yellow-50: #fdfdea;
--yellow-100: #fdf6b2;
--yellow-200: #fce96a;
--yellow-300: #faca15;
--yellow-400: #e3a008;
--yellow-500: #c27803;
--yellow-600: #9f580a;
--yellow-700: #8e4b10;
--yellow-800: #723b13;
--yellow-900: #633112;
--green-50: #f3faf7;
--green-100: #def7ec;
--green-200: #bcf0da;
--green-300: #84e1bc;
--green-400: #31c48d;
--green-500: #0e9f6e;
--green-600: #057a55;
--green-700: #046c4e;
--green-800: #03543f;
--green-900: #014737;
--teal-50: #edfafa;
--teal-100: #d5f5f6;
--teal-200: #afecef;
--teal-300: #7edce2;
--teal-400: #16bdca;
--teal-500: #0694a2;
--teal-600: #047481;
--teal-700: #036672;
--teal-800: #05505c;
--teal-900: #014451;
--blue-50: #ebf5ff;
--blue-100: #e1effe;
--blue-200: #c3ddfd;
--blue-300: #a4cafe;
--blue-400: #76a9fa;
--blue-500: #3f83f8;
--blue-600: #1c64f2;
--blue-700: #1a56db;
--blue-800: #1e429f;
--blue-900: #233876;
--indigo-50: #f0f5ff;
--indigo-100: #e5edff;
--indigo-200: #cddbfe;
--indigo-300: #b4c6fc;
--indigo-400: #8da2fb;
--indigo-500: #6875f5;
--indigo-600: #5850ec;
--indigo-700: #5145cd;
--indigo-800: #42389d;
--indigo-900: #362f78;
--purple-50: #f6f5ff;
--purple-100: #edebfe;
--purple-200: #dcd7fe;
--purple-300: #cabffd;
--purple-400: #ac94fa;
--purple-500: #9061f9;
--purple-600: #7e3af2;
--purple-700: #6c2bd9;
--purple-800: #5521b5;
--purple-900: #4a1d96;
--pink-50: #fdf2f8;
--pink-100: #fce8f3;
--pink-200: #fad1e8;
--pink-300: #f8b4d9;
--pink-400: #f17eb8;
--pink-500: #e74694;
--pink-600: #d61f69;
--pink-700: #bf125d;
--pink-800: #99154b;
--pink-900: #751a3d;
--hermes-layer-dark: #000;
--hermes-layer-light: #fff;
--hermes-layer-2: 2%;
--hermes-layer-dark-2: var(--hermes-layer-dark);
--hermes-layer-light-2: var(--hermes-layer-light);
--hermes-layer-5: 5%;
--hermes-layer-dark-5: var(--hermes-layer-dark);
--hermes-layer-light-5: var(--hermes-layer-light);
--hermes-layer-10: 10%;
--hermes-layer-dark-10: var(--hermes-layer-dark);
--hermes-layer-light-10: var(--hermes-layer-light);
--hermes-layer-20: 20%;
--hermes-layer-dark-20: var(--hermes-layer-dark);
--hermes-layer-light-20: var(--hermes-layer-light);
--hermes-layer-40: 40%;
--hermes-layer-dark-40: var(--hermes-layer-dark);
--hermes-layer-light-40: var(--hermes-layer-light);
--hermes-layer-60: 60%;
--hermes-layer-dark-60: var(--hermes-layer-dark);
--hermes-layer-light-60: var(--hermes-layer-light);
--hermes-layer-80: 80%;
--hermes-layer-dark-80: var(--hermes-layer-dark);
--hermes-layer-light-80: var(--hermes-layer-light);
--hermes-layer-90: 90%;
--hermes-layer-dark-90: var(--hermes-layer-dark);
--hermes-layer-light-90: var(--hermes-layer-light);
--hermes-layer-98: 98%;
--hermes-layer-dark-98: var(--hermes-layer-dark);
--hermes-layer-light-98: var(--hermes-layer-light);
--hermes-tone-dark-2: var(--hermes-color-base);
--hermes-tone-dark-5: var(--hermes-color-base);
--hermes-tone-dark-10: var(--hermes-color-base);
--hermes-tone-dark-20: var(--hermes-color-base);
--hermes-tone-dark-40: var(--hermes-color-base);
--hermes-tone-dark-60: var(--hermes-color-base);
--hermes-tone-dark-80: var(--hermes-color-base);
--hermes-tone-dark-90: var(--hermes-color-base);
--hermes-tone-dark-98: var(--hermes-color-base);
--hermes-tone-light-2: var(--hermes-color-base);
--hermes-tone-light-5: var(--hermes-color-base);
--hermes-tone-light-10: var(--hermes-color-base);
--hermes-tone-light-20: var(--hermes-color-base);
--hermes-tone-light-40: var(--hermes-color-base);
--hermes-tone-light-60: var(--hermes-color-base);
--hermes-tone-light-80: var(--hermes-color-base);
--hermes-tone-light-90: var(--hermes-color-base);
--hermes-tone-light-98: var(--hermes-color-base);
--hermes-blue-dark-2: var(--hermes-tone-dark-2);
--hermes-blue-dark-5: var(--hermes-tone-dark-5);
--hermes-blue-dark-10: var(--hermes-tone-dark-10);
--hermes-blue-dark-20: var(--hermes-tone-dark-20);
--hermes-blue-dark-40: var(--hermes-tone-dark-40);
--hermes-blue-dark-60: var(--hermes-tone-dark-60);
--hermes-blue-dark-80: var(--hermes-tone-dark-80);
--hermes-blue-dark-90: var(--hermes-tone-dark-90);
--hermes-blue-dark-98: var(--hermes-tone-dark-98);
--hermes-blue-light-2: var(--hermes-tone-light-2);
--hermes-blue-light-5: var(--hermes-tone-light-5);
--hermes-blue-light-10: var(--hermes-tone-light-10);
--hermes-blue-light-20: var(--hermes-tone-light-20);
--hermes-blue-light-40: var(--hermes-tone-light-40);
--hermes-blue-light-60: var(--hermes-tone-light-60);
--hermes-blue-light-80: var(--hermes-tone-light-80);
--hermes-blue-light-90: var(--hermes-tone-light-90);
--hermes-blue-light-98: var(--hermes-tone-light-98);
--hermes-white-dark-2: var(--hermes-color-white);
--hermes-white-dark-5: var(--hermes-color-white);
--hermes-white-dark-40: var(--hermes-color-white);
--hpv2-type-hero: 108px;
--hpv2-type-heading: 80px;
--hpv2-type-subheading: 48px;
--hpv2-type-title: 36px;
--hpv2-type-subtitle: 20px;
--hpv2-type-legend: 9px;
--hpv2-type-label: 14px;
--hpv2-type-label-sm: 12px;
--hpv2-type-body: 16px;
--hpv2-type-small: 13px;
--hpv2-type-meta: 12px;
--hpv2-type-info: 10px;
--hpv2-sheet-w: 360px;
--hpv2-sidebar-w: 320px;
--hpv2-rail-collapsed-w: 72px;
--hpv2-banner-h: 70px;
--hpv2-tile: 32px;
--hpv2-chip-h: 18px;
--hpv2-icon: 16px;
--hpv2-rail-inset: 10px;
--hpv2-menu-w: 300px;
--hpv2-dialog-lg: 440px;
--hpv2-dialog-xl: 560px;
--hpv2-dialog-wide: 880px;
--hpv2-copy-col: var(--hpv2-sheet-w);
--hpv2-copy-max: 680px;
--hpv2-art-h: 296.678px;
--hpv2-art-band-max: 490px;
--hpv2-tier-art-h: 120px;
--hpv2-topup-art-h: 543px;
--hpv2-topup-art-w: 620px;
--hpv2-stat-h: 82px;
--hpv2-usage-arrow-h: 38px;
--hpv2-graph-btn: 26.88px;
--hpv2-switch-h: 19px;
--hpv2-switch-glyph: 10px;
--hpv2-field-glyph: 14.4px;
--hpv2-field-chip-h: 16px;
--hpv2-btn-icon-m: 29px;
--hpv2-btn-icon-s: 21px;
--hpv2-btn-prefix-s: 14px;
--hpv2-badge-h: 28px;
--hpv2-composer-tile: 23px;
--hpv2-search-glyph: 11px;
--hpv2-chevron-h: 6px;
--hpv2-chevron-w: 10px;
--hpv2-sheet-chevron: 13px;
--hpv2-tick: 15.223px;
--hpv2-wordmark-collapsed-h: 45.714px;
--hpv2-wordmark-expanded-h: 85.714px;
--hpv2-wordmark-expanded-w: 60px;
--hpv2-cta-adorn-inset: 9px;
--hpv2-nav-rule-inset: 12px;
--hpv2-swatch-w: 12px;
--hpv2-menu-rule-my: 7px;
--hpv2-table-gutter: 2px;
--hpv2-micro: 5px;
--hpv2-list-indent: 15px;
--hpv2-ghost-nudge: 44px;
--hpv2-steps-inset: 20px;
--hpv2-popout-top: 100px;
--hpv2-popout-art: 352px;
--hpv2-gutter-lg: 40px;
--hpv2-gutter-sm: 24px;
--hpv2-policy-max-h: 320px;
--hpv2-invite-min-h: 320px;
--hpv2-invite-min-w: 240px;
--hpv2-spend-avatar: 28px;
--hpv2-tab-rule: 2px;
--hpv2-hair: .5px;
--hpv2-nudge: 1px;
--hpv2-cap-nudge: .5px;
--hpv2-skel-legend: 10px;
--hpv2-skel-share: 34px;
--hpv2-skel-row: 44px;
--hpv2-skel-header: 32px;
--hpv2-skel-title: 48px;
--hpv2-skel-strip: 86px;
--hpv2-skel-eyebrow: 22px;
--hpv2-skel-lead: 40px;
--hpv2-skel-chip: 29px;
--hpv2-skel-caption: 14px;
--hpv2-display-phone: 48px;
--hpv2-display-stat-md: 36px;
--hpv2-display-stat-sm: 32px;
--hpv2-display-stat-xs: 28px;
--hpv2-display-hero-sm: 56px;
--hpv2-balance-well-h: 70px;
--hpv2-note-max: 280px;
--hpv2-skel-legend-w: 120px;
--hpv2-palette-max-h: min(420px, 50vh);
--hpv2-nav-row-gutter: 20px;
--hpv2-nav-row-pad: 4px;
--hpv2-topup-art-top: calc(50% + 75px);
--hpv2-topup-art-left: calc(50% - 10px);
--hpv2-popout-max-w: calc(100vw - 20px);
--hpv2-popout-max-h: calc(100dvh - 120px);
--hpv2-popout-art-top: calc(50% - 20px);
--hpv2-popout-art-left: calc(50% + 50px);
--admin-timeline-cols: 180px 150px 1fr;
--hpv2-u-anchor: .58px;
--hpv2-type-12: var(--hpv2-type-label-sm);
--hpv2-type-13: var(--hpv2-type-small);
--hpv2-type-14: var(--hpv2-type-label);
--hpv2-type-14-4: var(--hpv2-type-label);
--hpv2-type-15: var(--hpv2-type-body);
--hpv2-type-16: var(--hpv2-type-body);
--hpv2-type-12-48: var(--hpv2-type-small);
--hpv2-type-13-44: var(--hpv2-type-small);
--hpv2-track-08: 0px;
--hpv2-copy-indent: clamp(0px, 100% - 440px, 160px);
--hpv2-copy-indent-narrow: clamp(0px, 100% - 260px, 160px);
--hpv2-rail-art-pos: right -220px top -102px;
--hpv2-icon-grid-min: 88px;
--hpv2-track-14: 0px;
--hpv2-track-16: 0px;
--admin-page-max: 1600px;
--admin-wide: 1400px;
--admin-meta: 11px;
--admin-caption: 10px;
--admin-cell: 180px;
--admin-lookup: 200px;
--admin-pre: 420px;
--admin-code: 260px;
--admin-field-min: 200px;
--hermes-frame: var(--hermes-blue-dark-40);
--hermes-white: var(--hermes-color-white);
--hermes-white-60: var(--hermes-white);
--hermes-white-20: var(--hermes-white);
--hermes-grey-50: var(--hermes-blue-light-98);
--hermes-grey-100: var(--hermes-white-dark-2);
--hermes-grey-500: var(--hermes-color-neutral);
--hermes-gesso: var(--hermes-white-dark-5);
--hermes-paper: var(--hermes-color-white);
--hermes-surface-dark: var(--hermes-blue-dark-80);
--hermes-frame-dark: var(--hermes-color-blue);
--hermes-surface-inset: var(--hermes-layer-dark-10);
--hermes-surface-inset-strong: var(--hermes-layer-dark-20);
--hermes-fg: var(--hermes-white);
--hermes-line: var(--hermes-white);
--hermes-line-divider: var(--hermes-white-20);
--background: var(--hermes-bg);
--background-base: var(--hermes-primary);
--background-alpha: 1;
--midground: var(--hermes-fg);
--midground-base: var(--hermes-white);
--midground-alpha: 1;
--selection-fg: var(--hermes-primary);
--success: #8cc4a7;
--warning: #ddba7d;
--type-h1-line: 1;
--type-h2-line: 1.1;
--type-h3-line: .9;
--type-h4-line: 1.4;
--type-button-line: 1;
--type-body-xl-line: 1.6;
--type-body-line: 1.6;
--type-caption-line: 1.5;
--hermes-outline-w: .5px;
--hermes-dropdown-fg: var(--hermes-primary);
--hermes-dropdown-hover: var(--hermes-grey-100);
--hermes-dropdown-action-hover: var(--hermes-primary-20);
--hermes-field-h: 35.2px;
--vsq: calc(.5vw + .5vh);
--nw-duration-hint: .18s;
--nw-duration-menu-scale: .36s;
--nw-duration-promo-underline: .45s;
--nw-duration-menu-delay: .16s;
--nw-duration-nav-underline: .22s;
--nw-duration-fold-hover: .2s;
--nw-duration-reveal: .48s;
--nw-duration-none: 0s;
--nw-ease-arrival: cubic-bezier(.16,1,.3,1);
--nw-ease-fold: cubic-bezier(.65,0,.35,1);
--nw-ease-departure: cubic-bezier(.4,0,1,1);
--nw-ease-results: cubic-bezier(.22,1,.36,1);
--nw-ease-position: cubic-bezier(.2,.8,.2,1);
--nw-theme-blue: #000091;
--nw-theme-focus: #88f;
--nw-theme-glitch-dark: #080819;
--nw-theme-glitch-ink: #080819cc;
--nw-theme-glitch-line: #aaaaff40;
--nw-theme-glitch-light: #aaf6;
--background-image-arrow-down-icon: url(data:image/svg+xml,%3Csvg%20aria-hidden%3D%22true%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2010%206%22%3E%3Cpath%20stroke%3D%22%236B7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m1%201%204%204%204-4%22%2F%3E%3C%2Fsvg%3E);
--tw-enter-scale: 1;
--tw-exit-translate-y: 0;
--tw-gradient-to-position: 100%;
--tw-scale-y: 1;
--hw-teams-stage: color-mix(in srgb, #0000f2 80%, #000);
--container-6xl: 72rem;
--background-image-check-icon: url(data:image/svg+xml,%3Csvg%20aria-hidden%3D%27true%27%20xmlns%3D%27http://www.w3.org/2000/svg%27%20fill%3D%27none%27%20viewBox%3D%270%200%2016%2012%27%3E%3Cpath%20stroke%3D%27white%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%20stroke-width%3D%273%27%20d%3D%27M1%205.917%205.724%2010.5%2015%201.5%27/%3E%3C/svg%3E);
--tw-exit-translate-x: 0;
--tw-enter-blur: 0;
--container-xl: 36rem;
--fit-captured-length: 0px;
--tw-animation-direction: normal;
--tw-divide-x-reverse: 0;
--tw-exit-rotate: 0;
--container-sm: 24rem;
--tw-gradient-from-position: 0%;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--wm-toolbar-height: 65px;
--container-2xs: 18rem;
--blur-md: 12px;
--tw-enter-translate-x: 0;
--container-4xl: 56rem;
--tw-enter-opacity: 1;
--container-md: 28rem;
--aspect-video: 16 / 9;
--tw-animation-delay: 0s;
--container-roster: 768px;
--tw-outline-style: solid;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-gradient-via-position: 50%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--container-xs: 20rem;
--background-image-dash-icon: url(data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2016%2012%22%3E%3Cpath%20stroke%3D%22white%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%223%22%20d%3D%22M0.5%206h14%22%2F%3E%3C%2Fsvg%3E);
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--tw-translate-z: 0;
--nw-u: 1px;
--tw-gradient-via: rgba(0, 0, 0, 0);
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--tw-content: "";
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--blur-xl: 24px;
--tw-scale-z: 1;
--container-lg: 32rem;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--nw-wing-fold: 0;
--container-5xl: 64rem;
--hw-teams-stroke: color-mix(in srgb, #0000f2 80%, #fff);
--animate-spin: spin 1s linear infinite;
--tw-divide-y-reverse: 0;
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-enter-translate-y: 0;
--tw-scale-x: 1;
--u: 0.58px;
--container-7xl: 80rem;
```

### Dependencies

```css
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-layer-dark;
0: --hermes-layer-light;
0: --hermes-color-blue;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-color-base;
0: --hermes-tone-dark-2;
0: --hermes-tone-dark-5;
0: --hermes-tone-dark-10;
0: --hermes-tone-dark-20;
0: --hermes-tone-dark-40;
0: --hermes-tone-dark-60;
0: --hermes-tone-dark-80;
0: --hermes-tone-dark-90;
0: --hermes-tone-dark-98;
0: --hermes-tone-light-2;
0: --hermes-tone-light-5;
0: --hermes-tone-light-10;
0: --hermes-tone-light-20;
0: --hermes-tone-light-40;
0: --hermes-tone-light-60;
0: --hermes-tone-light-80;
0: --hermes-tone-light-90;
0: --hermes-tone-light-98;
0: --hermes-color-white;
0: --hermes-color-white;
0: --hermes-color-white;
0: --font-rules-gothic-cmp;
0: --font-rules-gothic-cnd;
0: --font-mono;
0: --font-aeonik-fono;
0: --font-body;
0: --font-mono;
0: --font-aeonik-fono;
0: --font-body;
0: --font-body;
0: --hpv2-sheet-w;
0: --hermes-blue-dark-60;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-shadow-ink;
0: --hpv2-brand;
1: --hermes-primary;
0: --hpv2-type-label;
0: --hpv2-type-label-sm;
0: --hpv2-type-small;
0: --hpv2-type-label;
0: --hpv2-type-label;
0: --hpv2-type-body;
0: --hpv2-type-body;
0: --hpv2-type-small;
0: --hpv2-type-small;
0: --hpv2-nav-row-pad;
0: --hermes-color-blue;
0: --hermes-blue-dark-40;
0: --hermes-primary;
0: --hermes-color-white;
0: --hermes-white;
0: --hermes-white;
0: --hermes-blue-light-98;
0: --hermes-white-dark-2;
0: --hermes-color-neutral;
0: --hermes-white-dark-5;
0: --hermes-color-white;
0: --hermes-color-yellow;
0: --hermes-blue-dark-80;
0: --hermes-color-blue;
0: --hermes-primary;
0: --hermes-white;
0: --hermes-white-20;
0: --hermes-white-20;
0: --hermes-bg-secondary;
0: --hermes-grey-50;
0: --hermes-layer-dark-10;
0: --hermes-layer-dark-20;
0: --hermes-white;
0: --hermes-white-60;
0: --hermes-primary;
0: --hermes-white;
0: --hermes-white-20;
0: --hermes-bg;
0: --hermes-primary;
0: --hermes-fg;
0: --hermes-white;
0: --hermes-fg;
0: --hermes-white;
0: --hermes-fg;
0: --hermes-fg-secondary;
0: --hermes-white-60;
0: --hermes-white-60;
0: --hermes-primary;
0: --hermes-accent;
0: --hermes-primary;
0: --hpv2-type-subtitle;
0: --hpv2-type-label;
0: --hpv2-type-body;
0: --hpv2-type-body;
0: --hpv2-type-small;
0: --hermes-white-dark-40;
0: --hermes-outline-muted;
1: --hermes-outline-muted;
2: --hermes-outline-muted;
3: --hermes-outline-muted;
0: --hermes-white;
0: --hermes-primary;
0: --hermes-grey-500;
0: --hermes-grey-100;
0: --hermes-primary-20;
```

### Semantic

```css
--green-50: #f3faf7;
--green-100: #def7ec;
--green-200: #bcf0da;
--green-300: #84e1bc;
--green-400: #31c48d;
--green-500: #0e9f6e;
--green-600: #057a55;
--green-700: #046c4e;
--green-800: #03543f;
--green-900: #014737;
--hermes-color-green: #00f279;
--success: #8cc4a7;
--yellow-50: #fdfdea;
--yellow-100: #fdf6b2;
--yellow-200: #fce96a;
--yellow-300: #faca15;
--yellow-400: #e3a008;
--yellow-500: #c27803;
--yellow-600: #9f580a;
--yellow-700: #8e4b10;
--yellow-800: #723b13;
--yellow-900: #633112;
--hermes-color-yellow: #f2f200;
--warning: #ddba7d;
--color-amber-300: lab(86.4156% 6.13147 78.3961);
--color-amber-100: lab(95.916% -1.21653 23.111);
--color-amber-600: lab(60.3514% 40.5624 87.1228);
--color-amber-800: lab(37.8822% 37.1699 52.2718);
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-amber-200: lab(91.7203% -.505269 49.9084);
--color-amber-700: lab(47.2709% 42.9082 69.2966);
--color-amber-900: lab(31.2288% 30.2627 40.0378);
--color-amber-400: lab(80.1641% 16.6016 99.2089);
--color-amber-950: lab(15.8111% 20.9107 23.3752);
--color-amber-50: lab(98.6252% -.635922 8.42309);
--red-50: #fdf2f2;
--red-100: #fde8e8;
--red-200: #fbd5d5;
--red-300: #f8b4b4;
--red-400: #f98080;
--red-500: #f05252;
--red-600: #e02424;
--red-700: #c81e1e;
--red-800: #9b1c1c;
--red-900: #771d1d;
--hermes-color-red: #f20000;
--destructive: #f0949e;
--fit-captured-length: 0px;
--color-red-950: lab(13.003% 29.04 16.7519);
--blue-50: #ebf5ff;
--blue-100: #e1effe;
--blue-200: #c3ddfd;
--blue-300: #a4cafe;
--blue-400: #76a9fa;
--blue-500: #3f83f8;
--blue-600: #1c64f2;
--blue-700: #1a56db;
--blue-800: #1e429f;
--blue-900: #233876;
--hermes-color-blue: #0000f2;
--hermes-blue-dark-2: var(--hermes-tone-dark-2);
--hermes-blue-dark-5: var(--hermes-tone-dark-5);
--hermes-blue-dark-10: var(--hermes-tone-dark-10);
--hermes-blue-dark-20: var(--hermes-tone-dark-20);
--hermes-blue-dark-40: var(--hermes-tone-dark-40);
--hermes-blue-dark-60: var(--hermes-tone-dark-60);
--hermes-blue-dark-80: var(--hermes-tone-dark-80);
--hermes-blue-dark-90: var(--hermes-tone-dark-90);
--hermes-blue-dark-98: var(--hermes-tone-dark-98);
--hermes-blue-light-2: var(--hermes-tone-light-2);
--hermes-blue-light-5: var(--hermes-tone-light-5);
--hermes-blue-light-10: var(--hermes-tone-light-10);
--hermes-blue-light-20: var(--hermes-tone-light-20);
--hermes-blue-light-40: var(--hermes-tone-light-40);
--hermes-blue-light-60: var(--hermes-tone-light-60);
--hermes-blue-light-80: var(--hermes-tone-light-80);
--hermes-blue-light-90: var(--hermes-tone-light-90);
--hermes-blue-light-98: var(--hermes-tone-light-98);
--hpv2-type-info: 10px;
--nw-theme-blue: #000091;
--color-blue-950: lab(15.6723% 8.86232 -32.2945);
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| xs | 360px | max-width |
| 414px | 414px | max-width |
| sm | 480px | max-width |
| sm | 520px | max-width |
| sm | 600px | max-width |
| sm | 640px | max-width |
| sm | 700px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| md | 800px | max-width |
| lg | 960px | max-width |
| lg | 1023px | max-width |
| lg | 1050px | max-width |
| lg | 1054px | max-width |
| lg | 1055px | min-width |
| 1150px | 1150px | max-width |
| 1163px | 1163px | max-width |
| 1200px | 1200px | max-width |
| 1399px | 1399px | max-width |
| 2xl | 1600px | min-width |
| 1601px | 1601px | min-width |

## Transitions & Animations

**Easing functions:** `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.4, 0, 0.2, 1)`, `ease`

**Durations:** `0.18s`, `0.3s`, `0.15s`, `1.27s`, `2.33s`, `0.2s`, `0.6s`, `0.36s`, `0.7s`

### Common Transitions

```css
transition: all;
transition: opacity 0.18s;
transition: translate 0.3s cubic-bezier(0, 0, 0.2, 1), visibility 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.15s, background-color 0.15s;
transition: background-color 0.15s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0, 0, 0.2, 1), color 0.15s cubic-bezier(0, 0, 0.2, 1), transform 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 1.27s, filter 1.27s;
transition: opacity 2.33s, filter 2.33s;
transition: text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), background-color 0.15s cubic-bezier(0, 0, 0.2, 1), border-color 0.15s cubic-bezier(0, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0, 0, 0.2, 1), fill 0.15s cubic-bezier(0, 0, 0.2, 1), stroke 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: transform 0.2s;
```

### Keyframe Animations

**enter**
```css
@keyframes enter {
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0), var(--tw-enter-translate-y,0), 0) scale3d(var(--tw-enter-scale,1), var(--tw-enter-scale,1), var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0)); }
}
```

**exit**
```css
@keyframes exit {
  100% { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0), var(--tw-exit-translate-y,0), 0) scale3d(var(--tw-exit-scale,1), var(--tw-exit-scale,1), var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0)); }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**caret-blink**
```css
@keyframes caret-blink {
  0%, 70%, 100% { opacity: 1; }
  20%, 50% { opacity: 0; }
}
```

**hw-frame-arc**
```css
@keyframes hw-frame-arc {
  0% { transform: translate(-10%, -10%); }
  100% { transform: translate(-50%, -50%); }
}
```

**hw-frame-bloom**
```css
@keyframes hw-frame-bloom {
  0%, 68%, 92%, 100% { opacity: 0.48; }
  80% { opacity: 0.9; }
}
```

**hermes-button-border**
```css
@keyframes hermes-button-border {
  0% { transform: translate(-10%, -10%); }
  100% { transform: translate(-50%, -50%); }
}
```

**dialog-chrome-module__z6635G__modalEnter**
```css
@keyframes dialog-chrome-module__z6635G__modalEnter {
  0% { transform: translate(110%); }
  100% { transform: translate(0px); }
}
```

**dialog-chrome-module__z6635G__modalFade**
```css
@keyframes dialog-chrome-module__z6635G__modalFade {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (31 instances)

```css
.buttons {
  background-color: color(srgb 0 0 0 / 0.02);
  color: rgb(0, 0, 242);
  font-size: 14px;
  font-weight: 400;
  padding-top: 10px;
  padding-right: 12px;
  border-radius: 1.75px;
}
```

### Cards (21 instances)

```css
.cards {
  background-color: color(srgb 0 0 0.759216);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 50px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.inputs {
  color: rgb(0, 0, 145);
  border-color: rgb(0, 0, 145);
  border-radius: 0px;
  font-size: 13px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (61 instances)

```css
.links {
  color: rgb(242, 242, 242);
  font-size: 13px;
  font-weight: 400;
}
```

### Navigation (43 instances)

```css
.navigation {
  background-color: rgb(245, 245, 245);
  color: rgb(245, 245, 245);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, color(srgb 0 0 0.94902 / 0.15) 0px 1px 0px 0px;
}
```

### Footer (39 instances)

```css
.footer {
  background-color: rgb(0, 0, 242);
  color: rgb(242, 242, 242);
  padding-top: 7px;
  padding-bottom: 7px;
  font-size: 13px;
}
```

### Modals (1 instances)

```css
.modals {
  border-radius: 1.75px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (3 instances)

```css
.dropdowns {
  background-color: rgba(255, 255, 255, 0.98);
  border-radius: 0px;
  border-color: rgb(0, 0, 242);
  padding-top: 0px;
}
```

### Badges (45 instances)

```css
.badges {
  background-color: color(srgb 0 0 0 / 0.02);
  color: rgb(242, 242, 242);
  font-size: 13px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 5.25px;
  border-radius: 0px 1.75px 1.75px 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 242);
  padding: 10px 12px 10px 12px;
  border-radius: 1.75px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 145);
  padding: 12px 12px 12px 16px;
  border-radius: 1.75px;
  border: 2px solid color(srgb 0.95 0.95 0.978431);
  font-size: 13px;
  font-weight: 400;
```

### Button — 7 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: color(srgb 0 0 0 / 0.02);
  color: rgb(0, 0, 242);
  padding: 13px 12px 13px 12px;
  border-radius: 3px;
  border: 0px solid rgba(0, 0, 0, 0);
  font-size: 15px;
  font-weight: 500;
```

**Variant 2** (2 instances)

```css
  background: rgb(0, 0, 242);
  color: rgb(242, 242, 242);
  padding: 13px 12px 13px 12px;
  border-radius: 3px;
  border: 0px solid rgb(242, 242, 242);
  font-size: 15px;
  font-weight: 500;
```

### Button — 7 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 242);
  padding: 1.25px 1.25px 1.25px 1.25px;
  border-radius: 3px;
  border: 0px solid rgb(0, 0, 242);
  font-size: 15px;
  font-weight: 500;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(242, 242, 242);
  padding: 1.25px 1.25px 1.25px 1.25px;
  border-radius: 3px;
  border: 0px solid rgb(242, 242, 242);
  font-size: 15px;
  font-weight: 500;
```

### Link — 10 instances, 1 variant

**Variant 1** (10 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 145);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 145);
  font-size: 14px;
  font-weight: 400;
```

### Card — 10 instances, 1 variant

**Variant 1** (10 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 145);
  padding: 9.92188px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 145);
  font-size: 12px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(242, 242, 242);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(242, 242, 242);
  font-size: 15px;
  font-weight: 500;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 145);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 145);
  font-size: 14px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 145);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 145);
  font-size: 13px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 145);
  padding: 4px 4px 4px 4px;
  border-radius: 1.75px;
  border: 0px solid rgb(0, 0, 145);
  font-size: 13px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 245);
  padding: 4px 12px 4px 8px;
  border-radius: 1.75px;
  border: 0px solid rgb(245, 245, 245);
  font-size: 13px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 245);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(245, 245, 245);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**45 grid containers** and **162 flex containers** detected.

### The System

- **Content column** — 1234px wide, 77px gutters (6% edge density)
  - Width ladder: 1080px · 1234px
- **Column system** — 2 columns
- **Section rhythm** — 60px vertical padding (ladder: 18px · 35px · 60px · 77px · 119px)
- **Gap scale** — 4px · 5.25px · 8px · 9.92188px · 14px · 17.5px · 21px · 39.6875px
- **Fluid layout** — 12 clamp/viewport declarations

```css
.w-screen { width: 100vw; }
.max-w-\[calc\(100vw-1rem\)\] { max-width: calc(-1rem + 100vw); }
.max-w-\[calc\(100vw-2\*var\(--hpv2-frame\)\)\] { max-width: calc(100vw - 2 * var(--hpv2-frame)); }
:is(.calendar-module__hzUySW__popup.hermes-portal-v2, .hermes-portal-v2 .calendar-module__hzUySW__popup) { max-width: calc(-32px + 100vw); }
.dialog-chrome-module__z6635G__formPanel { width: min(400px, 100vw); }
.dialog-chrome-module__z6635G__formPanel { max-width: 100vw; }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1233.6px | 76.8px |
| 100% | 0px |
| 1080px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 23x |
| 2-column | 7x |
| 6-column | 4x |
| 3-column | 3x |
| 4-column | 3x |
| 5-column | 2x |
| 10-column | 1x |

### Grid Templates

```css
grid-template-columns: 1190.62px;
gap: 39.6875px;
grid-template-columns: 1080px;
gap: 29.7656px;
grid-template-columns: 325px 325px 325px 325px 325px 325px 325px 325px 325px 325px;
gap: 40px;
grid-template-columns: 333.531px 333.547px 333.531px;
gap: normal 39.6875px;
grid-template-columns: 360px 755.312px;
gap: 20px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 133x |
| column/nowrap | 28x |
| row/wrap | 1x |

**Gap values:** `normal 21px`, `normal 39.6875px`, `4px`, `5.25px`, `6px`, `8px`, `9.92188px`, `10px`, `14px`, `14.8828px`, `16px`, `17.5px`, `19.8438px`, `20px`, `21px 70px`, `29.7656px`, `39.6875px`, `40px`, `59.5313px`, `69.4532px`, `79.375px`

## Interaction States

### Button States

**"Nous"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → color(srgb 0 0 0.94902 / 0.04);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 242);
opacity: 0.8 → 1;
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → color(srgb 0 0 0.94902 / 0.04);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 242);
opacity: 0.8 → 1;
outline: 3px none rgb(0, 0, 242) → 1px dashed rgb(0, 0, 242);
```

**"Hermes"**
```css
/* Hover */
opacity: 0.8 → 1;
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → color(srgb 0 0 0.94902 / 0.04);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 242);
opacity: 0.8 → 1;
outline: 3px none rgb(0, 0, 242) → 1px dashed rgb(0, 0, 242);
```

**"Community"**
```css
/* Hover */
opacity: 0.8 → 1;
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → color(srgb 0 0 0.94902 / 0.04);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 242);
opacity: 0.8 → 1;
outline: 3px none rgb(0, 0, 242) → 1px dashed rgb(0, 0, 242);
```

### Link Hover

```css
opacity: 1 → 0.6;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 83/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 6 font families — consider limiting to 2 (heading + body)
- 258 !important rules — prefer specificity over overrides
- 7078 duplicate CSS declarations

## Gradients

**5 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| linear | — | 2 | brand |

```css
background: linear-gradient(rgba(0, 0, 0, 0), rgb(0, 0, 242) 86%);
background: radial-gradient(180px 180px at 50% 0%, rgb(242, 242, 242), rgba(0, 0, 0, 0) 100%);
background: radial-gradient(120px 240px at 0% 65.3881%, rgb(242, 242, 242), rgba(0, 0, 0, 0));
background: radial-gradient(120px 240px at 100% 65.3881%, rgb(242, 242, 242), rgba(0, 0, 0, 0));
background: linear-gradient(rgb(0, 0, 145), rgb(0, 0, 145));
```

## Z-Index Map

**10 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,210 | div.h.w.-.f.r.a.m.e. .m.a.x.-.m.d.:.h.i.d.d.e.n, canvas.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.1.0.1. .h.-.f.u.l.l. .w.-.f.u.l.l, div.h.e.r.m.e.s.-.w.e.b. .m.i.n.-.h.-.d.v.h. .w.-.f.u.l.l. .b.g.-.[.v.a.r.(.-.-.h.e.r.m.e.s.-.p.r.i.m.a.r.y.).]. .t.e.x.t.-.[.v.a.r.(.-.-.h.e.r.m.e.s.-.w.h.i.t.e.).]. .h.w.-.t.e.a.m.s.-.p.a.g.e. .m.y.-.0. .n.w.-.r.e.s.e.a.r.c.h.-.s.h.e.l.l |
| sticky | 50,95 | div.b.g.-.h.e.r.m.e.s.-.p.a.p.e.r. .f.i.x.e.d. .i.n.s.e.t.-.x.-.0. .t.o.p.-.0. .z.-.5.0. .t.e.x.t.-.[.v.a.r.(.-.-.h.e.r.m.e.s.-.p.r.i.m.a.r.y.).]. .s.h.a.d.o.w.-.[.v.a.r.(.-.-.h.w.-.t.e.a.m.s.-.p.a.p.e.r.-.n.a.v.-.r.u.l.e.).]. .t.r.a.n.s.i.t.i.o.n.-.[.t.r.a.n.s.l.a.t.e.,.v.i.s.i.b.i.l.i.t.y.]. .d.u.r.a.t.i.o.n.-.3.0.0. .e.a.s.e.-.o.u.t. .m.o.t.i.o.n.-.r.e.d.u.c.e.:.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e. .m.d.:.i.n.s.e.t.-.x.-.[.v.a.r.(.-.-.h.w.-.t.e.a.m.s.-.p.a.g.e.-.i.n.s.e.t.).]. .m.d.:.t.o.p.-.[.c.a.l.c.(.v.a.r.(.-.-.h.w.-.f.r.a.m.e.).-.1.p.x.).]. .t.r.a.n.s.l.a.t.e.-.y.-.0, header.r.e.l.a.t.i.v.e. .z.-.[.9.0.]. .b.g.-.[.v.a.r.(.-.-.n.w.-.s.t.a.g.e.).]. .t.e.x.t.-.[.v.a.r.(.-.-.n.w.-.i.n.k.).], button.h.e.r.m.e.s.-.b.u.t.t.o.n. .g.r.o.u.p. .r.e.l.a.t.i.v.e. .i.n.l.i.n.e.-.f.l.e.x. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.n.o.n.e. .b.o.r.d.e.r.-.0. .b.g.-.c.l.i.p.-.p.a.d.d.i.n.g. .o.u.t.l.i.n.e.-.n.o.n.e. .s.e.l.e.c.t.-.n.o.n.e. .f.o.n.t.-.[.f.a.m.i.l.y.-.n.a.m.e.:.v.a.r.(.-.-.f.o.n.t.-.m.o.n.o.).]. .t.r.a.c.k.i.n.g.-.[.0...1.e.m.]. .u.p.p.e.r.c.a.s.e. .t.r.a.n.s.i.t.i.o.n.-.[.b.a.c.k.g.r.o.u.n.d.-.c.o.l.o.r.,.b.o.x.-.s.h.a.d.o.w.,.c.o.l.o.r.,.t.r.a.n.s.f.o.r.m.]. .d.u.r.a.t.i.o.n.-.1.5.0. .e.a.s.e.-.o.u.t. .h.o.v.e.r.:.d.u.r.a.t.i.o.n.-.0. .a.c.t.i.v.e.:.s.c.a.l.e.-.[.0...9.8.]. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.n.o.n.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.1. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.m.i.d.g.r.o.u.n.d./.3.0. .d.i.s.a.b.l.e.d.:.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .d.i.s.a.b.l.e.d.:.c.u.r.s.o.r.-.n.o.t.-.a.l.l.o.w.e.d. .h.e.r.m.e.s.-.b.u.t.t.o.n.-.i.c.o.n.-.o.n.l.y. .h.e.r.m.e.s.-.b.u.t.t.o.n.-.s.i.z.e.-.m. .t.e.x.t.-.x.s. .b.g.-.t.r.a.n.s.p.a.r.e.n.t. .t.e.x.t.-.c.u.r.r.e.n.t. .o.p.a.c.i.t.y.-.7.0. .h.o.v.e.r.:.o.p.a.c.i.t.y.-.1.0.0. .d.i.s.a.b.l.e.d.:.o.p.a.c.i.t.y.-.4.0. .d.i.s.a.b.l.e.d.:.s.h.a.d.o.w.-.n.o.n.e. .s.i.z.e.-.[.v.a.r.(.-.-.h.p.v.2.-.b.t.n.-.i.c.o.n.-.m.).]. .l.e.a.d.i.n.g.-.n.o.n.e. .n.w.-.r.e.s.e.a.r.c.h.-.t.h.e.m.e.-.f.o.l.d |
| base | -1,2 | div.n.w.-.o.r.b.-.o.r.b.i.t.s, div.n.w.-.p.r.o.m.p.t.-.a.r.t, main.n.w.-.p.a.g.e.-.b.o.d.y |

## SVG Icons

**10 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 5 |
| xl | 4 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Rules Variable | self-hosted | 100 900 | normal |
| Rules Condensed | self-hosted | 100 900 | normal |
| Rules Extended | self-hosted | 100 900 | normal |
| Rules Gothic Condensed | self-hosted | 300, 400, 500 | normal |
| Rules Gothic Compressed | self-hosted | 400, 500, 600 | normal |
| Aeonik Fono Pro TRIAL | self-hosted | 400 | normal |
| Iconochive-Regular | self-hosted | normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 26 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 11 | objectFit: contain, borderRadius: 0px, shape: square |
| hero | 9 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 8 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (19x), 16:9 (16x), 2.7:1 (6x), 3:2 (4x), 4:3 (3x), 9:16 (3x), 1.98:1 (2x), 2:3 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `180ms` | 180 |
| `md` | `300ms` | 300 |
| `lg` | `600ms` | 600 |
| `xxl` | `1.27s` | 1270 |

### Easing Families

- **ease-out** (34 uses) — `cubic-bezier(0, 0, 0.2, 1)`
- **custom** (6 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-in-out** (1 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `hw-frame-bloom` | fade | opacity | 4 |
| `hw-frame-bloom` | fade | opacity | 4 |

## Component Anatomy

### button — 32 instances

**Slots:** label
**Variants:** outline
**Sizes:** medium · xs

| variant | count | sample label |
|---|---|---|
| default | 24 | NOUS |
| outline | 8 | READ MISSION |

### link — 10 instances


### card — 10 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **nousresearch** (6)
- **hermes** (3)
- **get** (3)
- **nous** (2)
- **community** (2)
- **portal** (2)
- **see** (2)
- **read** (1)

### Button Copy Patterns

- "nous" (2×)
- "hermes" (2×)
- "community" (2×)
- "portal" (2×)
- "hermes : about nous
toggle
⌘
k" (1×)
- "read mission" (1×)
- "the internet's own ai" (1×)
- "learn more" (1×)
- "about hermes" (1×)
- "install via terminal" (1×)

### Sample Headings

> NOUS RESEARCH
> Leading the American Open Source Movement
> Advancing Human Rights and Freedoms
> Understanding the Intelligence Frontier
> Leading the American Open Source Movement
> Advancing Human Rights and Freedoms
> Understanding the Intelligence Frontier

## Page Intent

**Type:** `blog-post` (confidence 0.35)
**Description:** Nous Research is a pioneer in open AI training and research. We created Hermes Agent, the most widely used open source agent harness in the world. We are on a mission to create and proliferate open ac

## Section Roles

Reading order (top→bottom): nav → nav → testimonial → pricing → nav → nav → content → content → content → footer → footer → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | testimonial | NOUS RESEARCH | 0.8 |
| 4 | pricing | — | 0.4 |
| 5 | content | — | 0.3 |
| 6 | footer | — | 0.95 |
| 7 | footer | — | 0.95 |
| 8 | nav | — | 0.9 |
| 9 | content | — | 0.3 |
| 10 | content | — | 0.3 |
| 11 | content | — | 0.3 |
| 12 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.4 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 5 |

## Imagery Style

**Label:** `photography` (confidence 0.34)
**Counts:** total 54, svg 15, icon 4, screenshot-like 0, photo-like 34
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.375)

Evidence:
- tailwind-like class density 41%

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Rules Condensed` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
