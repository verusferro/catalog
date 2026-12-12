---
name: Grey Zine
description: "The blog room of Hex Rooms. Slate panels on a vignetted grey ground, warped white titles that flip to orange tiles, mono text and a ring of dark blocks turning once a minute."
colors:
  bg: "#5f646f"
  ash: "#bdc3c9"
  surface: "rgb(88 92 112 / 0.72)"
  fg: "#ffffff"
  fg-muted: "#eceef9"
  accent: "#ff8000"
  tab: "#e02828"
  line: "#ffeeff"
typography:
  display: { family: Archivo, width: 62%, weight: 900, case: none, skew: "-7deg" }
  body: { family: BIZ UDGothic, size: 14px, line-height: 1.85 }
motion:
  ring: "60s linear, one lap"
  hover: 200ms
  flip: 500ms
components:
  list-row: "bare white title, hover flips to a white tile with an orange title"
  tab: "red 3rem tab with a white rim above each section title"
---

## Overview

The blog room is quiet: grey light, slate panels, white titles drawn like cut-out zine lettering, and one slow movement behind everything. [src: site-tsubi-club-20261211]

Why it feels this way:

1. **A vignette does the lighting.** Backdrop `#BDC3C9` falls to a dark grey toward the corners (vignette strength 1.0), so the panels glow in the middle. [src: site-tsubi-club-20261211]
2. **Titles are drawn, not typeset.** Heavy condensed lowercase, skewed and stretched taller; selected and hovered rows flip to a solid tile (orange text on white, or white on orange). [src: site-tsubi-club-20261211]
3. **Flat slate panels, no borders.** Measured `#6e7281` under white text (4.8:1). [src: site-tsubi-club-20261211]
4. **Mono reading text** at 14px with a wide line height; the pointer paragraph gets an orange translucent bar. [src: site-tsubi-club-20261211]
5. **A ring of dark blocks turns behind the page**, one lap a minute (`home_spin`, 60s linear). [src: site-tsubi-club-20261211]
6. **A red tab** marks the open post. [src: site-tsubi-club-20261211]

## Colors

- **Ash `#bdc3c9`** the backdrop before the vignette; **Slate `#6e7281`** panels (measured from the capture). [src: site-tsubi-club-20261211]
- **White** titles and text; muted text `#eceef9` holds 4.7:1 on the slate.
- **Orange `#ff8000`** hover and selection, black text on it (8.5:1). **Red `#e02828`** the tab.
- **Blush `#ffeeff`** is `--theme-primary` in the source CSS; here it is the line colour for rims and shadows. [src: site-tsubi-club-20261211]
- Status colours are pale (`#c4f7c9`, `#ffe29a`, `#ffc2c8`) to read on slate. [inference]

## Typography

Archivo at width 62% and weight 900 for titles, lowercase, skewed -7deg and scaled 1.2 in height; a stand-in for the source's warped bitmap titles. Body, labels, data and reading text are BIZ UDGothic. [src: site-tsubi-club-20261211]

## Layout

The source pairs a narrow post index and a wide reader. Here a slate masthead sits beside a season window; on phones the window follows the masthead. Library games are horizontal rows with a dedicated menu column. Reading measure 58ch. [inference]

## Elevation & Depth

Flat. Rims are 18% line colour; hover adds the 12px hard shadow at 20%. A pale 60px grid sits at 10% under the vignette.

## Shapes

Square panels with a 2-4px radius; the cut-corner buttons and hex avatars come from the parent.

## Motion & Micro-interaction

- The ring (`style.js`): 16 blocks of varied length and depth, 60s per lap, leans a few pixels toward the pointer. One still frame under reduced motion.
- Row hover: the title straightens from skew -7deg and grows 1.2 to 1.3 in 500ms; the row turns white.
- Paragraph hover: orange bar at 30%.
- Press: the parent's bar and sprite behaviour.

## Voice & Content Strategy

Plain and personal in the source ("Dear user"). The template's copy stays.

## Components

- **List row (`a.card`, `.game`)**: transparent, white title, flips on hover.
- **Primary button**: orange with black text. **Inputs**: dark translucent, white border, orange hard shadow on focus.
- **Tabs, pagination, toc**: orange for the selected item.
- **Page navigation**: the family's inverted tile marks the product page independently of the orange in-page selection.
- **Progress, meter**: orange hatch on dark.

## Do's and Don'ts

Do
- Keep titles lowercase, heavy and skewed.
- Keep the ring slow.

Don't
- Don't use white text on orange.
- Don't put borders around list rows.

## Evidence

- Live: `/blog` (empty and loaded), `/blog/timeline-1` (post open, scrolled, the other post `/blog/manifesto`), hover on every control and list row, mobile at 390, a video of each (`live-blog*.webm`). [src: site-tsubi-club-20261211]
- The panel colour was measured from `live-blog-timeline-1-1440.png`; the CSS dump is `extraction/subpages/blog.css.txt`.
- Not seen: how the warped titles are made (they look like images), the blue manifesto tile's exact hex, audio.
