---
name: Raspberry Candy
description: A cream page, fat rounded raspberry headings and pill buttons that sit on a hard wine shadow and sink into it when pressed. Section edges are scalloped like fruit skin; every control answers with a springy squash.
colors:
  cream: "#fff4ec"
  blush: "#ffeadd"
  peach-ring: "#ffcdbc"
  raspberry: "#d6004e"
  skin-pink: "#ff0a5e"
  rind: "#8c0037"
  wine: "#43001d"
  highlighter: "#e8ef00"
  pale-leaf: "#e6edbd"
  leaf: "#2f7a00"
  ember: "#ff6a34"
typography:
  display:
    fontFamily: Bagel Fat One
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: 0.005em
  body:
    fontFamily: Figtree
    fontWeight: 400
    fontSize: 17px
    lineHeight: 1.55
  label:
    fontFamily: Figtree
    fontWeight: 800
  mono:
    fontFamily: JetBrains Mono
    fontWeight: 400
rounded:
  sm: 11px
  md: 19px
  lg: 24px
  pill: 999px
spacing:
  unit: 4px
  gutter: 80px
  section: 136px
motion:
  micro: 150ms ease-out
  standard: 200ms cubic-bezier(0.16, 1, 0.3, 1)
  spring: 300-450ms cubic-bezier(0.2, 1.4, 0.4, 1)
  press: 60ms
components:
  button-primary: { bg: "#d6004e", fg: "#ffffff", border: "4px solid #fff", radius: 999px, shadow: "0 0 0 1px #ffcdbc, 0 6px 0 1px #8c0037", hover: "translateY(-2px), drop 8px", active: "translateY(5px), drop 1px" }
  button-secondary: { bg: "#ffffff", fg: "#d6004e", radius: 999px, shadow: "0 0 0 2px #ffcdbc, 0 6px 0 2px #ffcdbc" }
  tab: { bg: "#ffeadd", fg: "#43001d", radius: 999px, selected: "raspberry fill with a white edge" }
  card: { bg: "#ffffff", border: "4px solid #fff", radius: 24px, shadow: "0 0 0 1px #ffcdbc, 0 6px 0 1px #ffcdbc" }
  note-chip: { bg: "#e8ef00", fg: "#43001d", radius: 11px, shadow: "0 4px 0 rgba(67,0,29,.45)" }
  code-chip: { bg: "#43001d", fg: "#ffeee5", font: JetBrains Mono, radius: 11px }
---

# Raspberry Candy

## Overview

A page you want to poke. Everything is chunky, glossy and a little too sweet, but the copy stays readable: dark wine text on cream, big type only for headings [src: site-lichii-org-20261107].

Why it feels this way:

1. **Fat display type with a sticker edge.** Headings are Bagel Fat One. The hero title fills with an ember-to-raspberry gradient and gets a white outline plus a faint blush drop, like a printed sticker.
2. **Hard shadows, not blurs.** Buttons, cards and icon buttons rest on a solid offset (`0 6px 0 1px`) in wine or peach, wrapped in a 1 px peach ring. Pressing translates the element down by the shadow's height, so it sits flat on the page. Blurred shadows are kept for popovers and stickers only.
3. **Scalloped edges.** Coloured bands (pale leaf, raspberry, wine footer) end in rows of half circles that bite into the cream, and the hero floor is a field of overlapping glossy discs, like fruit skin.
4. **A warm, narrow palette.** Cream page, raspberry as the only action colour, wine for text and shadows, one loud highlighter yellow for notes, selection and timeline lines, pale green as the cool counterweight.
5. **Everything is a pill or a bubble.** Radii are 16 / 24 / 999 px. Tabs, buttons, chips, inputs and menu rows are pills; cards and panels are 24 px with a white 4 px rim.
6. **Springy answers.** Controls overshoot: icons spin or jiggle on hover, toggles squash when they land, the menu pops from its trigger like gum. The source itself only animates 150-200 ms ease-out hovers; the bounce is an extrapolation of its press-down logic.

## Colors

| Role | Hex | Evidence |
|---|---|---|
| Page | `#fff4ec` | measured background [src: site-lichii-org-20261107] |
| Blush | `#ffeadd` | measured "flesh" tint, tabs, tracks |
| Peach ring | `#ffcdbc` | the 1 px ring around buttons and cards |
| Raspberry | `#d6004e` | measured primary |
| Skin pink | `#ff0a5e` | scale texture and gradient top |
| Rind | `#8c0037` | pressed shadows, footer, danger; measured darker raspberry |
| Wine | `#43001d` | measured text and shadow colour |
| Highlighter | `#e8ef00` | measured note chip, timeline line |
| Pale leaf | `#e6edbd` | measured pale green section |
| Leaf | `#2f7a00` | success; darkened from the source's lime for contrast (inferred) |
| Ember | `#ff6a34` | headline gradient start |

Wine on cream is about 15:1; white on raspberry about 6.5:1. Highlighter yellow only ever carries wine text or is a line.

## Dark

Night orchard: a wine-black page, plum paper, the same candy pink and highlighter lime. Sticker edges stay, now cut from plum instead of white. Dark is a ready palette (`:root[data-palette="dark"]`, preview with `?palette=dark`).

| Role | Light | Dark |
|---|---|---|
| Page | `#fff4ec` | `#240812` |
| Paper (cards, fields, sticker edges) | `#ffffff` | `#3a1023` |
| Sunken | `#ffeadd` | `#2e0c1b` |
| Ring | `#ffcdbc` | `#5e2340` |
| Text | `#43001d` | `#ffe9ef` |
| Muted | `#6f1a3d` | `#e8b3c4` |
| Raspberry (action, headings) | `#d6004e` | `#ff6b9a`, text on it `#2a0614` |
| Berry band | `#d6004e` | `#8a0f3f` |
| Pale leaf band | `#e6edbd` | `#2e3511` |
| Wine panels (code, toast, band card, phone) | `#43001d` | `#14030a` |
| Rind (footer, hard drop) | `#8c0037` | `#5c0626` |
| Highlighter | `#e8ef00` | unchanged, text on it `#2a0614` |
| Success, warning, danger | `#2f7a00`, `#a34700`, `#8c0037` | `#9ad84f`, `#ffa05a`, `#ff7c9e` |

- Buttons keep the hard drop; the raspberry fill is bright pink with deep wine text, because white on a bright pink fails 4.5:1.
- The scale wall uses darker discs (`#c01a55`, `#cf3566`) outlined in rind on `#a00a40`. Bands, footer and berry band keep white text.
- Photos: saturate 1.05, brightness 0.88, a 20 % plum veil.
- Contrast (dark): text on page 16.2, paper 14.2, sunken 15.3, leaf 11.1. Muted on page 10.4, paper 9.1, leaf 7.2. Candy pink text on page 7.0, paper 6.1, sunken 6.6, leaf 4.8. Wine text on raspberry 6.9, on highlighter 14.8. White on berry 9.5, on rind 13.9.

## Typography

- **Bagel Fat One** for headings, prices, stat values and the hero. One weight, never uppercased, no tracking.
- **Figtree** 400-800 for body and labels; buttons and card titles use 800.
- **JetBrains Mono** for the code chip and `kbd`.
- Hero size `clamp(2.5rem, 5.5vw, 7rem)` times 1.2; section titles 3xl, raspberry.

## Layout

Wide, airy: 80 rem container, 5 vw gutters, 4.5-8.5 rem between sections. Bands are separated by scallops instead of rules. Hero copy sits left on a cream-to-blush wash, a tilted sticker card on the right over the scale field [src: site-lichii-org-20261107].

**Layered stickers.** The source's hero is a die-cut fruit stuck over the scale wall, with the page's flat shapes lying on top of it [src: site-lichii-org-20261107 thumb-mobile.webp]. The style stacks the same way, back to front: the cream wash and wall, a die-cut fruit with a leaf pair and a highlighter star (original drawing, white or plum edge and a hard drop made with filters), then the season card on top. On phones the fruit peeks out below the card, in extra hero padding, so it never covers copy. Feature photos sit on a second sheet tilted the opposite way (scales on odd rows, highlighter on even rows), and the wine "take things apart" card sits on a tilted sheet of scales. The companion-phone feature gets no sheet.

## Elevation & Depth

Two systems: **hard** (`0 6px 0 1px` solid) for anything you can press, **soft** (`0 8px 16px` wine at 20 %) for things that float (menus, tooltips, the dialog). Hover lifts 2-6 px and grows the hard shadow by the same amount; active drops the element 5 px and cuts the shadow to 1 px.

## Shapes

Pills (999 px) for controls, 24 px for cards and panels, 11 px for chips, code and notes. White 3-4 px rims separate fills from the background like a sticker die-cut. Section edges are half circles of `--scallop` (52-88 px).

## Motion & Micro-interaction

Measured: 150-200 ms `cubic-bezier(0.16, 1, 0.3, 1)` on hover and focus. Everything below is extrapolated from that press-down feel:

- Press: 60 ms drop into the shadow, 280 ms spring back with overshoot.
- Icon buttons: settings turns 120°, star spins 72° and grows, bell jiggles, "more" dots hop, heart swells and shrinks to 0.7 when pressed, a pressed toggle pops.
- Dropdown: scales from 0.8 × 0.55 with overshoot; rows drop in 40 ms apart and slide 4 px right on hover.
- Switch knob overshoots and stretches while pressed; checks and radios squish when set; the selected tab or segment squashes in.
- Accordion: the plus coin turns 135° and the answer drops in.
- Toast: pops up in its pill. Hold-to-confirm jiggles while the bar fills.
- Page: hero title and buttons drop in with squash; roadmap steps land on scroll; the hero card slaps in; the brand mark wobbles.
- Stickers: the fruit slaps onto the wall after the card, then drifts up and turns as you scroll away from the hero (scroll-driven, CSS only). Feature photos rise and fade in as they enter and their sheets scale in. On hover (fine pointers, desktop) the photo straightens and its sheet swings further out. Extrapolated; the source has no scroll or hover motion for stickers.
- All of it sits behind `prefers-reduced-motion: no-preference`.

## Voice & Content Strategy

The source is cheerful and plain: ripening puns ("Fully ripe", "Still ripening"), short statuses, second person. Status groups are named with fruit stages. Keep it light, but keep instructions literal.

## Components

- **Buttons**: raspberry pills with a white rim and wine drop; secondary white with a peach drop; danger wine; ghost raspberry text on a tint.
- **Tabs and segmented**: blush pills; selected is raspberry with a white edge.
- **Forms**: white pills and rounded boxes in a 1 px peach ring with an inset blush line; focus is a 3 px raspberry ring. Checks, radios and switches carry the same hard drop.
- **Cards**: white, 4 px white rim, hard peach drop; the game cover cards hop up on hover.
- **Alerts**: soft chips; warning is the yellow highlighter note, danger is solid raspberry.
- **Stepper / roadmap**: yellow line with leaf-shaped flags on a raspberry band.
- **Code**: wine chip with cream mono text.
- **Accordion**: thick blush rules, raspberry plus coin.

## Do's and Don'ts

Do:
- keep every pressable thing on a hard shadow and make it sink on press
- use yellow only for highlights, lines and notes
- end coloured bands with scallops, not straight rules

Don't:
- add blurred drop shadows to buttons
- set body copy in the display face or in raspberry on blush
- use the yellow for text on cream (1.2:1)
- copy the source's fruit illustration; the cover's raspberry lollipop is original
