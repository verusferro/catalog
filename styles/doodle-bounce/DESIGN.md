---
name: Doodle Bounce
description: A white page with soft grey tiles, round-capped ink lines and black pills. Nothing just appears; every block pops in with squash and stretch, and loaders loop quietly in the margins.
colors:
  white: "#ffffff"
  tile: "#f8f8f8"
  tile-glyph: "#c2c2c2"
  ink: "#333333"
  muted: "#707070"
  cocoa: "#97785a"
  cream: "#fff7ef"
  sand: "#d8c2ad"
  marigold: "#fdb94d"
  peach: "#f9dabd"
  like-pink: "#fe587a"
typography:
  display:
    fontFamily: M PLUS 1p
    fontWeight: 800
    letterSpacing: 0.02em
    lineHeight: 1.25
  section-title:
    fontFamily: M PLUS 1p
    fontWeight: 300
    textTransform: uppercase
    letterSpacing: 0.3em
    color: "#97785a"
  body:
    fontFamily: Noto Sans JP
    fontWeight: 400
    fontSize: 14px
    lineHeight: 2
  hand:
    fontFamily: Yomogi
    fontWeight: 400
  label:
    fontFamily: M PLUS 1p
    fontWeight: 700
    letterSpacing: 0.1em
rounded:
  sm: 10px
  md: 16px
  lg: 24px
  pill: 999px
spacing:
  unit: 4px
  gutter: 24px
  section: 100px
motion:
  micro: 160ms ease-out
  standard: 500ms pop (0 → 1.22 → 0.91 → 1.04 → 1)
  large: 1200ms stroke draw-on
  stagger: 60ms
  ease-out: cubic-bezier(0, 0, 0.28, 1)
  ease-in-out: cubic-bezier(0.45, 0, 0.3, 1)
components:
  button-primary: { bg: "#333333", fg: "#ffffff", radius: 999px, padding: 12px 32px, letterSpacing: 0.1em, shadow: "0 2px 6px rgba(0,0,0,.2)", hover: "translate(-1%, -6%), shadow 6px 6px 10px rgba(0,0,0,.2)" }
  icon-button: { bg: "#ffffff", size: 46px, radius: 50%, shadow: "0 2px 6px rgba(0,0,0,.1)", hover: "translateY(-8%), shadow 0 6px 16px rgba(0,0,0,.1)" }
  tile: { bg: "#f8f8f8", radius: 18px, glyph: "#c2c2c2" }
  card: { bg: "#ffffff", radius: 16px, shadow: "0 4px 20px rgba(0,0,0,.1)" }
  media-card: { radius: 16px, overlay: "rgba(0,0,0,.1) that fades on hover", image-hover: "scale(1.05)" }
  bubble: { bg: "#ffffff", radius: 10px, shadow: "0 2px 6px rgba(0,0,0,.1)", tail: small triangle }
  nav-link: { underline: "10px × 1px ink dash under the word, grows from the centre in 200ms" }
---

# Doodle Bounce

## Overview

A personal site that behaves like a toy: a plain white page, a margin of soft grey tiles that each run a tiny loader, ink drawings that draw themselves, and one black pill to press [src: site-yuidot-net-20261210]. Colour is almost absent; the life comes from motion.

Why it feels this way:

1. **The page is white, the decoration is near-white.** Secondary areas are tiles of `#f8f8f8` with 16–20 px corners and glyphs in light grey. They read as soft pockets, not boxes: no borders, no outlines, barely a value step from the page.
2. **Everything arrives with squash and stretch.** Blocks pop from scale 0 to 1.22, back to 0.91, then 1.04, then rest; things that rise jump from below squashed wide (1.15 × 0.9), overshoot tall (0.9 × 1.12) and settle. Groups stagger by 60 ms. Measured from the live keyframes.
3. **Lines are drawn, not placed.** Ink is `#333` with round caps. Strokes draw on with `stroke-dashoffset`, often in stepped frames like hand animation, and one marigold stroke (`#fdb94d`) is the only bright colour on the first screen.
4. **One black pill is the only loud thing.** Primary actions are `#333` pills with tracked labels. On hover they lift up and to the left while the shadow slides down and to the right, in 160 ms.
5. **Loaders are decoration.** Dots that bounce, bars that breathe, a ticking hourglass, "LOADING" in heavy rounded caps: idle motion that loops forever at low contrast, so it entertains without asking for attention.
6. **Warm bands, spaced titles.** Sections alternate white and cream (`#fff7ef`); their titles are thin caps spaced 0.3 em apart in cocoa brown, with a tiny katakana reading underneath.

## Colors

| Role | Hex | Evidence |
|---|---|---|
| Page, cards, bubbles | `#ffffff` | 94 % of the first screen [src: site-yuidot-net-20261210] |
| Tile (sunken) | `#f8f8f8` | measured on the side tiles; the css-animations playground uses `#f1f1f1` panels |
| Tile glyph | `#c2c2c2` | measured `#b7b7b7`–`#c8c8c8` on loader type and dots |
| Ink | `#333333` | CTA pill, back-to-top button, all doodle strokes, `::selection` background |
| Muted | `#707070` | source uses `#999` for asides; darkened here to pass 4.5:1 |
| Cocoa | `#97785a` | section titles (MOTION / OSS / BLOG / LOGO) |
| Cream | `#fff7ef` | alternate section background |
| Sand | `#d8c2ad` | intro curtain, warm accents |
| Marigold | `#fdb94d` | the stroke at the end of the hand-drawn logo |
| Peach | `#f9dabd` | sand inside the hourglass loader |
| Like pink | `#fe587a` | like-burst particles in the css-animations repo |

Text is ink on white (12.6:1). Cocoa is deepened to `#7e6044` for smaller labels. Marigold never carries text; it is a stroke, a fill or a progress bar.

## Dark

Dark (`?palette=dark`) uses [Boş Derslik](https://bos-derslik.pages.dev/)'s warm charcoal, brown-gray cards and taupe headings. Doodle keeps its white pills, marigold focus and progress accents, and pink hearts.

| Role | Light | Dark |
|---|---|---|
| Page | `#ffffff` | `#161514` |
| Cards, bubbles, menus | `#ffffff` | `#252321` |
| Tile, wells | `#f8f8f8` | `#1e1b18` |
| Lit (hover, selected, focused field) | `#ffffff` | `#34312e` |
| Cream band | `#fff7ef` | `#1f1b17` |
| Ink / text | `#333333` | `#ececec` |
| Muted | `#707070` | `#a6a09a` |
| Cocoa titles | `#7e6044` | `#cdb6a0` |
| Sand curtain | `#d8c2ad` | `#4a3f33` |
| Peach fill | `#f9dabd` | `#5a3d27` |
| Marigold, like pink | `#fdb94d`, `#fe587a` | unchanged |

- The black pill turns paper white with dark text; the marigold stroke, focus ring, progress and burst particles keep their colour. Text on marigold stays `#333`; text on pink, green and warning fills turns `#151517`.
- Shadows go to black at 0.4 to 0.5. Hairlines are white at 5 to 8 %. Photos get a 30 % black veil and 0.92 brightness; the veil still lifts on hover.
- The loader tiles in the hero margins and the doodle sheet on bands have dark copies (`tiles-*-dark.svg`, `doodles-dark.svg`) with the same animation.

## Paper Amber and Plum Amber

Paper Amber (`?palette=paper-amber`) takes the course picker's warm paper `#f7f3ee`, biscuit dot grid `#e6ddd2`, white cards, warm ink `#35302b`, and amber `#ffaa33`. Plum Amber (`?palette=plum-amber`) takes its dark paper `#1b161d`, plum dot grid `#382e3d`, aubergine cards `#261f29`, porcelain ink `#faf2ee`, and amber `#ffad42`. Both keep Doodle's typography, pills and squash-and-stretch interactions. [src: site-study-verusferro-com-20261212]

## Typography

- **M PLUS 1p** is the house face (889 rule uses on the live site). Heavy weights (800) for headings and tile type, light (300) for the spaced section titles. Open font from Google Fonts, not a stand-in.
- **Noto Sans JP** for body copy: small (12–14 px on the source) with a tall 2.0 line height, centred in the intro text.
- **Yomogi** (handwritten) for notes and little asides, like a caption scribbled next to a drawing.
- Labels and buttons: M PLUS 1p 700 with 0.1 em tracking.
- Mono: M PLUS 1 Code (stand-in, the source shows no code).

## Layout

Centred content around 1100–1232 px, sections 100 px apart, 24 px gutters on cards [src: site-yuidot-net-20261210]. Grids of 3 equal media cards with 16 px gaps. Profile and info sit side by side: a centred intro on the left, a two-column list (bold label, light value) separated by thin hairlines on the right. The header floats on a white-to-clear fade, no bar.

On phones the margin tiles disappear, the contact pill becomes a round black icon button, social buttons grow to 80 px circles, and link cards go two to a row.

## Elevation & Depth

Flat white with soft, short shadows only:

- resting: `0 2px 6px rgba(0,0,0,.1)` (social buttons, bubbles)
- raised card: `0 4px 20px rgba(0,0,0,.1)` (the central intro card)
- lifted on hover: `0 6px 16px rgba(0,0,0,.1)`; the pill uses `6px 6px 10px rgba(0,0,0,.2)` so the shadow trails the lift.

Doodles carry a white "sticker" outline and a tiny drop shadow, as if cut out and stuck on.

## Shapes

Radii 10 / 16 / 18–24 px, pills at 999 px, avatars and icon buttons as full circles. No borders anywhere except 1 px hairlines between list rows. Ink strokes always have round caps and joins.

## Motion & Micro-interaction

Measured from `document.getAnimations()` and the site's keyframes [src: site-yuidot-net-20261210]:

| Name | Keyframes | Duration | Use |
|---|---|---|---|
| pop | scale 0 → 1.22 (45 %) → 0.91 (68 %) → 1.04 (85 %) → 1 | 500–650 ms | stickers, badges, toasts, tiles |
| jump-in | translateY 110 % scale(1.15, .9) → −8 % scale(.9, 1.12) → 1 | 700 ms | characters and blocks rising into view |
| draw | stroke-dashoffset 1 → 0, stepped `linear()` frames | 600–1200 ms, 160 ms stagger | lines, logo, underlines |
| curtain | two sand panels slide apart, inner corners rounding 0 → 100 % | ~1.5 s, `cubic-bezier(.45,0,.3,1)` | page intro |
| wipe | ink block slides off a title (translateX 0 → 101 %) | 500 ms | section titles |
| breathe | scale(1) ↔ scale(1.05, 1.02) | 2 s loop | idle mascots |
| pulse | opacity 1 ↔ .5 | 2 s loop | skeletons |
| like | ring + particles burst out in `#fe587a`, `cubic-bezier(0,.06,.29,1)` | 650–1100 ms | heart toggles (css-animations repo) |

Hover is always 160 ms ease-out: pills lift up-left, round buttons rise 8 %, image cards drop their 10 % grey veil and zoom to 1.05, nav links grow a 10 px ink dash from the centre. Staggers are 60 ms between siblings. Under `prefers-reduced-motion` the loops stop and entrances become a plain fade.

Micro-interactions (derived from the 0.16 s lift and the like burst; the source has no forms or menus):

| Control | Answer |
|---|---|
| Icon buttons and icons in buttons | each glyph has its own move: bell wiggles, cog and plus turn 90°, arrows nudge 3 px, download drops and lands squashed, heart and star pop |
| Heart toggle | fills pink, pops, ring and nine dots scatter (style.js) |
| Black pill click | marigold ring and dots scatter from its centre (style.js) |
| Press | everything squashes to 1.04 × 0.94 in 80 ms, then springs back on the pop easing |
| Check, radio, segmented, tab, page number | squash on select |
| Switch | knob stretches while pressed, overshoots on the way |
| Menu, tooltip, toast, dialog | scale up from 0.3–0.6 with overshoot, from their trigger side |
| Invalid field | one 400 ms side shake |
| Press and hold | marigold fills the pill while it squashes and trembles |
| List rows, quotes, accordion titles | slide 3–4 px sideways; avatars tilt −6° |

## Voice & Content Strategy

First person, warm and casual Japanese: "遊びに来てくれてありがとう！ゆっくりしていってね。" ("Thanks for stopping by! Take your time.") said by a character in a speech bubble. Short nav words in plain caps (MOTION, WEB, OSS, BLOG, LOGO), section titles with a katakana reading underneath, a playful "click me" hint (僕をクリックしてみて). Asides are marked with ※ in grey. No marketing claims.

## Components

- **Buttons**: primary is the ink pill; secondary a white pill with the resting shadow; ghost is ink text that grows the centre dash on hover. Icon buttons are white circles that rise on hover.
- **Forms**: fields are tile-grey wells with 10 px corners and no border; focus brings a white fill and an ink ring. Checkboxes and switches pop their mark in with the overshoot.
- **Cards**: white with 16 px corners and the soft card shadow; media cards put a grey veil over the image that clears on hover.
- **Feedback**: toasts and alerts are white speech bubbles with a tail; skeletons pulse; the spinner is a row of three bouncing dots that squash when they land.
- **Section titles**: thin spaced cocoa caps, wiped in from behind an ink block.

## Do's and Don'ts

Do:
- keep the page white and decorations near-white
- let things enter with overshoot and settle, and stagger siblings by 60 ms
- use exactly one warm accent, as a stroke or a fill
- round every line cap and every corner

Don't:
- add borders around cards or tiles
- use colour for emphasis where weight or motion works
- loop motion on anything the reader is trying to read
- copy the site's characters or logo; draw your own doodles

## Physical toys and presses

The tiles in the margins are not the only things that move: the toy box has loose blocks in it [src: site-yuidot-net-20261210 thumb-desktop-full.webp, the tile margins and the tossed shapes in the playground section].

- **Blocks.** On desktop with a mouse (75rem and wider), six decorative blocks (ink ball, marigold heart, pink star, paper die, sand button) drop onto the hero's loader tiles one after another, squash on landing and settle, three in each margin. They are thrown by dragging, poked into the air by a tap, and shoulder each other aside. They stay in the margins beside the 46rem column, so they never cover the hero art, copy or actions. They are `aria-hidden` and take no focus. Static mode, reduced motion, touch and narrow windows leave only the tiles.
- **Springs.** A pressed pill, round button, card, tab or pager link squashes in 70 ms and springs back past rest on release (`--db-spring`, a damped spring written as `linear()`). The black pill also sinks 2 px onto its own edge while held. The 160 ms up-left hover lift is unchanged.
- **Palettes.** Blocks take the palette's ink, marigold, pink, paper and sand, so Dark, Paper Amber and Plum Amber work without extra rules.
