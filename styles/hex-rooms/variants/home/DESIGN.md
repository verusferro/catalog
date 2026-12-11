---
name: Mint Grid
description: "The home room of Hex Rooms. A mint ground under a drifting white grid and a black stage with a twisting grey beam."
colors:
  bg: "#a1c8bc"
  surface: "color-mix(in srgb, bg 66%, #fff)"
  surface-2: "color-mix(in srgb, bg 88%, #000)"
  fg: "#000000"
  fg-muted: "#24413a"
  border: "rgba(0,0,0,.55)"
  rim: "#ffffff"
  accent: "#000000"
  on-accent: "#a1c8bc"
  accent-2: "#402484"
  void: "#000000"
  beam: "#999999"
  backdrop-leaf: "#68bc64"
  backdrop-ash: "#bdc3c9"
  backdrop-orange: "#ff8000"
  success: "#1d6b2a"
  warning: "#8a4a00"
  danger: "#a5192b"
typography:
  display: { family: Archivo, width: 125%, weight: 100-200, case: uppercase, line-height: 1.05 }
  heading: { family: Archivo, width: 110-125%, weight: 200-300, case: uppercase }
  body: { family: Archivo, width: 100%, weight: 300, size: 15px, line-height: 1.6 }
  label: { family: Archivo, width: 118%, weight: 300, size: 13px, tracking: "0.05em", case: uppercase }
  mono: { family: BIZ UDGothic, size: 13px }
  reading: { family: BIZ UDMincho, size: 17px, line-height: 1.75 }
rounded:
  control: 4px
  panel: "0 4px 4px 4px"
  cut: "10px diagonal on the bottom-right corner"
  hex: "pointy-top hexagon"
  round: 999px
spacing:
  base: 4px
  grid: 120px
motion:
  hover: 200ms
  change: 500ms
  slide: 1000ms
  ease-out: "cubic-bezier(.22,1,.36,1)"
  ease-emph: "cubic-bezier(.045,.967,.468,.998)"
  stagger: 50ms
components:
  button: "no border, 2px bar on the left edge that grows to 12px on hover, 10px cut bottom-right corner, uppercase wide thin caps"
  card: "lit panel, 1px white rim, 2px 2px 0 white/50% shadow that becomes 12px 12px 0 white/25% on hover"
  icon-button: "white circle, black icon, scales 1.1 on hover and 1.25 on press"
  switch: "45-degree hatch track, square thumb"
  progress: "black fill with a 45-degree hatch, hard edges"
---

## Overview

The home room: a black stage with a white grid drawing itself in, then a mint page where every panel throws a hard white shadow. The shared chrome (wordmark, pill nav, sprite pointer, vignette and noise) is in the parent; this variant adds the grid, the beam scene, the black hero and the nav backdrop slide. The type is Archivo pulled to its widest and thinnest, all caps. The one object in the scene is a beam of grey blocks that twists like a screw while its white outline splits into jagged shards. [src: site-tsubi-club-20261211]

Why it feels this way:

1. **A 120px white grid is the floor.** It draws itself in line by line, then drifts diagonally at 15px a second, fading out toward the bottom. On the mint page the same grid runs as a CSS layer behind the content. [src: site-tsubi-club-20261211]
2. **Archivo at its extremes.** Width 125%, weight 100-300, all caps, no tracking. Nav items are 2.5em, labels and headings stay thin and extended; weight rises toward 500 on hover. [src: site-tsubi-club-20261211]
3. **Hard shadows, never blurs.** White at 50%, 2px right and down; hover pushes it to 12px at 25%. Panels keep one square corner (radius 0 4px 4px 4px). [src: site-tsubi-club-20261211]
4. **A bar on the left edge says "pointer is here".** Nav buttons carry a 2px inset bar that grows to 12px on hover and press, and their bottom-right corner is cut diagonally. [src: site-tsubi-club-20261211]
5. **The whole page changes colour with the pointer.** Hovering a nav item slides the backdrop to that page's colour: mint home, leaf blog, violet shop, orange files, ash network, over 0.5s. [src: site-tsubi-club-20261211]
6. **Hatch and hex.** Fills use 45-degree hatching at 4px, and avatars and item frames are hexagons. [src: site-tsubi-club-20261211]
7. **One object in 3D.** Flat grey blocks, a white back-face outline and a vertex twist; heavy twist breaks the outline into thin white shards. [src: site-tsubi-club-20261211]

## Colors

- **Mint `#a1c8bc`** page ground and the colour of text on black buttons. Measured as 92% of painted area on the home page. [src: site-tsubi-club-20261211]
- **Ink `#000`** text, primary buttons, focus ring, chart line. Measured 11.5:1 on mint. The source sets its text white on the mint panels (1.9:1); this style keeps white for lines, bars and shadows and uses black for reading.
- **White `#fff`** grid lines, hard shadows (at 50% and 25%), left bars, panel rims, hatch, icon buttons.
- **Backdrops** `--color-2` violet `#402484`, `--color-3` leaf `#68bc64`, `--color-4` ash `#bdc3c9`, `--color-5` orange `#ff8000`, read from the site's CSS and shown on nav hover. On violet the ink flips to white. [src: site-tsubi-club-20261211]
- **Beam grey `#999`-`#aeaeae`** the scene's blocks (mobile capture palette). [src: site-tsubi-club-20261211]
- **Deep teal `#24413a`, forest `#1d6b2a`, rust `#8a4a00`, brick `#a5192b`** secondary text and status colours: inferred, darkened from the source hues to hold 4.5:1 on mint.

## Typography

- **Archivo** variable (wght 100-900, wdth 62-125), self-hosted from the source's own latin file under `assets/fonts/`. Display and labels use the wide end. [src: site-tsubi-club-20261211]
- **BIZ UDGothic** is the mono used for lists, hints, code and dates. **BIZ UDMincho** is the source's root font and sets long-form reading. Both come from Google Fonts. The source's other faces (a pixel-style Dot Gothic, Rodin, a club-system display face) belong to its artwork and are not used.
- Sizes are small (15px base) because the wide caps run long. Hero title tops out near 76px.

## Layout

Centered column of 76rem; sections separated by white hairlines with a small hatched tab above each title. The hero is a black stage that carries the grid and the beam; everything below is mint. Panels sit in even grids with 16-24px gaps. [inferred from the source's one-screen home]

## Elevation & Depth

No blur, no glow except a 4px white halo on hovered icon buttons and links. Depth is the offset shadow: 2px 2px at 50% white at rest, 4px at menus and dialogs, 12px 12px at 25% on hover. A black 80% scrim sits behind dialogs. [src: site-tsubi-club-20261211]

## Shapes

- Corners: 4px, with one square corner on panels; 2px on tags and keys.
- Buttons, nav items, badges, switches and the media frames carry a diagonal cut on the bottom-right corner.
- Avatars, steppers and player art are hexagons. Icon buttons are white circles.
- Fills: 45-degree hatch, 1px lines every 4px.

## Motion & Micro-interaction

- Signature motion, all running: the grid drifts and its lines draw in; the beam winds and unwinds on a 15-second cycle while the shards grow with the twist; two white rings turn on their vertical axis; the brand ring flips every nine seconds. [src: site-tsubi-club-20261211]
- Hover on nav: backdrop slides to the page colour in 0.5s (expo-out). Bars grow 2px to 12px. Link weight rises 300 to 500 with a soft white text glow.
- Press: nav and buttons brighten their white fill; icon buttons grow to 1.25.
- Entrance: nav items and hero lines slide in from the side (40px or 6vw) with a 50-300ms stagger, 1-1.6s expo-out. [src: site-tsubi-club-20261211]
- Cards link with an arrow that fades in at the top right and moves 4px.
- Reduced motion: the scene renders one still frame, all animations stop.

## Voice & Content Strategy

Friendly, third-person, caps for headings: "TRINKET OUT NOW!!", "JOIN THE DISCORD!". Descriptions are lowercase and short; a version tag `user@suitcorp // ver. 0.10.21-b` sits in the corner. The template's copy stays as it is. [src: site-tsubi-club-20261211]

## Components

- **Button**: left bar, cut corner. Primary is black with mint text (mint with black text on the dark hero); secondary and ghost are white at 32%.
- **Card, stat, chart, table**: lit panel, white rim, hard shadow; rows hover white at 40%.
- **Inputs**: white 30% fill, 1px black border, focus adds a 3px 3px white shadow.
- **Checkbox, radio, switch, range, progress**: black marks on white 40%; hatch on off and filled states.
- **Tabs, app nav, TOC**: the same left bar; the active item holds the 12px bar in black.
- **Toast**: black with mint text. **Tooltip**: white. **Dialog**: lit panel on a black 80% scrim.
- **Scrollbar**: 16px, mint thumb with a 2px white border; hover fills the thumb with hatching. **Selection**: black on mint.
- **Cursor**: crosshair on controls (the source hides the cursor on desktop and draws small animated sprites).

## Do's and Don'ts

Do
- Keep text black on mint and white on black; use white for decoration only.
- Cut one corner, not all four.
- Keep shadows hard and offset to the bottom right.
- Let the page colour change on nav hover.

Don't
- Don't add blur or soft glows to controls.
- Don't round buttons into pills (icon buttons and the nav pill are the only round shapes).
- Don't put white text on mint.
- Don't tint the beam: it stays grey on black.

## Evidence

- Live, scripts on, WebGL in software: the intro (grid drawing in, logo with a turning ring), the scene with shards at several pointer positions, hover on BLOG, SHOP, FILES, NETWORK, tap and mobile frames (`live-home-*`). The software renderer is slow, so shard motion between frames is read from the shader and component code, not measured. [src: site-tsubi-club-20261211]
- Earlier: scripts-off home at 1280x800 with the backdrop forced to each page colour, the intro frame from `scroll.webm` at 6 s, designlang extraction.
- Not seen: the intro gate on mobile (the render failed), sound.
