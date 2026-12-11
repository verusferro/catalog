---
name: Pixel Terminal
description: Terminal apps on deep navy, with pixel display type, block-cell bars, braille-dot charts and a light window bar.
colors:
  bg: "#05080f"
  surface: "#0a111d"
  surface-2: "#0e1829"
  fg: "#e9edf5"
  fg-muted: "#8f9ab0"
  fg-dim: "#6f7b95"
  border: "#243049"
  border-strong: "#4b5b80"
  chip: "#e8ecf2"
  accent: "#3ee08f"
  on-accent: "#04120a"
  accent-2: "#f6b24c"
  danger: "#f2604f"
  focus: "#62cdf5"
  select: "#3b82f6"
  chrome: "#f4f5f7"
typography:
  display: { family: Departure Mono, weight: 400, case: lowercase, tracking: 0, line-height: 1.1 }
  body: { family: JetBrains Mono, weight: 400, size: 15px, line-height: 1.7 }
  label: { family: Departure Mono, weight: 400, size: 13px, case: lowercase }
  mono: { family: JetBrains Mono, weight: 400 }
rounded:
  all: 0px
spacing:
  base: 4px
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96]
motion:
  press: 90ms
  hover: 90ms
  enter: 180ms
  scene: 360ms
  ease: "cubic-bezier(.1,.9,.2,1)"
  steps: "steps(3..16)"
components:
  button-primary: "green fill, near-black text, 3px hard shadow #136b41; hover lightens and lifts 1px; press drops 3px and loses the shadow"
  button-secondary: "navy fill, 1px #4b5b80 border, 3px black shadow; hover inverts to the chip colour"
  chip: "inverted #e8ecf2 with #05080f text for hover, tooltips, toasts, selected tabs"
  progress: "10px block cells at 8px fill + 2px gap, green fill, steps() on load"
  window-bar: "#f4f5f7 bar, three traffic-light dots, white tab pill with a dark >_ glyph"
---

# Pixel Terminal

## Overview

The template reads as a terminal app running in a macOS window. A light title bar with traffic lights and a tab pill sits on top of dark navy screens. Everything inside is monospace, sharp-cornered and built from cells.

Why it feels this way:

1. **Pixel display type with two tones.** Titles are Departure Mono in lowercase. The hero title splits into a bright word and a dim word, as in the video's HUD titles. [src: x-2129033440440017207]
2. **Cells, not curves.** Bars, ranges and meters are 10px block cells with a 2px gap; charts are dotted lines and dithered bars; spinners and switches move in `steps()`. [src: x-2129033440440017207]
3. **Light chrome around dark screens.** One near-white title bar is the only light surface on the page; every panel below it is navy or black.
4. **One accent per scene.** Green drives actions and progress, amber marks counters and the active item, red marks failure, cyan marks focus. Each appears as a flat fill, never as a gradient or glow.
5. **Inverted chips for state.** Hover, selected tab, tooltip and toast flip to a light chip with dark text, like the graph labels in the video.
6. **Pixelated imagery.** Photos are pixelated to 5px cells, posterized to eight levels and overlaid with a cell grid. The hero is a low-res fireworks harbor drawn on `canvas.scene`.
7. **Box-drawing borders.** Surfaces get a 1px line plus bracket ticks in the four corners; section rules are dashed.

## Colors

| Role | Hex | Evidence |
|---|---|---|
| Page | `#05080f` | black-navy screens in the ridge and city scenes [src: x-2129033440440017207] |
| Surface / surface 2 | `#0a111d` / `#0e1829` | trace scene navy, finder panel |
| Text / muted / dim | `#e9edf5` / `#8f9ab0` / `#6f7b95` | bright and dim words of the HUD titles |
| Line / strong line | `#243049` / `#4b5b80` | graph edge dots, panel borders |
| Chip | `#e8ecf2` | white graph labels |
| Green | `#3ee08f` | cube city, progress fill, `web` chip |
| Amber | `#f6b24c` | p99 readout, counters, `analytics` chip |
| Red | `#f2604f` | failing pod, `db` row |
| Cyan | `#62cdf5` | trace bars; used for focus and the first chart series |
| Selection blue | `#3b82f6` | left bar on the selected row in the finder |
| Window chrome | `#f4f5f7` | macOS title bar |

Values are eyeballed from frames and rounded; they are not sampled from a stylesheet.

## Typography

- Display and labels: Departure Mono, an open pixel monospace, standing in for the video's pixel display face. Lowercase everywhere, no tracking.
- Body and code: JetBrains Mono, standing in for the video's small UI mono.
- The hero title uses a hard gradient stop at `8ch` to colour the first word bright and the rest dim. It relies on a monospace face and on the title staying on one line.
- Form labels carry a green `$ ` prompt; reading headings carry `## ` and `### `.

## Layout

Template grid unchanged. Section heads get a dashed rule above and a blinking block cursor after the title. The launcher keeps its sidebar; the active item gets a 3px blue left bar.

## Elevation & Depth

No blur. Depth is a hard offset shadow in black (`3px 3px 0`, up to `8px 8px 0` on dialogs). Primary and danger buttons use a darker shade of their own colour as the shadow.

## Shapes

Radius is 0 everywhere. Borders are 1px solid in `#243049`, dashed for rules and drop zones. Corner brackets are 10px × 2px ticks drawn in the inside corners of cards, stats, charts, tables and dialogs; they turn green on hover.

## Motion & Micro-interaction

- Signature animations from the video, all running: blinking cursor after titles, braille-dot chart lines scrolling (`stroke-dashoffset`), bar charts rising in 8 steps, progress and meters filling in 12 steps on load, a fps counter measured from `requestAnimationFrame`, fireworks bursting over a skyline in the hero, a dotted ridgeline drifting toward the viewer behind the sign-up band. [src: x-2129033440440017207]
- Sections reveal with a 5-step top-down wipe as they enter the viewport (`animation-timeline: view()`).
- Press: buttons drop 3px onto their shadow. Hover: buttons lift 1px and flip to the chip colour. Switches move in 4 steps, checkboxes pop in 3 steps, accordions open in 6 steps.
- Focus is a 2px dashed cyan outline. Text inputs show a block caret and a blue left bar.
- Reduced motion: base.css shortens animations; the scene draws one still frame.

## Voice & Content Strategy

Lowercase, short, status-line phrasing: `tui-web rollout`, `19/36 pods`, `1 pod failing`. Numbers and units carry the message; no sentences where a label works.

## Components

- Buttons: flat chips with hard shadows; green primary, navy secondary, ghost without shadow.
- Fields: dark inputs with a 1px `#4b5b80` border; focus adds a blue left bar and a cyan border.
- Badges: outlined; success, warning and danger are solid chips with dark text.
- Tabs and segmented controls: the active item is an inverted chip.
- Progress, meter, range: block cells.
- Charts: dotted 2.5px lines, dithered second series, square bars.
- Tables: dashed row rules, dim lowercase heads, selection-blue bar on row hover.
- Dialog, toast, tooltip: toast and tooltip are chips; dialog is a bordered panel with an 8px hard shadow.

## Do's and Don'ts

- Do keep titles on one line at display size; the two-tone split breaks on wrap.
- Do use green for the one primary action per view and amber for counters.
- Don't add radius, blur, glow or gradients.
- Don't use more than two accents in one panel.
- Don't set body copy in Departure Mono; it is for titles and labels.
