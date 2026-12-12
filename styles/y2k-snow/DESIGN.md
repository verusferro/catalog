---
name: Snow Y2K
description: A bright snowy room of CRTs and blue cables behind glossy skewed pill buttons and chrome italic lettering.
colors:
  snow: "#eef2fb"
  frost: "#e4e8f4"
  gloss-white: "#ffffff"
  periwinkle: "#7d9de7"
  sky: "#a0bcea"
  cobalt: "#3f66d6"
  midnight: "#1c2a63"
  shop-yellow: "#ffc63d"
  crt-graphite: "#2d3341"
typography:
  display: { fontFamily: "TeX Gyre Adventor", fontWeight: 700, fontStyle: italic, textTransform: uppercase, letterSpacing: 0.005em, lineHeight: 1.02 }
  body: { fontFamily: "TeX Gyre Adventor", fontWeight: 400, lineHeight: 1.55 }
  label: { fontFamily: "TeX Gyre Adventor", fontWeight: 700, fontStyle: italic, textTransform: uppercase, letterSpacing: 0.04em }
rounded: { sm: 10px, md: 16px, lg: 24px, pill: 999px }
spacing: { unit: 4px, gutter: "clamp(1rem, 4vw, 2.5rem)" }
motion:
  micro: 140ms
  standard: 300ms
  large: 600ms
  spring: "cubic-bezier(0.34, 1.9, 0.5, 1)"
components:
  button-primary: { background: "blue gloss gradient", rim: "white 2.5px + periwinkle 2px", skew: -10deg, label: "white italic caps, midnight outline" }
  button-shop: { background: "yellow gloss gradient", use: "the last or second action" }
  card: { background: "white 92%", border: "3px white + 2px sky ring", radius: 24px }
---

## Overview

Snow Y2K is a pale, wintry take on the early-2000s web: a white room with grey CRTs and blue cables, and a menu of glossy pills that look like they came off a sticker sheet. It comes from a designer's portfolio built as a three.js scene [src: site-lula-gg-20261210].

Why it feels this way:
- **Everything is wet-look gloss.** Each pill is a blue gradient with a hard split at the middle, a white highlight bar on the upper half and a white rim, like a plastic button [src: site-lula-gg-20261210].
- **Skew and italic everywhere.** Buttons, tabs, menu rows and nav links lean at -10deg and set their labels in bold italic caps; the whole page tilts forward.
- **Lettering has a white rim and a blue line round it.** Titles and button labels are outlined twice, like a logo sticker, never flat [src: site-lula-gg-20261210].
- **The background is a room, not a colour.** Fog-lit white, soft light, snow drifting past grey CRTs and cables that sway. The pages behind the hero carry a faint blue grid, the same grid the phone layout is built on.
- **Blue and white, with one yellow.** Yellow marks the one thing you should spend money on or the pressed state; it appears nowhere else [src: site-lula-gg-20261210].
- **Things spring.** Press squashes a control, release overshoots; sparkles twinkle and scatter. Nothing eases linearly.

## Colors

Measured from the desktop screenshot: snow `#e4e8f4` (60% of pixels), CRT graphite `#2d3341`, white `#f6faff`, periwinkle `#7d9de7`, sky `#a0bcea`, yellow `#ffc63d` [src: site-lula-gg-20261210].
- Snow `#eef2fb` is the page, lightened slightly so white cards stay visible. Inferred.
- Cobalt `#3f66d6` is a darker periwinkle for text-sized accents and filled controls. The source's `#7d9de7` is too light for white labels; this is a contrast fix.
- Midnight `#1c2a63` is the text and outline colour. Inferred; the source has no body copy.
- Danger is a coral pink `#d43a58`, success a teal green `#1c8f5c`. Neither is in the source.

## Typography

The source uses a custom chrome italic wordmark and a rounded lowercase face for sub-labels. Neither is open. TeX Gyre Adventor (a geometric sans in the ITC Avant Garde mould) stands in, in Bold Italic for display and Regular for body; it is self-hosted under `assets/fonts/` (GUST font licence). Stand-in, not a match.
- Display: bold italic, uppercase, tight, 1.02 line height.
- Labels: bold italic caps with 0.04em tracking.
- Text outline: `-webkit-text-stroke` with `paint-order: stroke fill`, a white rim, and a ring of blue text-shadows for the outer line.

## Layout

Generous, centred on a 74rem column, with the faint blue grid (3rem cells) fixed behind. The desktop menu in the source is a left-aligned stack of pills; here the hero copy and actions sit left, the scene right. The app shell keeps the template's sidebar; nav rows become pills.

On phones the source changes layout entirely: the menu becomes stacked CRT monitors over a perspective grid [src: site-lula-gg-20261210]. See Components.

## Elevation & Depth

Depth is rims, not shadows: white 3px plus a 2px periwinkle ring on cards, and a soft blue drop shadow `0 8px 18px -4px rgb(63 102 214 / .28)`. Inputs are inset. Hover lifts 3px and adds a longer shadow.

## Shapes

Pills (999px) for anything pressable, 24px for cards, 16px for wells and stats. Buttons, tabs, segmented controls and menu rows are skewed -10deg; cards are never skewed. Text-field wells are pills too.

## Motion & Micro-interaction

- **Scene** (index only, `style.js`): a pale fog-lit room in three.js (bundled r176, no CDN). Box CRTs with canvas-texture screens (blue grid, scan band travelling down), a server rack with blinking LEDs, a flat panel, snow lumps, 16 cables that sway from their tops, 420 snow flakes drifting down, a camera that follows the mouse with slow idle sway. Pixel ratio capped at 1.5, paused offscreen and when the tab is hidden, one still frame when static or reduced motion. Models are original and low poly, not the source's.
- **Channels** (index, desktop): each pile CRT is tuned to a section the visitor can reach from the nav or the hero. Idle glass shows that section's own title in the chrome lettering; pointing at or focusing a link to it dims the other screens, switches that CRT on (the picture opens from a bright line in 280ms) to the section's first image and leans the camera in. Following the link flies the camera into the glass over 650ms, then hands the click back to the page's own scrolling. Modified clicks, reduced motion and phones scroll at once. The flat panel plays the key art; the season notice docks as a strip under the pile so it never covers the screens. Without WebGL the key art fades in on the right instead [src: site-lula-gg-20261210 desktop-02-home, desktop-10-transition-motion-*]. The CRTs themselves are targets too: pointing at one shows a pointer and switches it on, clicking it runs the same camera trip to its section (with reduced motion it goes straight there). On phones a tap on a tower set switches it on and scrolls to its section. The nav links stay the keyboard path.
- **Entry**: hero pills slide in from the left with a spring, staggered; the title drops in; sections pop up as they scroll into view (siblings 70ms apart).
- **Idle**: sparkles around titles twinkle (scale and rotate, 2.6-3s), the orbit ring behind the hero title drifts, the divider pill sheens.
- **Buttons**: hover lifts 3px and grows 4%; press squashes to 1.06 x 0.88 in 70ms and springs back; a pressed toggle or primary click scatters eight four-point sparkles (`style.js`).
- **Icons**: bell rings, cog turns, plus/close rotate 90deg, arrows nudge, heart/star/check pulse, download/upload hop, edit/share/user wiggle; a pressed star spins once.
- **Menu**: pill rows spring out of the trigger (scale .6 x .4 to 1, 300ms spring); hovered rows slide 6px and fill blue. Toast, tooltip and dialog use the same spring; skeletons shimmer.
- **CRT switch-on (phone)**: pressing a CRT button blacks its glass, draws a bright 2px line across the middle and opens it to a band that widens to the full glass in 520ms; a dialog opens the same way (clip-path band over a black backdrop that fades to frost). The source does this full screen when a section opens [src: site-lula-gg-20261210 mobile-10-tap-about-transition, contact-mobile-carousel-tap-about-*, desktop-10-transition-motion-3-scanline]. Scoped to the style's own elements; the style-swap transition is the template's.
- All of it sits behind `prefers-reduced-motion: no-preference` and is off in `.is-static`.

## Voice & Content Strategy

Lowercase, friendly, a little cheeky: "get to know me!", "spend yo money!". Sub-labels are short and end in an exclamation or a plain noun. The template's copy is kept as is; the voice only matters for new copy [src: site-lula-gg-20261210].

## Components

- **Button**: blue gloss pill; secondary is white glass with a blue label; on the hero the secondary is the yellow "shop" pill; danger is coral gloss. The source's small white sub-pill with a lowercase subtitle needs a second line of copy, so it is not reproduced.
- **Screens everywhere**: every picture sits behind CRT glass (glare, 3px scanlines, dark tube edge). On the app page the featured game plays on a desktop CRT bezel with grille and power LED, and its picture switches on as the page opens.
- **Phone (≤480px)**: every large button becomes a CRT monitor: grey-white bezel, lavender glass with scanlines, speaker grille and three knobs; the label is the screen content. Pressing flashes the glass with a CRT switch-on. The hero opens up: title and lede float over the blue perspective grid, then a tall tower of three CRTs stands in an open band about 2.2 screen widths high, then the CRT buttons. The tower is fitted to that band from the page's own layout; the CRT nearest the middle of the viewport switches on to its section's picture as you scroll, the rest show their section titles. Without WebGL the band collapses [src: site-lula-gg-20261210 mobile-02-home, mobile-03-carousel-scroll-*].
- **Phone scroll focus**: stacked CRTs (hero, editions) only light up near the screen centre: the glass goes lavender with a soft saturate, the rest sit grey and dark, label included. `animation-timeline: view()` on a registered `--y-lit` property; all lit where unsupported or under reduced motion [src: site-lula-gg-20261210 mobile-02-home, mobile-03-carousel-scroll-*].
- **Phone app page**: the launcher is one frosted white card (32px radius, white rim, sky ring) over a bolder blue blueprint grid; the page-switch's first link is the back link in mono caps with a `«` and letter-spacing. The library becomes a horizontal snap carousel of blue-rim cards (3px `#8fb0ff` rim and a glow); the card nearest the centre glows and is full size, the others shrink to 92% with a dim glow [src: site-lula-gg-20261210 mobile-10-about, mobile-13-branding-card-carousel]. Every card stays reachable by swiping.
- **Card, stat, table, quote**: white glass with a double rim.
- **Library actions**: the card owns the menu button's upper-right placement. Inset the glass button enough to keep the double rim and hover lift inside the card. [inference]
- **Inputs**: white pill wells with a periwinkle border; focus thickens to cobalt with a soft halo and grows 1%.
- **Switch / check / radio / range**: blue gloss fills with white rims; the thumb squashes on press.
- **Player**: a rounded capsule with a round blue play button, after the source's audio control.

## Do's and Don'ts

Do
- Keep exactly one yellow element per view.
- Keep outlines double: white inside, blue outside.
- Let controls overshoot and settle.

Don't
- Don't use dark mode; the look depends on white.
- Don't skew cards, images or body text.
- Don't put the scene behind long reading text; it is a hero effect only.
- Don't use flat fills for pills; the gradient split is the style.
