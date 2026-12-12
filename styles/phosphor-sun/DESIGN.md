---
name: Phosphor Sun
description: Deep plum-black pixel windows with 3-ring sun-gold frames, Terminus bitmap type, CRT scanlines, and an incandescent suspended bulb scene across five phosphor palettes.
colors:
  background: "#0d0712"
  surface: "#180c1e"
  surface_alt: "#24112d"
  text: "#f6f0ff"
  text_muted: "#c7b5dc"
  accent: "#ffde29"
  accent_secondary: "#9664ff"
  frame_outer: "#b34f1a"
  frame_mid: "#ff921e"
  frame_inner: "#ffde29"
typography:
  display: Terminus Pixel (TerminusTTF-Bold, OFL)
  body: Terminus Pixel (TerminusTTF-Bold, OFL)
  mono: Terminus Pixel (TerminusTTF-Bold, OFL)
rounded:
  sm: 0px
  md: 0px
  lg: 0px
  pill: 0px
spacing:
  unit: 4px
  container: 72rem
motion:
  micro: 120ms steps(4, end)
  standard: 240ms steps(6, end)
  large: 420ms steps(5, end)
components:
  card: 3-ring stepped pixel frame (#b34f1a / #ff921e / #ffde29) on #180c1e plum surface
  button: crisp 2px bordered pixel block with hard 3px drop shadow and 2px press collapse
  window: World Machine OS top titlebar stripe with geometric _ □ × controls
---

## Overview

Phosphor Sun combines the warm, incandescent RPG windowbox grammar of a dark pixel adventure with the stark retro desktop chrome of its virtual OS edition [src: game-oneshot-20261212].

### Why it feels this way

1. **Three-ring sun-gold pixel frames on deep plum-black**: Every card, dialogue panel, and modal uses `#180c1e` interior fill bordered by the exact 3-step pixel bevel (`#b34f1a` outer rust, `#ff921e` warm tangerine, `#ffde29` inner sun-gold) and a hard pixel drop shadow [src: game-oneshot-20261212].
2. **Incandescent filament light in the dark**: Deep nocturnal plum and CRT-violet shadows are lit from within by a warm phosphor bulb (`#ffffce` to `#ffde29` to `#ff921e`) casting Bayer-dithered light rings and drifting firefly motes [src: game-oneshot-20261212].
3. **World Machine OS window chrome**: Featured launcher panels and dialogs carry a 28px pixel titlebar with flat geometric `_ □ ×` buttons, burgundy selection wells (`#300d1a`), and a lilac pixel pointer cursor (`#ebc7f1` with `#742082` outline) [src: game-oneshot-20261212].
4. **Authentic bitmap monospace type**: Self-hosted `TerminusTTF-Bold` (SIL OFL), the exact Latin typeface from the reference, rendered crisp with zero rounded corners and stepped `steps()` animations [src: game-oneshot-20261212].
5. **Five phosphor OS palettes**: Base Sun & Plum plus four official virtual OS themes (Violet CRT, Phosphor Cyan, Firefly Moss, Neon Crimson) that recolour both the CSS frames and the live hero canvas [src: game-oneshot-20261212].

## Colors

| Role | Hex | Contrast vs `#180c1e` | Evidence |
| --- | --- | --- | --- |
| Page background | `#0d0712` | base | Darkened from `#180c1e` for layered depth `[inference]` |
| Window surface | `#180c1e` | 1:1 | Measured from `Windowskins/normal.png` [src: game-oneshot-20261212] |
| Raised / alt surface | `#24112d` | 1.1:1 | Derived plum step `[inference]` |
| Selection well | `#300d1a` | 1.1:1 | Measured from `Windowskins/normal.png` [src: game-oneshot-20261212] |
| Primary text | `#f6f0ff` | 17.5:1 | Crisp filament white-lilac `[inference]` |
| Secondary text | `#c7b5dc` | 9.6:1 | Muted lilac for body hints and metadata `[inference]` |
| Primary accent (Sun Gold) | `#ffde29` | 14.5:1 | Measured from `Windowskins/normal.png` [src: game-oneshot-20261212] |
| Frame mid (Tangerine) | `#ff921e` | 8.6:1 | Measured from `Windowskins/normal.png` [src: game-oneshot-20261212] |
| Frame outer (Rust) | `#b34f1a` | 3.5:1 (non-text border) | Measured from `Windowskins/normal.png` [src: game-oneshot-20261212] |
| Secondary accent (Violet) | `#9664ff` | 5.2:1 | Measured from `themes_metadata.json` (`purple`) [src: game-oneshot-20261212] |

## Palettes

All four alternate palettes trace directly to `gamedata/twm/themes_metadata.json` [src: game-oneshot-20261212] and maintain at least 4.5:1 text contrast on every surface:

- **Violet CRT (`violet-crt`)**: Page `#07050c`, surface `#110c1c`, text `#f2ecff` (17.8:1), muted `#c2b0e4` (9.8:1), accent `#9664ff` (5.5:1, `purple` primary), mid frame `#6442a5`.
- **Phosphor Cyan (`phosphor-cyan`)**: Page `#060c10`, surface `#0c171f`, text `#e8f9fa` (17.2:1), muted `#9bcdd2` (10.5:1), accent `#35cdd2` (9.6:1, `teal` primary), mid frame `#196f71`.
- **Firefly Moss (`firefly-moss`)**: Page `#060e09`, surface `#0d1c13`, text `#e8faee` (16.9:1), muted `#9fd0af` (10.4:1), accent `#3fd564` (9.8:1, `green` primary), mid frame `#0a8a49`.
- **Neon Crimson (`neon-crimson`)**: Page `#0f060c`, surface `#1b0b16`, text `#ffedf5` (17.4:1), muted `#dfa8c2` (9.5:1), accent `#ff5c9c` (6.8:1, lightened from `#d5216a` for AA text contrast while keeping `#d5216a` and `#6a103e` on borders and frames).

## Typography

- **Family**: Self-hosted `TerminusTTF-Bold` (SIL OFL) bundled as `assets/fonts/TerminusTTF-Bold.woff2`, directly from `OneShot/Fonts/TerminusTTF-Bold.ttf` [src: game-oneshot-20261212].
- **Rendering**: Geometric precision, uppercase display headings and labels (`letter-spacing: 0.08em`), crisp `2px 2px 0` pixel text shadows on headings and hero titles.
- **Scale**: Tight bitmap progression from `0.78rem` meta up to `clamp(2.1rem, 4.8vw, 3.6rem)` hero display.

## Layout

- Dark CRT-scanline and 32px pixel-grid page backdrop.
- Top navigation bar styled as a retro OS taskbar with a diamond `◈` brand mark and 2px amber bottom rule.
- Launcher app frame (`app.html`) wrapped in a full 3-ring windowbox with a darker sidebar rail.
- At `<= 480px`, outer shadows tighten to 2px and chrome padding compacts while keeping all navigation, cards, and controls reachable.

## Elevation & Depth

- Zero soft drop shadows on containers; all depth comes from hard 0px-blur pixel offsets (`3px 3px 0`, `5px 5px 0`, `7px 7px 0`).
- Primary actions and the hero card emit a tight phosphor radial halo (`rgba(255, 222, 41, 0.28)`).

## Shapes

- Strict `0px` radii everywhere (`--r-sm`, `--r-md`, `--r-lg`, `--r-pill`).
- Layered inset box-shadows simulate the 3-step pixel border of `Windowskins/normal.png` without requiring border-image raster assets [src: game-oneshot-20261212].

## Motion & Micro-interaction

- **Cadence**: All transitions use stepped timing (`steps(4, end)`, `steps(6, end)`) at 120ms to 420ms; the hero canvas runs at a retro ~15 fps cadence.
- **Hero scene (`style.js`)**: Procedural 2D pixel canvas. The sun bulb hangs from a stepped cord and swings as a damped pendulum toward the pointer (idle sway otherwise), with a Bayer-dithered halo that scales with the hero. The CRT stack sits on top of the real `.hero-season` card and its glass brightens as the bulb swings near; fireflies brighten near the sun. On phones the bulb is small, hangs top-right above the title and never overlaps copy or buttons; the CRTs are dropped. Respects `isStatic` (one still frame), `reducedMotion`, tab visibility and offscreen pausing [src: game-oneshot-20261212 Titles/normal.png].
- **Carried lamp (all pages, fine pointers only)**: the sun follows the cursor with a short lag and lights the page as three hard rings dithered through a 2px checker mask (`html[data-ps-lamp]`, `--ps-lx/--ps-ly`). It is off over the hero (which has its own bulb), on touch, under `html.is-static`, and is removed on teardown.
- **Phosphor refresh band**: a 160px faint gold band rolls down the viewport in 48 steps every 11s (off under reduced motion and static).
- **Dialogue and windows**: `.hero-season` and player quotes carry a bobbing `▼` next marker like the RPG text box; `.pricing`, `.player`, `.calendar`, `.notifications` and `.chat` carry the same `_ □ ×` OS title bar as the featured launcher panel; the current page in the switcher gets the `▸` menu cursor.
- **Micro-interactions**: Primary buttons pulse with a stepped filament glow; button hovers lift `(-1px, -1px)` and presses collapse `(2px, 2px)`; menu and sidebar links display a bobbing `▸` pixel cursor; icon buttons have stepped per-icon reactions (gear rotation, heart/star hop, bell shake, arrow nudge); interactive elements use a custom lilac pixel pointer cursor matching `cursor.xnb` [src: game-oneshot-20261212].

## Voice & Content Strategy

Quiet, direct, slightly wistful machine-room tone: short system prompts, plain declarative status labels, and unhurried dialogue. Never loud marketing copy.

## Components

- **Windowboxes (`.card`, `.pricing`, `.hero-season`, `dialog.dialog`)**: `#180c1e` interior with 3-ring amber-gold pixel frame and hard pixel shadow.
- **OS Titlebars (`.game-featured`, `dialog.dialog`)**: 28px violet chrome header with `_ □ ×` window glyphs.
- **Buttons**: Crisp 2px pixel borders, high-contrast sun-gold primary fill with dark plum text, burgundy secondary fill, muted inactive disabled state.
- **Data & Reading**: Segmented pixel-block progress bars, dashed gridline charts with dither fills, glowing pixel reading progress bar, and `▸` active TOC markers.

## Do's and Don'ts

- **Do** keep corners sharp (`0px`), borders crisp, and animations stepped.
- **Do** preserve high contrast (`>= 4.5:1`) for all body and muted text on dark plum/CRT surfaces.
- **Don't** add smooth glassmorphism blurs, pill radii, or soft drop shadows.
- **Don't** bundle copyrighted game illustrations or character sprites; keep imagery procedural or applied via `--media-*` filters.

## Evidence

- Inspected local installations of OneShot (2016) and OneShot: World Machine Edition [src: game-oneshot-20261212]:
  - `OneShot/Graphics/Windowskins/normal.png`: measured `#180c1e` interior, `#300d1a` selection well, `#b34f1a` / `#ff921e` / `#ffde29` 3-ring frame.
  - `OneShot/Graphics/Titles/normal.png`: measured `#23081e` / `#2c0d29` deep plum shadows and `#ffffce` filament highlight.
  - `OneShot/Fonts/TerminusTTF-Bold.ttf` & `OneShot/CREDITS.txt`: verified SIL OFL license and converted to `TerminusTTF-Bold.woff2`.
  - `OneShot World Machine Edition/gamedata/twm/themes_metadata.json`: measured all official OS theme primaries (`purple #9664ff`, `teal #35cdd2`, `green #3fd564`, `red #d5216a`, `yellow #ffd26a`).
  - Decoded and visually inspected WME XNB textures: `ui/window_frame.xnb`, `the_world_machine/window_buttons.xnb`, `the_world_machine/cursor.xnb`, `the_world_machine/wallpaper/default.xnb`.
- Phase 5 (2026-12-12) is an interpretation, not a capture: the pendulum bulb, carried lamp and roll band are my reading of the game's single-light-source darkness and the CRT wallpaper `[inference]`.
- Not captured: live gameplay video from the Windows `.exe` binaries (not executable in the Linux container); motion cadence and bulb pulse were reconstructed from the inspected sprites and tile/cursor assets.
