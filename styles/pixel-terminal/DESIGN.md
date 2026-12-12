---
name: Pixel Terminal
description: Terminal apps in a macOS window with pixel display type, block-cell bars and dotted charts, in seven looks from navy to koi pond.
colors:
  chrome: "#f4f5f7"
  chrome-ink: "#1f2229"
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
  button: "flat chip, 3px hard shadow in a tint of its own colour; hover lifts 1px and flips to the chip colour; press drops 3px and loses the shadow"
  progress: "10px block cells at 8px fill + 2px gap, steps() on load"
  window-bar: "#f4f5f7 bar, three traffic-light dots, white tab pill with a dark >_ glyph; the same in every palette"
---

# Pixel Terminal

## Overview

One source, fifteen apps in thirty seconds, each with its own look. The base look is **navy**; five alternate palettes (`?palette=<id>`: ink, vault, koi, radar, runner) recolour it and add a scene; one variant (pane) also changes shapes. The shared parts below hold for all of them. Palette details are in Palettes.

What every palette shares [src: x-2129033440440017207]:

1. **Light window chrome.** Every app sits in the same near-white macOS title bar with traffic lights and a `>_` tab pill; the page nav is that bar.
2. **Pixel display type with two tones.** Titles are Departure Mono in lowercase. The hero title splits into a bright word and a dim word, as in the HUD titles.
3. **Cells, not curves.** Bars, ranges and meters are block cells with a 2px gap; charts are dotted lines and dithered bars; spinners and switches move in `steps()`.
4. **Zero radius, hard shadows.** Sharp corners, a flat offset shadow that buttons press into.
5. **Pixelated imagery.** Photos are pixelated to 5px cells, posterized to eight levels and overlaid with a cell grid; scenes are drawn at 3 to 6 css px per pixel.
6. **A status line** along the bottom edge, like the apps' key-hint footers (`enter send  ctrl+c quit ... 60 fps`): key hints on the left, a measured 60 fps readout on the right, in every palette [src: x-2129033440440017207 chat and logs apps]. The hints are live: `1 2 3` click the page-switch links, `/` focuses search, `j` `k` scroll, `g` goes to the top (`shift+g` bottom). The pressed key flashes. Keys are ignored inside fields and dialogs. Phones and touch screens show only the fps readout.
7. **Step motion.** 5-step wipe on section enter, 4-step switches, 6-step accordions, block-cursor blink.

## Structure

- `style.css`: everything is written against colour roles and helper tokens. The navy values sit in `:root`; each palette is a `:root[data-palette="<id>"]` block in `@category palette`, and its extra rules are scoped the same way inside the category they belong to.
- `style.js`: pixelate filter for photos, the status line (key hints, shortcuts and fps readout), scene helpers (`runScene`, `tiny`, `mulberry`, `PX`), and a dynamic import of the active palette's scene from `assets/scenes/<id>.js` (navy when none is set). `assets/corridor.js` is the corridor renderer for vault and runner.
- Helper tokens a palette may set: `--pt-bright`, `--pt-dim`, `--pt-hero-bright`, `--pt-hero-dim`, `--pt-line-hi`, `--pt-select`, `--pt-chip`, `--pt-chip-ink`, `--pt-on-2`, `--pt-well`, `--pt-well-hi`, `--pt-track`, `--pt-track-2`, `--pt-faint`, `--pt-deep`, `--pt-me`, `--pt-shadow`, `--pt-accent-deep`, `--pt-accent-hi`, `--pt-danger-deep`, `--pt-danger-hi`, `--pt-cell-line`, `--pt-hero-bg`. A palette sets all of them; unset ones would fall back to navy.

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
| Cyan | `#62cdf5` | trace bars; focus ring and first chart series |
| Selection blue | `#3b82f6` | left bar on the selected row in the finder |
| Window chrome | `#f4f5f7` | macOS title bar, the same in every palette |

Values are eyeballed from frames. Navy scene: fireworks over a harbor (hero) and a braille ridgeline behind the band.

## Typography

- Display and labels: Departure Mono, an open pixel monospace, standing in for the video's pixel display face. Lowercase everywhere, no tracking.
- Body and code: JetBrains Mono, standing in for the video's small UI mono.
- The hero title uses a hard gradient stop at `8ch` to colour the first word bright and the rest dim. It relies on a monospace face and on the title staying on one line.
- Form labels carry a green `$ ` prompt; reading headings carry `## ` and `### `.

## Layout

Template grid unchanged. Section heads get a dashed rule above and a blinking block cursor after the title. The launcher keeps its sidebar; the active item gets a 3px left bar.

## Elevation & Depth

No blur. Depth is a hard offset shadow (`3px 3px 0`, up to `8px 8px 0` on dialogs) in `--pt-shadow`. Primary and danger buttons use a darker shade of their own colour.

## Shapes

Radius is 0 everywhere. Borders are 1px solid, dashed for rules and drop zones. Corner brackets are 10px × 2px ticks in the inside corners of cards, stats, charts, tables and dialogs; they turn to the accent on hover.

## Motion & Micro-interaction

- Signature animations, all running: blinking cursor after titles, dotted chart lines scrolling (`stroke-dashoffset`), bar charts rising in 8 steps, progress and meters filling in 12 steps on load, the fps readout. each palette adds its scene. [src: x-2129033440440017207]
- Sections reveal with a 5-step top-down wipe as they enter the viewport (`animation-timeline: view()`).
- Press: buttons drop 3px onto their shadow. Hover: buttons lift 1px and flip to the chip colour. Switches move in 4 steps, checkboxes pop in 3 steps, accordions open in 6 steps.
- Focus is a 2px dashed outline. Text inputs show a block caret and a left bar.
- Scenes pause offscreen and while the tab is hidden; reduced motion and `static=1` draw one still frame.

## Mobile

At 480px and below the scene becomes a square window above the copy, like the apps in the video (which are square), and the hero text sits on the plain page colour below it. The nav drops its trailing button and keeps the traffic lights.

## Palettes

Each is scoped by `:root[data-palette="<id>"]`; its scene is `assets/scenes/<id>.js`. Besides tokens, a palette changes only what is listed.

### Ink

The fluid app at 0:28: grainy cream paper, a navy ink and an orange ink swirling into thin filaments, and a cursor stirring them; the caption reads "drag to stir" [src: x-2129033440440017207].

Why it feels this way:

1. **Two inks on paper.** Navy for text, actions and borders; orange only as the second ink: hover, highlights, progress tail.
2. **Grain.** A feTurbulence paper grain sits under everything.
3. **Real fluid.** The hero is a stable-fluids simulation. Ink keeps thin edges (a sharpening step offsets numerical blur) and curls under the pointer.
4. **Navy ink shadows.** Hard shadows are navy, not black, like stamped ink.
5. **Same pixel grammar, quieter.** Cell bars, steps and the window chrome stay; surfaces are warm and light.

| Role | Hex | Evidence |
|---|---|---|
| Paper | `#f2ecdb` | background in the frames |
| Card | `#faf6ea` | derived |
| Fibre | `#e7dfc8` | derived |
| Navy ink | `#131a5c` | ink in the frames; text and accent |
| Orange ink | `#f0900a` | second ink |
| Periwinkle | `#565b86` | derived muted text, 5.6:1 on paper |

Eyeballed from frames.

Motion and interaction:

- Scene: ink flows continuously. A hidden pair of hands stirs on slow loops when nobody does; dragging across the hero adds force and ink (navy and orange alternate). Reduced motion and static draw one still.
- Hover turns actions orange; the primary press drops into its navy shadow.
- Below 480px the scene is a square window above the copy (parent rule); the scene redraws at 2 to 3 css px per pixel. Horizontal drags stir; vertical drags scroll (`touch-action: pan-y`).

### Vault

The shooter app at 0:26: a first-person sandstone block corridor, wall torches, a teal drone, a gold-striped gun, "+100" pops and a dark brown HUD strip with a gold score [src: x-2129033440440017207].

Why it feels this way:

1. **Warm dark.** Cellar brown surfaces, sand text, gold actions.
2. **One cool accent.** Teal from the drone marks focus, selection and the second chart series.
3. **Stone light.** Raised surfaces get a 2px lit top edge like a block face.
4. **A drawn corridor.** The hero is a per-pixel pseudo-3D corridor with brick mortar, planks, ceiling beams and torch glow.
5. **Shots.** Pressing a button flashes gold and rings out.

| Role | Hex | Evidence |
|---|---|---|
| Cellar | `#1b140e` | HUD strip and corridor shadows |
| Stone | `#281e15` / `#34281b` | derived |
| Sand | `#f2e3c3` | bright HUD word |
| Dust | `#b8a07a` | dim HUD word |
| Gold | `#e8b04a` | score, gun stripes |
| Drone teal | `#2bb9b4` | drone body |
| Wall tan | `#c99d62` family | blocks (scene only) |

Eyeballed from frames.

Motion and interaction:

- Scene: the camera drifts down the corridor; torches flicker; every nine seconds a drone floats in with a bob, gets shot (tracer from the gun, muzzle flash), bursts into teal, white and gold bits and a "+100" rises. The crosshair follows the pointer; pressing fires a flash.
- Buttons flash a gold outline and fade on press.
- Below 480px the scene is a square window above the copy (parent rule); the scene redraws at 2 to 3 css px per pixel.

### Koi

The koi app at 0:06: white and orange koi on deep blue water, bokeh and light streaks drifting, fish gathering around the cursor and rings spreading from it [src: x-2129033440440017207].

Why it feels this way:

1. **Deep blue, nothing else cold.** Surfaces are three steps of the water blue; text is pearl.
2. **Koi colours as accents.** Orange-red for actions, gold for focus and selection, white for chips.
3. **Rings.** Cards and buttons spread two thin rings on hover and press, like a touch on the water.
4. **Slender fish drawn in cells.** Each koi is a 14-segment chain with patches, fins and a fanned tail.
5. **Soft light.** Translucent blobs and streaks drift under the fish.

| Role | Hex | Evidence |
|---|---|---|
| Deep water | `#050b4a` | frame background |
| Pool | `#0a1470` / `#0e1c86` | derived |
| Pearl | `#f6f1e8` | fish white |
| Mist | `#a9b8f2` | derived muted text |
| Koi red | `#ff6a3d` | fish patches, accent |
| Gold | `#ffc23a` | gold koi, focus |
| Ripple | `#bed0ff` | ring colour in the scene |

Eyeballed from frames.

Motion and interaction:

- Scene: nine koi swim as a school. They circle the pointer while it is over the hero; otherwise a slow wandering point. Moving or pressing drops rings that expand and fade. Light blobs drift.
- Cards spread two rings on hover; a button press sends a ring out.
- Below 480px the scene is a square window above the copy (parent rule); the scene redraws at 2 to 3 css px per pixel. With no pointer the school wanders on its own and a ring drops every 2.6 s.

### Radar

The radar app at 0:22: a slate map, range rings, a thin coast line, a spiral storm in blue-to-red rain cells, wind arrows, a beam sweeping round the eye and an amber mm/h readout [src: x-2129033440440017207].

Why it feels this way:

1. **Rain ramp.** Blue, cyan, yellow, orange, red and a pale hot core: seven flat steps, the one gradient the family allows.
2. **Slate, not navy.** Cooler and greyer than navy; range rings are the only decoration.
3. **Amber readouts.** Numbers and counters take amber.
4. **A sweep.** The beam leaves a lit trail; cells brighten as it passes and settle dimmer.
5. **Quantised.** The storm is 6px cells in flat levels, not a smooth field.

| Role | Hex | Evidence |
|---|---|---|
| Slate | `#0e141c` | map background |
| Panel | `#16202b` / `#1e2a39` | derived |
| Ramp | `#2b59c3` `#3d8ef2` `#7ccfff` `#f0e040` `#f2a02e` `#ea4338` `#fff0d0` | legend swatches |
| Amber | `#f2a02e` | mm/h readout |
| Text | `#eaf0f7` | HUD |

Eyeballed from frames.

Motion and interaction:

- Scene: the spiral turns slowly; the beam sweeps once every 5.7 s with a brightening wedge behind it; wind arrows rotate with a wobble; a second small storm drifts at top right.
- Progress and loading bars fill with the rain ramp.
- Below 480px the scene is a square window above the copy (parent rule); the scene redraws at 2 to 3 css px per pixel.

### Runner

The runner app at 0:10: a pale blue-grey floor between dark server racks with blinking LEDs, yellow and green cable trays overhead, a blue light strip along the wall and pink diamonds with halos approaching; the HUD counts a pace multiplier [src: x-2129033440440017207].

Why it feels this way:

1. **Light surfaces, dark racks.** Pages are pale blue-grey; the hero corridor is the dark part.
2. **Pink for the one thing to chase.** Diamonds are the accent: primary actions, selection, deltas.
3. **Blue edge.** The floor's light strip becomes the second accent and focus ring.
4. **Speed.** The corridor moves at 3 units per second; diamonds burst when passed.
5. **LED texture.** The band shows rack LEDs scrolling down.

| Role | Hex | Evidence |
|---|---|---|
| Floor | `#dde4ee` | floor panels |
| Panel | `#f3f6fb` / `#c9d3e2` | derived |
| Rack navy | `#131b34` | racks, text |
| Diamond pink | `#d42a78` (page) / `#ff5fa5` (scene) | diamonds; page value darkened for contrast |
| Edge blue | `#1f6fd6` / `#4aa3f5` | floor strip |
| Tray yellow / LED green | `#f2c230` / `#3fd18a` | ceiling trays, LEDs |

Eyeballed from frames.

Motion and interaction:

- Scene: the corridor rushes toward the viewer; diamonds in changing lanes pulse and burst into a ring of dots as they pass. The band's LED texture scrolls in 12 steps.
- Hover inverts buttons to navy; press drops them into the shadow.
- Below 480px the scene is a square window above the copy (parent rule); the scene redraws at 2 to 3 css px per pixel.

## Variants

- **Pane** (`variants/pane/`): the beige desktop app. It is a variant, not a palette, because it changes geometry: 2px ink borders, title-bar section heads, bevel-free hard shadows, no corner ticks. See its own DESIGN.md.

## Voice & Content Strategy

Lowercase, short, status-line phrasing: `tui-web rollout`, `19/36 pods`, `1 pod failing`. Numbers and units carry the message; no sentences where a label works.

## Components

- Buttons: flat chips with hard shadows; primary in the accent, secondary on the surface, ghost without shadow.
- Fields: wells with a 1px strong border; focus adds a left bar and a focus-colour border.
- Badges: outlined; success, warning and danger are solid chips.
- Tabs and segmented controls: the active item is an inverted chip.
- Progress, meter, range: block cells.
- Charts: dotted 2.5px lines, dithered second series, square bars.
- Tables: dashed row rules, dim lowercase heads, left bar on row hover.
- Dialog, toast, tooltip: toast and tooltip are chips; dialog is a bordered panel with an 8px hard shadow.

## Do's and Don'ts

- Do keep titles on one line at display size; the two-tone split breaks on wrap.
- Do keep one primary action per view in the accent.
- Don't add radius, blur, glow or gradients (radar's rain ramp is the one gradient).
- Don't set body copy in Departure Mono; it is for titles and labels.
- Don't hard-code colours in components; add a helper token and set it in every palette.

## Evidence

Source: one 30 s video, 1080×1080 at 60 fps, 15 apps of about 2 s each [src: x-2129033440440017207]. All 120 frames at 4 fps and the full-resolution frames of each variant's app were viewed. Timestamps (checked against the frames): fireworks 0:00, ridge 0:02, chat 0:04, koi 0:06, graph 0:08, runner 0:10, globe 0:12, logs 0:14, rollout 0:16, pane 0:18, trace 0:20, radar 0:22, finder 0:24, vault 0:26, ink 0:28.

Per palette:

- Pane: Video scene: desktop 0:18-0:20, seen at 4 fps and full resolution [src: x-2129033440440017207]. The menu bar with its clock (9:42) is not recreated; the template's window bar stands in. The panes' pixel font is heavier than Departure Mono; a 3×5 bitmap font draws the pane titles inside the canvas. Behaviour of the panes beyond the drag is a guess.
- Ink: Video scene: fluid 0:28-0:30, seen at 4 fps and full resolution [src: x-2129033440440017207]. The simulation is a derived reading: the original's solver and its dye behaviour are not visible. Touch behaviour is a guess.
- Vault: Video scene: shooter 0:26-0:28, seen at 4 fps and full resolution [src: x-2129033440440017207]. The drone's shot cycle, the tracer and the pointer behaviour are derived; the video shows an auto-aimed sequence. Corridor textures are redrawn, not traced.
- Koi: Video scene: koi 0:06-0:08, seen at 4 fps and full resolution [src: x-2129033440440017207]. The fish are redrawn, not traced; swimming rules and ripple behaviour are derived.
- Radar: Video scene: radar 0:22-0:24, seen at 4 fps and full resolution [src: x-2129033440440017207]. The storm field is a procedural spiral, not the app's data. The coast line is a generic wave. Colour ramp read from the legend swatches.
- Runner: Video scene: runner 0:10-0:12, seen at 4 fps and full resolution [src: x-2129033440440017207]. The pace HUD and the server name flicker are not recreated. Diamond lanes and burst are derived.

Not captured: the video has no scrolling pages, hover states or mobile layouts. Every web component, micro-interaction and the mobile square scene is derived. The apps' own fonts are not identifiable; Departure Mono and JetBrains Mono are stand-ins.
