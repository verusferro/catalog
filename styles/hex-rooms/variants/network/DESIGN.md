---
name: Orange Halftone
description: "The network room of Hex Rooms. Pale grey graph paper with orange stipple: a point-cloud book tumbling on the left and pixel type on the right."
colors:
  bg: "#ebebeb"
  surface: "rgb(255 255 255 / 0.6)"
  fg: "#1a1a1a"
  fg-muted: "#474747"
  accent: "#ff732d"
  orange-text: "#b23d05"
  void: "#1a1a1a"
typography:
  display: { family: DotGothic16, weight: 400, case: uppercase, tracking: "0.06em" }
  body: { family: BIZ UDGothic, size: 14px, line-height: 1.8 }
motion:
  tumble: "0.38 rad/s about Y, 0.21 and 0.17 rad/s wobble"
  stipple: "9000 points, 1.8px"
components:
  halftone: "orange dots at 5px pitch over photos, multiply"
---

## Overview

The lightest room: pale grey, orange dots, black type. A book made of orange points turns slowly like a scan. [src: site-tsubi-club-20261211]

Why it feels this way:

1. **Stipple, not fill.** Orange `#ff732d` as dots: the point cloud, the section tab, the progress bar, the band, the photo overlay. [src: site-tsubi-club-20261211]
2. **A tumbling point-cloud book** on the left; edges dense, faces sparse. [src: site-tsubi-club-20261211]
3. **Pixel type**: the headline is a pixel face, stretched 1.5x in the source. [src: site-tsubi-club-20261211]
4. **Graph paper**: 120px squares at 5% black on `#ebebeb`; a weak vignette (0.2). [src: site-tsubi-club-20261211]
5. **Right-aligned text** in the source's notice block. [src: site-tsubi-club-20261211]

## Colors

- **Fog `#ebebeb`** backdrop and **orange `#ff732d`** text/accent, both from the CSS; the dots measure `#ff742e`. [src: site-tsubi-club-20261211]
- **Burnt orange `#b23d05`** for orange text on fog (4.5:1); `#ff732d` itself reaches 2.6:1 and stays for fills and large marks. [inference]
- **Ink `#1a1a1a`** text; **black** on orange fills (7.3:1).

## Typography

DotGothic16 for display, a stand-in for the source's Basis33; BIZ UDGothic for everything else. [src: site-tsubi-club-20261211]

## Layout

Text and a compact season listing sit on the right, with a clear area for the turning cloud at left. The library is a directory of horizontal image and text entries. The source's character illustration is not reproduced. [inference]

## Elevation & Depth

None at rest; hover shows a 12px hard orange shadow at 30%.

## Shapes

Square panels and fields; cut-corner buttons from the parent.

## Motion & Micro-interaction

- Book (`style.js`, 2D canvas): 9000 points on a 1.15 x 1.6 x 0.34 slab with a perspective divide, turning at 0.38 rad/s with a slower wobble, leaning a few pixels with the pointer. One still frame under reduced motion. [inference: counts and rates; the source's cloud tumbles without pause]
- Photos carry a halftone overlay.
- Hover: panel border turns orange and the hard shadow appears.

## Voice & Content Strategy

Coming-soon notices in lowercase mono with a pixel headline. Template copy stays.

## Components

- **Primary**: orange with black text; secondary orange tint.
- **Inputs**: white translucent, ink border, orange hard shadow on focus.
- **Progress**: orange with ink dots. **Toast**: ink with an orange hard shadow.

## Do's and Don'ts

Do
- Keep orange as dots, tabs and one action colour.
- Keep text ink or burnt orange.

Don't
- Don't set body text in `#ff732d`.
- Don't add blur.

## Evidence

- Live: `/network` loading, idle, hover on the book, the notice, the illustration, the controls, mobile at 390, video `live-network.webm` (the book tumbles through many angles without pause). [src: site-tsubi-club-20261211]
- Not seen: the book's real point count or the shape of its pointer response (none seen).
