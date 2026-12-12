---
name: Ferro Opal
description: Procedural GLSL ES 3.00 material surfaces — black opal, Airy thin-film iridescence, and hand-raised hammered copper — powering both the live WebGL2 hero and stylesheet UI components.
colors:
  bg: "#0b0e12"
  surface: "#12171e"
  surface-2: "#18202a"
  fg: "#eef2f6"
  fg-muted: "#9da8b6"
  border: "rgba(255,255,255,.12)"
  accent: "#45e3c2"
  on-accent: "#041512"
  accent-2: "#6ea8ff"
typography:
  display: { family: Syne, weight: 700, tracking: "-0.03em", line-height: 1.02 }
  body: { family: Inter, weight: 400, size: 15.5px, line-height: 1.65 }
  label: { family: JetBrains Mono, weight: 400, size: 11.5px, tracking: "0.08em", case: uppercase }
rounded:
  sm: 6px
  md: 12px
  lg: 18px
  pill: 999px
spacing:
  base: 4px
  container: 74rem
motion:
  micro: 160ms
  standard: 320ms
  large: 600ms
  ease-out: "cubic-bezier(0.16, 1, 0.3, 1)"
components:
  button-primary: "pill coated in live thin-film / copper GLSL shader texture with specular top rim"
  card: "sculpted hammered-mineral shader texture over dark slab with 1px inset highlight"
  hero: "live 60fps pointer-reactive WebGL2 procedural material canvas with matching pre-baked fallback"
---

## Overview

A stylesheet whose actual surfaces — not just its hero backdrop — are rendered from MIT-licensed GLSL ES 3.00 procedural material modules (`10_opal.glsl`, `06_thinfilm.glsl`, `05_hammered.glsl`, `00_common.glsl`) from `gokayfem/glsl-studies` [src: gh-gokayfem-glsl-studies-20261212].

Why it feels this way:

1. **Real shader materials on UI surfaces.** `style.js` compiles the vendored GLSL ES 3.00 modules in a single WebGL2 context, baking live procedural material maps straight into `--fo-mat-accent` (buttons, pills, progress bars, active switchers, chat bubbles) and `--fo-mat-surface` (cards, panels, stats, app sidebar). Pre-baked WebP fallbacks live in `assets/mats/` for static thumbnails and non-WebGL2 browsers.
2. **Bragg-diffraction opal & Airy thin-film iridescence.** The base hero runs a phone-friendly 3-layer Bragg-lattice black opal field layered with physical 16-wavelength CIE-1931 soap-film reflectance that shifts with pointer movement and time.
3. **Material worlds as palettes.** Switching palettes swaps both the token set and the active GLSL shader: **Base** (Black Opal + Thin-Film), **Hammered Copper** (`05_hammered.glsl` planished copper facets + subtle verdigris valleys), and **White Opal** (`OPAL_HOST_WHITE` luminous pearl porcelain).
4. **Phone-ready WebGL2.** Uses one shared WebGL2 context (released immediately on non-hero pages), caps mobile pixel budget to 320k pixels / DPR ≤ 1.1, pauses when offscreen or hidden, and frames mobile hero copy inside a frosted mineral card for effortless legibility.

## Colors

| Role | Base (Black Opal) | Copper | Porcelain (White Opal) |
|---|---|---|---|
| Page | `#0b0e12` | `#120b08` | `#f3f5f8` |
| Surface | `#12171e` | `#1b110d` | `#ffffff` |
| Text | `#eef2f6` | `#f4e8df` | `#141922` |
| Muted | `#9da8b6` | `#bda494` | `#4b5563` |
| Accent | `#45e3c2` | `#e68a5c` | `#0f766e` |
| Accent 2 | `#6ea8ff` | `#4cc4b0` | `#3b5bdb` |

## Typography

- **Syne** (700/800) for sculptural geometric headlines.
- **Inter** (400/600) for clean, neutral UI and body copy.
- **JetBrains Mono** (400/500, uppercase, `0.08em` tracking) for labels, badges, table headers, and switcher tabs.

## Layout

Sticky frosted navbar (`backdrop-filter: blur(14px)`), shader-surfaced sidebar and stat cards, full-bleed WebGL2 hero replacing key art, and a frosted hero-copy plate on phones (`≤ 480px`) with full-width shader-coated CTAs.

## Elevation & Depth

Subtle 1px top specular rims (`inset 0 1px 0 var(--fo-rim)`) paired with deep dark ambient shadows (`0 12px 30px rgb(0 0 0 / .48)`) so shader-textured slabs read as physical mineral/metal tiles.

## Shapes

Pill CTAs and badges (`999px`), 12px cards/stats, 18px featured panels, 6px inputs, 1px hairline borders.

## Motion & Micro-interaction

- Live pointer-reactive 60fps WebGL2 hero (`canvas.scene`) that pauses offscreen/hidden and renders a still frame under `prefers-reduced-motion`.
- Subtle iridescent drift (`fo-irid`, 9s) across shader-coated primary buttons and progress bars; hover shifts specular position and brightens the rim.

## Voice & Content Strategy

Precise, tactile, materials-lab directness.

## Components

Primary pill buttons, segmented controls, active page-switch tabs, progress bars, and sent chat bubbles all inherit `--fo-mat-accent`; cards, stats, pricing tables, and app sidebars inherit `--fo-mat-surface`.

## Do's and Don'ts

Do:
- Keep body text on clean scrims or matte-tinted shader slabs (≥ 4.5:1 contrast).
- Reuse one WebGL2 context and cap mobile pixel counts.

Don't:
- Don't spawn separate WebGL contexts per card or button.
- Don't put light text directly over bright porcelain/copper specular peaks without a scrim.

## Evidence

- Source repository: `https://github.com/gokayfem/glsl-studies` (MIT license, vendored in `assets/shaders/LICENSE.txt`).
- Vendored GLSL ES 3.00 modules: `00_common.glsl`, `06_thinfilm.glsl`, `10_opal.glsl`, `05_hammered.glsl`.
- Verified live compilation and rendering in Chromium WebGL2 (SwiftShader) at 1440×900 and 390×844 across Base, Copper, and Porcelain palettes.

## Revision 2: lit objects and a pointer lamp (hero superseded by revision 3)

The reference is three renders of one idea: a single material object under a single light [src: gh-gokayfem-glsl-studies-20261212 10_opal.jpg, 06_thinfilm.jpg, 05_hammered.jpg]. The hero now stages exactly that, one object per palette, drawn by one WebGL2 fragment shader.

- **Base:** black opal cabochon on a dark ground, tilted, with Voronoi colour-play patches whose flash depends on the half vector, plus a hard white specular dot [src: 10_opal.jpg].
- **Copper:** raymarched hammered vase on a rippled dune floor. Facets are shaded from the offset to each cell's point, so there are no square grid seams [src: 05_hammered.jpg].
- **Porcelain:** thin-film bubbles on a pale tiled floor with cast shadows and a film that shifts hue with thickness and angle [src: 06_thinfilm.jpg].
- **Lamp:** the pointer moves the light (touch drags it too). Idle, the light orbits slowly. Reduced motion draws one still frame and still re-lights on pointer move. The closing band shows a close-up of the same material under the same lamp (desktop).
- **UI lighting:** the surface under the pointer (cards, buttons, badges, accordion, menus) gets a radial specular glint, the primary button's iridescence slides with the pointer, and shadows on the whole page point away from the lamp.
- **Phone:** the object sits in its own stage above the copy plate, so nothing overlaps. Phone posters (`hero-*-m.webp`) are baked from the shader and used when WebGL2 is missing or in static mode.

## Revision 3: full-bleed fields

The single-object hero (cabochon, vase, bubbles) is replaced by the earlier full-bleed idea, richer. One fragment shader fills the whole hero with the palette's material; the pointer is a lamp close to the surface, idle it orbits slowly. Revision 2's UI glint, lamp shadows and posters stay.

- **Base:** two-to-three Voronoi layers of colour-play cells. Each cell is a tilted facet whose flash depends on the half vector to the lamp. Fire comes in drifting patches over a dark body, with fine glints and a pool of light under the lamp.
- **Copper:** concave hammered dents in two scales. The normal tilts toward each cell's own feature point (`rn`), not `fract(q) - 0.5`, so there are no square seams. Creases darken, a warm environment reflection and a lamp falloff shape the facets, and verdigris sits in the creases.
- **Porcelain:** thin-film interference over a crackled glaze. Film thickness flows (domain-warped noise) and ripples outward from the lamp.
- **Legibility:** scrim and vignette under the copy; on phones the copy sits on a translucent glass plate so the field stays visible.
- **Buttons:** primary and hold buttons drift the film bands slowly while idle (`--fo-drift`); off under reduced motion and `&static=1`. Hover still steers the bands with the pointer.
- **Posters:** `hero-*.webp` and `-m` variants are captured from the shader's reduced-motion frame (idle lamp, no scrim).
