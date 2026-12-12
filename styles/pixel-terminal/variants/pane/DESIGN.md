---
name: Pixel Terminal / Pane
description: Beige retro desktop with blue title-bar panes, bevelled buttons and a dotted backdrop.
colors:
  bg: "#ddd7c8"
  surface: "#f7f3e9"
  surface-2: "#cdc6b4"
  fg: "#1c1b22"
  fg-muted: "#5a5861"
  border: "#1c1b22"
  accent: "#1f4fd0"
  on-accent: "#ffffff"
  accent-2: "#f2b705"
  title-idle: "#7f869c"
---

# Pixel Terminal / Pane

A variant of [Pixel Terminal](../DESIGN.md) (not a palette: it changes borders, title bars and shapes): window chrome, pixel display type, cell bars, dotted charts, fps readout and step motion come from the parent. This file holds what differs.

## Overview

The desktop app at 0:18: a beige screen with a dot grid, overlapping panes (paint, chart, globe, clock), a menu bar with a blue-and-yellow mark, and a cursor dragging the clock pane over the others [src: x-2129033440440017207].

Why it feels this way:

1. **Title bars carry the identity.** Active panes have a blue bar with a yellow square and white pixel type; idle ones are grey-lilac with a pale square. Section titles reuse this bar.
2. **Hard ink outlines.** 2px near-black borders and a 3px offset shadow on every pane, like the video's window frames.
3. **Beige, not white.** Desk `#ddd7c8` with a dot grid; pane faces are warmer white.
4. **Bevel-free but tactile.** Buttons press into their shadow; hover turns them yellow.
5. **Tiny pixel widgets.** Paint swatches, a bar chart, a spinning globe and an analog clock fill the hero panes.

## Colors

| Role | Hex | Evidence |
|---|---|---|
| Desk | `#ddd7c8` | desktop background in the frames |
| Dots | `#c3bba7` / `#bdb4a0` | dot grid |
| Pane face | `#f7f3e9` / `#fbf9f2` | window interiors |
| Ink | `#1c1b22` | borders, text, cursor |
| Blue | `#1f4fd0` | active title bar, chart bars, paint stroke |
| Yellow | `#f2b705` | title-bar square, clock pin, last chart bar |
| Idle grey | `#7f869c` | inactive title bar |

Eyeballed from frames.

## Typography

Unchanged: Departure Mono for titles and labels, JetBrains Mono for body. The hero title's bright and dim words use `--pt-hero-bright` and `--pt-hero-dim`. Section titles sit in a blue bar in white.

## Layout

Section titles become blue title bars; cards and panels get the 2px ink frame and 3px shadow; corner brackets are removed. Feature rows divide with a 2px dotted rule.

## Elevation & Depth

Hard ink shadows only, 3px, 6px on dialogs. No blur.

## Shapes

Radius 0, 2px solid ink borders. Table heads are blue bars.

## Motion & Micro-interaction

- Scene: the pen draws a blue stroke over seven seconds then clears; chart bars breathe; the globe turns; the clock shows the real time with a ticking second hand. Every nine seconds the cursor walks to the clock's title bar, drags the pane up and across the others, drops it and walks back.
- The home page's season card is a pane: a blue title bar with the yellow square, draggable by it with a mouse or pen, moved with shift+arrows while focused, Escape resets. Touch scrolls as usual. [src: x-2129033440440017207 pane app, cursor drags the clock pane]
- Hover turns buttons, tabs, rows and pagination yellow; press drops the button into its shadow.
- Below 480px the scene is a square window above the copy (parent rule); the scene redraws at 2 to 3 css px per pixel. The panes centre in the square.

## Voice & Content Strategy

Same lowercase status voice as the parent.

## Components

Parent components with 2px ink borders: blue primary, pane-face secondary, yellow hover, blue selected tabs, ink toasts.

## Do's and Don'ts

- Do keep yellow for hover and the single highlight per pane.
- Don't use gradients; the globe shades in three flat steps.
- Don't round the pane corners.

## Evidence

Video scene: desktop 0:18-0:20, seen at 4 fps and full resolution [src: x-2129033440440017207]. The menu bar with its clock (9:42) is not recreated; the template's window bar stands in. The panes' pixel font is heavier than Departure Mono; a 3×5 bitmap font draws the pane titles inside the canvas. Behaviour of the panes beyond the drag is a guess.
