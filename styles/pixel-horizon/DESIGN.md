---
name: Pixel Horizon
description: Near-black dev-tool pages with a dithered planet horizon, three-tone grotesk headlines and a tick-mark reading rail.
colors:
  bg: "#050507"
  surface: "#0a0a0a"
  surface-2: "#0f0f10"
  terminal: "#0b101b"
  fg: "#ededed"
  fg-muted: "#a1a1a1"
  fg-dim: "#757575"
  border: "rgba(255,255,255,.09)"
  border-subtle: "rgba(255,255,255,.06)"
  border-strong: "rgba(255,255,255,.16)"
  accent: "#44cfff"
  on-accent: "#041318"
  gradient: "linear-gradient(100deg, #34e4c9, #8f9bff)"
  accent-2: "#f84fcc"
  blue: "#3b6cff"
  success: "#4ade80"
  danger: "#f4644a"
  selection: "color-mix(in oklab, #44cfff 35%, transparent)"
typography:
  display: { family: Geist, weight: 500, tracking: "-0.05em", line-height: 0.97 }
  heading: { family: Geist, weight: 600, tracking: "-0.035em", line-height: 1.2 }
  body: { family: Geist, weight: 400, size: 16px, line-height: 1.7 }
  label: { family: Ioskeley Mono, weight: 400, size: 11px, tracking: "0.14em", case: uppercase }
  section-number: { family: Ioskeley Mono, size: 11px, tracking: "0.06em", color: accent }
rounded:
  chip: 6px
  control: 8px
  card: 12px
  panel: 16px
  pill: 999px
spacing:
  base: 4px
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 160]
motion:
  press: 120ms
  hover: 160ms
  pop: 180ms
  modal: 220ms
  sheet: 400ms
  ease: "cubic-bezier(.2,.7,.2,1)"
  ease-out: "cubic-bezier(.16,1,.3,1)"
  ease-in-out: "cubic-bezier(.77,0,.175,1)"
  stagger: 45ms
  rise: "blur(4px) + 10px down + transparent → none"
components:
  button-primary: "pill, 40px, gradient fill teal→periwinkle, dark text, inset 1px white/22%, glow 0 12px 32px -12px teal/60%"
  button-secondary: "pill, 40px, 1px white/16% border, translucent near-black fill"
  toc: "fixed rail of 2px ticks (16px, active 24px cyan); hover opens a mono list"
  code-chip: "white/6% fill, inset 1px white/13%, 6px radius, mono .88em"
  rule: "1px hairline with a ruler: ticks every 50px, 6px tall"
---

## Overview

Night-mode developer tooling with one big piece of scenery: a dithered planet rim rising from a corner of a grainy black page, with star dust thrown off its edge. Everything else stays small and exact: hairlines, mono labels, numbered sections. The pages read like a terminal that went to design school. [src: site-stencil-so-tern-20261210] [src: site-omp-sh-20261210] [src: site-stencil-so-blog-the-harness-problem-20261210]

Why it feels this way:

1. **A dithered horizon is the only illustration.** A huge circle's edge cuts a corner of the viewport, filled with 2px pixels dithered from a bright rim (teal or blue) into violet or magenta and then black, with white pixel stars scattered just outside the edge. No photos, no blobs, no soft glows. [src: site-stencil-so-tern-20261210] [src: site-omp-sh-20261210]
2. **Headlines speak in three tones.** One grotesk headline split into three lines, each a different brightness: gradient / 46% grey / white on one page, white / grey / magenta on the other. Weight 500, tracking about -0.05em, line height under 1. [src: site-stencil-so-tern-20261210] [src: site-omp-sh-20261210]
3. **Mono numbers do the navigation.** 01-08 index rails, `02` above each h2 in cyan, `01 The Wrong Question` in the TOC, ISO dates. Small, uppercase, wide tracking. [src: site-stencil-so-blog-the-harness-problem-20261210]
4. **Rulers instead of rules.** Section dividers are hairlines with tick marks every 50px, like a measuring tape; the reading TOC is itself a column of ticks. [src: site-stencil-so-blog-the-harness-problem-20261210]
5. **Grain on near-black, not flat black.** The landing pages carry a fine noise over #050507; panels are barely lighter (#0a0a0a, #0b101b) and edged with 6-16% white hairlines rather than shadows. [src: site-stencil-so-tern-20261210]
6. **Colour arrives as light.** The only saturated fills are the gradient pill (with a coloured glow underneath), the cyan active tick, and the horizon. Body copy stays grey. [src: site-stencil-so-tern-20261210]

## Colors

Measured from the live CSS custom properties (`--st-*`) and screenshots.

- **Void `#050507`** page, with grain. The blog uses pure `#000000`; the landing pages `#050507`-`#0d0e0f` under noise. [src: site-omp-sh-20261210]
- **Panel `#0a0a0a`, Panel 2 `#0f0f10`, `#19191b`** raised levels (`--st-surface-1..3`). Terminal mockups use a navy-tinted `#0b101b`. [src: site-stencil-so-blog-the-harness-problem-20261210] [src: site-stencil-so-tern-20261210]
- **Text `#ededed` / `#a1a1a1` / `#96969c`** primary, secondary, and label text. The label and placeholder shade is lifted from the reference's `#757575` for small-text contrast. [src: site-stencil-so-blog-the-harness-problem-20261210]
- **Hairlines** white at 6% / 9% / 14% / 22% (`--st-border-subtle/default/strong/heavy`).
- **Cyan `#44cfff`** the blog's app accent: links, section numbers, active TOC tick, focus ring (`0 0 0 1px cyan, 0 0 0 4px cyan/20%`), `::selection` at 35% with white text. [src: site-stencil-so-blog-the-harness-problem-20261210]
- **Teal `#34e4c9` → Periwinkle `#8f9bff`** the Tern gradient (100deg) on the primary pill and headline line one; teal on mono kickers. [src: site-stencil-so-tern-20261210]
- **Magenta `#f84fcc`** omp's accent: third headline line, active install tab underline, `$` prompt. Used here as `--c-accent-2`. [src: site-omp-sh-20261210]
- **Signal blue `#3b6cff`** second app colour (`--st-app-b`), the rim of the magenta horizon.
- **Green `#4ade80`, Coral `#f4644a`** positive and negative deltas, patch series in the benchmark chart. [src: site-stencil-so-blog-the-harness-problem-20261210]

### Magenta palette

`?palette=omp` uses the omp.sh landing page's black and zinc surfaces, white-to-grey-to-magenta headline, magenta `#f84fcc` action signal, and cyan `#00dbe4` secondary signal. The existing planet uses the magenta horizon treatment in both its live canvas and still fallback. This palette keeps Pixel Horizon's typography and layout. [src: site-omp-sh-20261210]

## Typography

- **Geist** for everything that is not a label (open, on Google Fonts; the sources load it directly). Display 500 at -0.05em, line height ~0.97 (Tern h1 90px/88px, omp 70px/69px). Article h1 600 52px/54px, h2 600 28px at -0.035em, h3 20px. Body 16px/1.7 in `#a1a1a1`. [src: site-stencil-so-tern-20261210]
- **Ioskeley Mono** (the source's "Ioskeley Mono Term", an OFL Iosevka build; self-hosted Regular and Medium) for labels, numbers, code, dates, table heads, TOC entries. Labels are 10-11px uppercase with 0.06em (blog) to 0.14em (landing nav, "CLOSED BETA") tracking. [src: site-stencil-so-blog-the-harness-problem-20261210]
- Section numbers: `counter(chapter, decimal-leading-zero)` in 11px cyan mono, block above the h2.
- Stats use mono at display size (`+15pts`, `10×`, `-61%`). [src: site-stencil-so-blog-the-harness-problem-20261210]

## Layout

- Landing pages are single-viewport scenes: a centred (Tern) or left-aligned (omp) hero over the horizon, nav in the corners, a vertical index rail at one edge (plain numbers on the right for Tern, boxed icons with tiny numbers on the left for omp). [src: site-stencil-so-tern-20261210] [src: site-omp-sh-20261210]
- The blog is a 760px column inside a 1136px frame; nav and footer sit on hairlines that span the frame. The TOC is fixed at `left: calc(50% + 288px)`, `top: 140px`, 300px wide, and only appears from 1265px up. [src: site-stencil-so-blog-the-harness-problem-20261210]
- 4px spacing base; scale 4-8-12-16-24-32-48-64-96-160. Section rhythm 64px above each h2, 96px between page sections.
- Mobile: rails disappear (Tern) or fold into a 4×2 icon grid below the hero (omp); the horizon shrinks into the bottom corner; the TOC is hidden; stats stack one per row. [src: site-stencil-so-tern-20261210] [src: site-omp-sh-20261210]
- In this skin: the hero drops its key art for the horizon (rim rising at the right, behind the season card, like the Tern terminal mockup over its arc); section links become a numbered 01-05 rail on the left edge from 1200px; the reading TOC sits to the right of the article from 1100px and is hidden below, as on the source.

## Elevation & Depth

Almost flat. Depth comes from hairline insets (`inset 0 0 0 1px white/13%`) and one large ambient shadow for floating panels: `0 0 0 1px white/11%, inset 0 1px 0 white/7%, 0 40px 100px -20px black/90%, 0 0 120px -40px cyan/35%`. The only glow is the coloured one under the gradient pill (`0 12px 32px -12px teal/60%`). Sticky bars use `blur(16px) saturate(180%)` over `rgba(10,10,10,.72)`. [src: site-stencil-so-blog-the-harness-problem-20261210]

## Shapes

Radii from the source tokens: chip 6, control 8, card 12, panel/modal 16, pill 999. CTAs are always pills; chips and inputs are 6-8px; code blocks 12px. Hairlines are 1px solid. Dithered 2px checker (`conic-gradient` at 2px) marks the active TOC row and the top edge of code blocks. [src: site-stencil-so-blog-the-harness-problem-20261210]

## Motion & Micro-interaction

- Durations: press 120ms, hover 160ms, pop 180ms, modal 220ms, sheet 400ms. Easing `cubic-bezier(.2,.7,.2,1)` for UI, `(.16,1,.3,1)` for entrances, `(.77,0,.175,1)` for in-out. [src: site-stencil-so-blog-the-harness-problem-20261210]
- The live planet uses the [official omp.sh WebGPU renderer](https://github.com/can1357/oh-my-pi/blob/16512f6629a4d531fb6caa14016ed69658e74a19/site/src/components/Poster.tsx), pinned with its MIT notice in `assets/planet/`. The bundled WebAssembly matches the bytes served by omp.sh. It animates the field, migrating dust and grain from a real elapsed clock instead of animating a painted still.
- The Tern look uses hue 329 and rotates the canvas 180 degrees; Magenta uses omp.sh's hue 41 and vertical flip. The selected pose is measured from the reference canvases. [src: site-stencil-so-tern-20261210] [src: site-omp-sh-20261210]
- The scene starts when visible, pauses offscreen or in a hidden tab, and uses the still when WebGPU is unavailable, motion is paused, or a static thumbnail is requested.
- **Cinematic planet** (scroll-driven, desktop only): the hero canvas and poster are fixed behind the page and sink 24svh, grow 14% and fade to 20% over the first 110svh of scroll, so every section is staged over the same world as in the Tern scroll capture. Phones, reduced motion and static mode keep the planet inside the hero. [src: site-stencil-so-tern-20261210 contact-desktop-scroll-1440-02.jpg]
- **Page backdrop** (app, specimen): style.js adds a fixed `canvas.ph-backdrop` (aria-hidden, pointer-events none, 20% opacity, behind content) running the same renderer; the static poster at 16% is the fallback for reduced motion, `static=1` and missing WebGPU. Teardown removes the canvas. [inference: framing is the hero pose, not a source frame]
- **Scroll rise**: landing sections fade up 2.5rem as they enter the view (`animation-timeline: view()`); content is visible without support.
- **Rise**: content blocks enter with `blur(4px)`, 10px down, transparent to none, delayed by `--i x 45ms + 40ms`. Off under reduced motion.
- **Kicker sweep** (omp `sunray-sweep`): the mono note under the hero runs a light gradient across its text and a 16px glow once every 9s.
- **Ping** (Tern `tn-ping`): the dot on success badges emits a 0.6em teal ring every 2.6s.
- **Mark flap** (Tern `tn-flap`): hovering the brand squashes the mark's ring to 45%, overshoots to 118% and settles over 900ms.
- Buttons: press scales to 0.97 (Tern `.tn-btn:active`), the arrow nudges 2px right on hover, the primary pill gains a white inset ring and a 14px teal glow, the outline pill brightens its fill to 7% and border to 30%.
- TOC: ticks fade out (180ms) and the list slides 8px in and fades up when the pointer enters the rail; it reverses on leave. Ticks change width and colour in 120ms as you scroll.
- Not reproduced: omp's logo marquee (60s drift, colour only in the middle 10%, pauses on hover) and its underline-grow links (`scaleX` 0 to 1, 320ms); the template has no logo row.
- `[inference]` The pop-in for menus (`scale(.97) translateY(-4px)`) comes from a keyframe in the shared CSS, not from an observed interaction.

## Editorial pacing

The landing page runs one idea per screen: hero at full viewport height, section titles at up to 5rem (weight 500, -0.05em), 4 to 8rem between sections, features at about 72svh. The rail is a boxed column of numbers that widens into labels on hover or focus, with the section in view marked by an accent tick (`:target-current`). Tern puts it on the right edge, omp boxes it on the left. [src: site-omp-sh-20261210 desktop.png] [src: site-stencil-so-tern-20261210]

## Voice & Content Strategy

Short, dry, confident engineering copy with a wink: "A neoterminal for the Electron-weary.", "Quit it. Reboot it. You never lose work.", "In fact only the edit tool changed. That's it." Headlines are sentences split for rhythm, often with a self-deprecating or contrarian turn. Labels are terse nouns in caps (CLOSED BETA, COMPATIBLE, ON THIS PAGE). Numbers carry the argument. [src: site-stencil-so-blog-the-harness-problem-20261210] [src: site-stencil-so-tern-20261210]

## Components

- **Primary button**: 40px pill, gradient teal → periwinkle at 100deg, text `#041318` 14px/500, inset white/22% hairline, teal glow below. [src: site-stencil-so-tern-20261210]
- **Secondary button**: 40px pill, `rgba(10,11,18,.45)` fill, 1px white/16% border, white text. [src: site-stencil-so-tern-20261210]
- **Badge**: pill with hairline border and a small teal dot, mono uppercase with 0.2em tracking ("CLOSED BETA"). [src: site-stencil-so-tern-20261210]
- **Tabs**: mono uppercase, active label white with a 1px accent underline (magenta on omp, cyan dotted on the blog nav). [src: site-omp-sh-20261210] [src: site-stencil-so-blog-20261210]
- **Chips/segmented**: 6px radius mono caps; active one gets a cyan 1px border, cyan text and a cyan/10% fill ("Δ PATCH"). [src: site-stencil-so-blog-the-harness-problem-20261210]
- **Install bar / inputs**: `#0a0a0a` field with a white/9% hairline, mono text, cells divided by hairlines. [src: site-omp-sh-20261210]
- **Tables**: mono 11px uppercase heads in dim grey, hairline rows, row hover to `#0a0a0a`.
- **Code**: inline chips as above; blocks are `#0a0a0a` cards with 12px radius and a 4px dithered cyan strip on top. [src: site-stencil-so-blog-the-harness-problem-20261210]
- **TOC**: a column of 2px ticks (16px wide, 6px gap; read sections grey `#757575`, unread white/6%, active 24px cyan). Hover opens "ON THIS PAGE" and a numbered mono list with a 1px rail on the left; the active row gets a 2px cyan left border and a 2px cyan dither fill. The list scrolls inside itself with faded top and bottom edges. [src: site-stencil-so-blog-the-harness-problem-20261210]

## Do's and Don'ts

Do:
- Keep the horizon as the only big image, and keep it in a corner.
- Number things: sections, rails, rows.
- Use hairlines and rulers to divide; keep shadows for floating panels.
- Split hero headlines into tone steps.

Don't:
- Don't add soft blurred colour blobs; the light here is pixelated.
- Don't round cards past 16px or use pill shapes for anything but actions and badges.
- Don't set body copy in white; prose is grey, headings are white.
- Don't use mono for paragraphs; it is for labels, numbers and code.
