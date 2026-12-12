---
name: Hex Rooms
description: "One console for five colour rooms: wide thin caps, hard offset shadows, cut-corner controls and navigation, hexagon frames, an edge vignette with flickering noise and a yellow sprite pointer."
colors:
  line: "#ffffff (per room: lilac #f3b4ff, ember #ff7912, orange #ff732d, blush #ffeeff)"
  ink: "#000000"
  void: "#000000"
  sprite: "#ffd93b"
  mint: "#a1c8bc"
  violet: "#402484"
  leaf: "#68bc64"
  ash: "#bdc3c9"
  orange: "#ff8000"
typography:
  display: { family: Archivo, width: 125%, weight: 100-300, case: uppercase }
  body: { family: Archivo, width: 100%, weight: 300, size: 15px, line-height: 1.6 }
  label: { family: Archivo, width: 118%, weight: 300, size: 13px, tracking: "0.05em", case: uppercase }
  mono: { family: BIZ UDGothic, size: 13px }
  reading: { family: BIZ UDMincho, size: 17px, line-height: 1.75 }
rounded:
  control: 4px
  panel: "0 4px 4px 4px"
  cut: "10px diagonal on the bottom-right corner"
  hex: "pointy-top hexagon"
  pill: 999px
spacing:
  base: 4px
motion:
  hover: 200ms
  change: 500ms
  slide: 1000ms
  ease-out: "cubic-bezier(.22,1,.36,1)"
  ease-emph: "cubic-bezier(.045,.967,.468,.998)"
  flicker: "1.4s steps, opacity .07-.1"
components:
  button: "no border, 2px bar on the left edge that grows to 12px on hover, 10px cut bottom-right corner"
  card: "lit panel, 1px line-colour rim, 2px hard shadow that becomes 12px at 25% on hover"
  nav: "independent cut-corner links, a left bar on hover and solid inverted current tile"
  wordmark: "heavy caps filled in the room colour with an outside stroke and a soft halo"
  dialog: "glow, a hatched strip after the title"
  cursor: "22px yellow face sprite trailing the pointer"
---

## Overview

tsubi.club is one site that behaves like five rooms: the same console chrome, a different colour world behind it each time. This parent holds what every room shares; the variants (`home`, `blog`, `shop`, `files`, `network`) hold what makes a room. Plain `?style=hex-rooms` opens `home`. [src: site-tsubi-club-20261211]

Why it feels this way:

1. **Every room wears the same console.** The source separates its pill status display from its angular actions. Here the page links are actions, not a status display. The room supplies the ink and ground. [src: site-tsubi-club-20261211]
2. **Controls announce the pointer with a bar.** A 2px bar on the left edge grows to 12px on hover and press; the bottom-right corner is cut at 45 degrees. [src: site-tsubi-club-20261211]
3. **Hard, offset shadows, never blur.** Line colour at 50% 2px right and down, 12px at 25% on hover. Panels keep one square corner. [src: site-tsubi-club-20261211]
4. **Archivo at its extremes on top, mono below.** Display and labels are the wide thin caps; reading text and data fall back to BIZ UDGothic and BIZ UDMincho. [src: site-tsubi-club-20261211]
5. **Hexagons as the frame.** Avatars, steppers, player art and the item cells are pointy-top hexagons. [src: site-tsubi-club-20261211]
6. **A CRT finish on every page.** An edge vignette (strength per room: 1.0 on blog, shop and files, 0.2 on network) and a noise layer that flickers between 7 and 10% opacity (the source's `style_flicker`). [src: site-tsubi-club-20261211]
7. **A yellow sprite is the pointer.** The native cursor hides; a small face follows with a lag, squashes on press and swells over controls. [src: site-tsubi-club-20261211]

## Colors

The parent defines roles; rooms set them. Line work (rims, bars, hard shadows, hatch) takes `--hx-line`; solid controls take `--c-accent` with `--c-on-accent`; dark areas (band, code, phone) take `--hx-void`. The five backdrops are the source's `--color-1…5`: mint `#a1c8bc`, violet `#402484`, leaf `#68bc64`, ash `#bdc3c9`, orange `#ff8000`. [src: site-tsubi-club-20261211]

Parent defaults are the mint room's values so the parent alone reads as home without the scene.

## Typography

Archivo variable (wght 100-900, wdth 62-125) self-hosted from the source's latin file in `assets/fonts/`, as the family `Archivo Rooms`. BIZ UDGothic is the mono, BIZ UDMincho the long-form serif; both from Google Fonts. Rooms that read as consoles (blog, shop, files, network) set the body to the mono. [src: site-tsubi-club-20261211]

## Layout

Centered 76rem column; sections separated by line-colour hairlines with a small hatched tab above each title. Panels in even grids with 16-24px gaps. The switcher wraps below the wordmark on phones. [inference from the template, the source is one screen per room]

## Elevation & Depth

Offset hard shadows only; `--shadow-1..3` are redefined per room (glows in shop and files). A vignette darkens the corners. Dialogs glow in the line colour. [src: site-tsubi-club-20261211]

## Shapes

- Corners 4px with one square corner on panels; 2px on tags and keys.
- Buttons, nav items, badges and switches have a 10px cut on the bottom-right.
- Avatars, stepper marks and player art are hexagons; icon buttons are circles.
- Fill: 45-degree hatch at 4px, 1px lines.

## Motion & Micro-interaction

- Nav items and hero lines slide in from the side with a 50-300ms stagger, 1-1.6s expo-out. [src: site-tsubi-club-20261211]
- The brand ring flips about its vertical axis every nine seconds.
- Hover: bar widens 2px to 12px (500ms), link weight 300 to 600 with a soft halo, cards lift to the 12px shadow, music and sound glyphs tilt and swell.
- Press: icon buttons shrink and rotate the other way; the sprite squashes to 75%.
- The noise veil flickers (steps, 1.4s). The sprite pointer trails at 35% per frame.
- Reduced motion or `&static=1`: no flicker, no sprite follow, scenes draw one frame.
- Shared helper `assets/stage.js` runs the 2D room scenes: hero canvas on the index, a fixed canvas behind the page elsewhere.

## Voice & Content Strategy

Friendly, third-person, caps for headings; lowercase descriptions; a version tag in the corner. The template's copy stays as it is. [src: site-tsubi-club-20261211]

## Components

- **Page switcher**: the parent module supplies a list of angular tiles with the three original product links. Hover and focus widen the leading bar within the tile. The selected page inverts the room's ink and ground and uses a heavier label. [inference]
- **Button**: left bar, cut corner. **Icon button**: round; in the nav it becomes a bare glowing glyph (the music and sound icons).
- **Card, stat, chart, table**: lit panel, line-colour rim, hard shadow.
- **Inputs**: translucent fill, 1px border, a 3px hard shadow on focus.
- **Dialog**: glow and a hatched strip after the title (the source's System window).
- **Wordmark**: `.brand` in 900 weight with an outside stroke.
- **Cursor**: yellow face sprite on fine pointers.

## Do's and Don'ts

Do
- Take colours from the room's tokens, keep the chrome as is.
- Cut one corner, not all four. Keep shadows hard unless the room glows.
- Let the vignette and noise stay on every page.

Don't
- Don't put the room's scene into the parent: scenes belong to variants.
- Don't use the sprite pointer on touch screens.

## Evidence

- Captured live with scripts on: home (intro, scene, hover, mobile), blog, blog/timeline-1, shop, files, network, each at 1440 and 390 with hover on the wordmark, Go Back, music, sound and status bar, music click, and a video per page (`live-*.webm` with contact sheets). Page looks are summarised in the source note. [src: site-tsubi-club-20261211]
- Earlier captures: the home intro and scripts-off screenshots of every page, `extraction/` designlang data and the per-page CSS dumps in `extraction/subpages/`.
- Not seen: sound (the music toggles were clicked but nothing audible was recorded), the sprite's other poses, the home page at 390 with the full intro drawn.
- The template has no music or sound toggle markup, so the nav icon buttons stand in. No new markup was added.
