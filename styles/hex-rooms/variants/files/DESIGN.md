---
name: Ember Hex
description: "The files room of Hex Rooms. A black room glowing orange at one side, hexagon cells in a square lattice and an orange asset-viewer panel with a cut corner."
colors:
  bg: "#24140c"
  edge: "#070302"
  glow: "#4a2208"
  surface: "rgb(40 22 10 / 0.78)"
  fg: "#ffffff"
  fg-muted: "#f0d7c2"
  line: "#ff7912"
  amber: "#ffc27a"
typography:
  display: { family: BIZ UDMincho, weight: 700, case: uppercase }
  body: { family: BIZ UDGothic, size: 14px, line-height: 1.8 }
motion:
  cells-in: "1.6s, staggered by cell"
  wave: "sweeps the lattice every 13s"
  hover: 200ms
components:
  viewer: "orange outline, bottom-right corner cut 22px"
  tag: "outlined pill"
  download: "orange pill with glow"
---

## Overview

A file browser as a game inventory: black hexagon cells with orange outlines, a warm glow behind them and one orange panel for the selection. [src: site-tsubi-club-20261211]

Why it feels this way:

1. **Black and orange only.** Backdrop `#24140c`, line colour `#ff7912`, white text; images supply every other colour. [src: site-tsubi-club-20261211]
2. **Hexagons in a square lattice**, 130px cells at a 178px pitch, filled black. [src: site-tsubi-club-20261211]
3. **The room glows from the right** and falls to black at the corners (vignette 1.0). [src: site-tsubi-club-20261211]
4. **The viewer is a notched panel**: an orange outline, a tab on top and one cut corner. [src: site-tsubi-club-20261211]
5. **Labels sit on an orange fade** (TITLE, TAGS, INFORMATION). [src: site-tsubi-club-20261211]
6. **Cells arrive one by one** and glow when the pointer is near. [src: site-tsubi-club-20261211]

## Colors

- **Ember `#ff7912`** `--theme-primary` (CSS). **Char `#24140c`** backdrop (CSS). Measured glow `#3d1e06` to `#2d1606` near the viewer. [src: site-tsubi-club-20261211]
- **Amber `#ffc27a`** focus ring and second accent. [inference]
- Pale status colours for dark: `#b4f0a0`, `#ffd88a`, `#ffb4a8`. [inference]

## Typography

BIZ UDMincho 700 uppercase for titles; BIZ UDGothic for body and labels; labels in ember on a fade. [src: site-tsubi-club-20261211]

## Layout

The hero pairs a launch panel with a cut-corner viewer. In the library the hexagonal cells sit left of a featured-game viewer at wide widths; smaller screens stack the viewer above the cells. The menu stays outside the hexagon's clipping path. [inference]

## Elevation & Depth

Inner and outer orange glows (14-32px at 14-35%) instead of shadows.

## Shapes

Hexagon cells, a cut-corner viewer, outlined pills for tags, a pill download button.

## Motion & Micro-interaction

- Lattice (`style.js`): cells fade and grow in over 1.6s with a diagonal stagger; a glow wave crosses every 13s; cells within 190px of the pointer light up with a shadow-blur halo. [inference: the wave; the pointer glow follows the source's hover]
- Download hover: brightness 1.15 (source: 1.6 with saturate 0.9).
- Panel hover: warm fill and inner glow.
- Still frame under reduced motion.

## Voice & Content Strategy

Lowercase metadata ("diorama by …", "256MB", "135 bpm"). Template copy stays.

## Components

- **Panels, cards, stats, tables**: orange outline, cut corner, dark fill.
- **Tags, badges**: outlined pills.
- **Primary**: ember pill with glow. **Inputs**: black fill, ember border, amber focus.
- **Avatars and steps**: hexagon, black with ember glyph.

## Do's and Don'ts

Do
- Keep the cell fill black and the outline thin.
- Keep orange for line and action only.

Don't
- Don't fill panels with orange.
- Don't use the cut corner on pills.

## Evidence

- Live: `/files` loading (cells appearing), idle, hover on cells and the download pill, three selections, the grid scrolled to its end, mobile at 390 (three cells across), video `live-files.webm`. [src: site-tsubi-club-20261211]
- Not seen: the real download flow, the viewer on mobile.
