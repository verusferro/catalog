---
name: Violet Hologram
description: "The shop room of Hex Rooms. A violet grid room where a hologram turns in a hexagon frame above a glowing ring, with pink highlight titles."
colors:
  bg: "#402484"
  edge: "#1e113e"
  surface: "rgb(33 18 80 / 0.74)"
  fg: "#ffffff"
  fg-muted: "#e0d3f7"
  line: "#f3b4ff"
  accent: "#ffafdf"
  on-accent: "#2a0f4a"
  accent-2: "#c3ddff"
typography:
  display: { family: BIZ UDMincho, weight: 700, case: none }
  body: { family: BIZ UDGothic, size: 14px, line-height: 1.75 }
motion:
  turn: "0.9 rad/s"
  bob: "1.4 rad/s, 5% of the frame"
  scan: "2.2s per rise"
components:
  title: "mono or Mincho text on a pink highlight bar"
  frame: "pointy-top hexagon, white outline with a lilac glow"
---

## Overview

A game-menu store: an item floats in a hexagon frame above a summoning ring, lit from below by a light cone, in a violet room with a lilac grid. [src: site-tsubi-club-20261211]

Why it feels this way:

1. **Glow instead of shadow.** Lilac `#f3b4ff` halos on frames, rings, buttons' cousins (cards, toasts, focus). [src: site-tsubi-club-20261211]
2. **Pink highlight titles.** Titles sit on a solid `#ffafdf` bar, like a text selection. [src: site-tsubi-club-20261211]
3. **Hexagon frames** for items; the product turns inside and a bright ring with a five-point star lies under it. [src: site-tsubi-club-20261211]
4. **A 120px lilac grid and haze** over the violet, with the edges falling to `#1e113e`. [src: site-tsubi-club-20261211]
5. **Dotted rules and bracketed copy**: a dotted line under the title, descriptions in a left bracket. [src: site-tsubi-club-20261211]

## Colors

- **Violet `#402484`** backdrop; **edge `#1e113e`** measured at the corner with the vignette on. [src: site-tsubi-club-20261211]
- **Lilac `#f3b4ff`** is `--theme-primary` in the CSS: grid, rims, ring. **Pink `#ffafdf`** measured on the title bar. **Ice `#c3ddff`** appears in the CSS. [src: site-tsubi-club-20261211]
- Pale status colours for dark: `#a8f0b8`, `#ffe08a`, `#ffb3c1`. [inference]

## Typography

BIZ UDMincho 700 for titles and prices; BIZ UDGothic for body. The source also uses a dot-matrix face for small labels (not used here). [src: site-tsubi-club-20261211]

## Layout

The source pairs a rail with a stage and item details. The hologram stands left of the order panel on wide screens and above it on phones. A library rail of hexagonal thumbnails runs beside the featured title where space permits. [inference]

## Elevation & Depth

Glows: `--shadow-1` 14px at 18%, `--shadow-3` 36px at 40% plus the hard 12px shadow on hover.

## Shapes

Hexagons for item frames and feature media (aspect 1:1.05); cut-corner buttons and square-ish panels from the parent.

## Motion & Micro-interaction

- The hologram (`style.js`, 2D canvas): a hexagonal prism turns about its vertical axis at 0.9 rad/s with perspective and shaded faces, bobs by 5% of the frame, leans with the pointer; a scan line rises through the frame; the ring's star turns at 0.35 rad/s; the light cone fades up from the ring. [inference: the source turns product renders]
- A haze slides sideways under the grid (14s alternate).
- Titles slide in from the side (parent).
- Still frame under reduced motion.

## Voice & Content Strategy

Short product copy in mono. Template copy stays.

## Components

- **Primary**: pink with dark violet text; hover brightens. **Secondary, ghost**: lilac tint, lilac bar.
- **Inputs**: dark violet fill, lilac border, pink focus ring with a halo.
- **Progress**: pink hatch with a glow. **Tags and badges**: pink on a faint pink fill.

## Do's and Don'ts

Do
- Keep glows on lilac and pink only.
- Keep titles on the highlight bar.

Don't
- Don't use white on pink.
- Don't turn the hologram into a photo: it is a wireframe.

## Evidence

- Live: `/shop` for five items (CD, tees, scythe USB, poster), item switching, hover on rail frames, arrows, cart hexagons and Add to cart, FAQ closed, hover and open, mobile at 390, video `live-shop.webm`. [src: site-tsubi-club-20261211]
- Not seen: the FAQ window on mobile, rail hover on mobile, the purchase flow (out of stock).
- Correction to the first brief: the pedestal is a glowing ring with a five-point star and a light cone; hexagons are the item frames, not the pedestal.
