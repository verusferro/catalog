---
name: Blue Dither
description: One ink blue on off-white paper. Dithered fills stand in for tints, so charts, photos and textures stay a single colour.
colors:
  paper: "#f8f8f5"
  ink: "#1939ce"
  signal: "#0000f2"
  navy: "#1a2766"
  deep-navy: "#000091"
  white: "#ffffff"
  fog: "#eeeeea"
  muted: "#4b5aa0"
typography:
  display:
    fontFamily: Inter Tight
    fontWeight: 800
    letterSpacing: -0.05em
    lineHeight: 0.95
  poster:
    fontFamily: Sofia Sans Extra Condensed
    fontWeight: 200
    textTransform: uppercase
    letterSpacing: -0.01em
    lineHeight: 0.86
  body:
    fontFamily: Inter Tight
    fontWeight: 400
    fontSize: 16px
    lineHeight: 1.5
  mono:
    fontFamily: Geist Mono
    fontWeight: 400
    fontSize: 13px
  label:
    fontFamily: Geist Mono
    textTransform: uppercase
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 3px
  md: 3px
  lg: 4px
spacing:
  unit: 4px
  gutter: 56px
  section: 96px
motion:
  micro: 150ms cubic-bezier(0, 0, 0.2, 1)
  standard: 300ms cubic-bezier(0.4, 0, 0.2, 1)
  large: 600ms cubic-bezier(0.4, 0, 0.2, 1)
components:
  button-primary: { bg: "#0000f2", fg: "#f8f8f5", radius: 3px, padding: 13px 12px, font: Sofia Sans Extra Condensed 500 uppercase }
  button-secondary: { bg: "#eeeeea", fg: "#0000f2", radius: 3px }
  rule: { border: 1.5px dotted "#1939ce" }
  bar-primary: { fill: "#1939ce" }
  bar-secondary: { fill: dither pattern of "#1939ce" on paper }
---

# Overview

A results card printed with one blue ink. Everything is the same blue on off-white paper; lighter values come from dot patterns, never from lighter tints. Big numbers in a heavy tight grotesk carry the message, light mono text carries the context, and a dithered landscape sits at the bottom like a print edge.

Why it feels this way:

1. **One ink, no tints.** Paper `#f8f8f5` and ink `#1939ce` cover about 98% of the card [src: x-2131010681457803342]. Where another style would use a 30% tint, this one uses a dither: secondary bars are checkerboard dots, the chart area fills with a dot screen that gets denser toward the baseline.
2. **Every rule is dotted.** Section dividers, chart gridlines and the frame between panels are 1–2 px dotted blue lines. Solid lines only for chart axes and the leading bar [src: x-2131010681457803342].
3. **Two type voices with nothing in between.** Heavy, tightly tracked grotesk for titles and numbers (`3,824 c/s` set as large as the title), light monospace for everything else: axis labels, meta lines, legends, footers [src: x-2131010681457803342].
4. **Numbers are the headline.** Stat values are set at headline size with units attached (`484.9 c/s`); the explanation under them is small mono with `·` separators [src: x-2131010681457803342].
5. **Poster moments in pure RGB blue.** At hero scale the blue goes electric (`#0000f2`) and the type switches to ultra-condensed thin capitals that fill the width; whole sections flip to a blue field with paper-white type, and photos become blue halftone [src: site-nousresearch-com-20261006].
6. **Dither as texture.** The bottom band is a pixel landscape built from dots that thin out toward the sky [src: x-2131010681457803342]; photos get the same screen [src: site-nousresearch-com-20261006].

## Editorial rhythm (home page)

The home page now alternates paper and blue the way the Nous page does [src: site-nousresearch-com-20261006 desktop-full]. The hero and the game section form one signal-blue block (paper type, paper dots, dotted paper rules, dithered photos sitting directly on the blue). The other sections stay on paper and open with a poster title in the ultra-condensed thin face, up to 10 rem tall, like HERMES AGENT and ANNOUNCEMENTS on the reference. Player stats become a two-column grid with numbers up to 7 rem, the Calcite card's "huge number" idea at page scale [src: x-2131010681457803342]. The companion phone mockup keeps its own paper screen inside the blue block. Below 481 px the stats return to the compact two-column row and the poster titles drop to 4 rem.

# Colors

| Role | Hex | Evidence |
|---|---|---|
| Page (paper) | `#f8f8f5` | 88% of the Calcite card, measured [src: x-2131010681457803342]; Nous uses `#f5f5f5` [src: site-nousresearch-com-20261006] |
| Ink (headings, bars, rules, accent) | `#1939ce` | 10–13% of the card, measured; sampled `#1838d0` on titles and bars |
| Signal blue (full-bleed blocks, primary button) | `#0000f2` | designlang primary, 76% of painted area on the Nous home page |
| Body text / meta | `#1a2766` | darkest pixel of the card's mono meta lines |
| Deep navy (pressed, headlines inside paper sections) | `#000091` | designlang secondary on Nous |
| Raised field | `#ffffff` | Nous search bar |
| Sunken / secondary button | `#eeeeea` | Nous secondary button (`rgba(0,0,0,.02)` over `#f2f2f2`), shifted toward the warm paper [inferred] |
| Muted text | `#4b5aa0` | [inferred] a lighter navy that still clears 4.5:1 on paper |

Status colours are not in either reference. Success, warning and danger stay blue-family where possible: danger uses `#c0262d`, the only non-blue, because an error must read as an error [inferred].

# Dark

Night paper: the same blue on deep indigo. Ink lifts to periwinkle, signal-blue blocks stay electric and everything dithered keeps its pixels. Dark is a ready palette (`:root[data-palette="dark"]`, preview with `?palette=dark`).

| Role | Light | Dark |
|---|---|---|
| Page | `#f8f8f5` | `#0a0e2b` |
| Raised field | `#ffffff` | `#121842` |
| Sunken, secondary button | `#eeeeea` | `#1b2263` |
| Ink (headings, rules, bars, primary button) | `#1939ce` | `#8ea0ff`, text on it `#0a0e2b` |
| Text | `#1a2766` | `#dfe3ff` |
| Muted | `#4b5aa0` | `#9ba8e6` |
| Deep navy (hover, links) | `#000091` | `#bcc6ff` |
| Signal blue (hero, footer, featured edition, photo backing) | `#0000f2` | unchanged, text `#f8f8f5` |
| Danger | `#c4122f` | `#ff6b81` |
| Dither lit pixel | `#f8f8f5` | `#c7ceff` |

- Dotted rules, checker tracks and pattern fills follow the ink, so they turn periwinkle on indigo. The photo dither reads `--dither-ink` and `--dither-paper` live, so a theme swap recolours photos without a reload.
- Focus ring is `#c7ceff` (paper on signal blocks).
- Contrast (dark): text on page 14.9, raised 13.4, sunken 11.4. Muted on page 8.2, raised 7.4, sunken 6.3. Ink on page 7.8, raised 7.0, sunken 5.9. Deep navy on page 11.4. Page colour on ink 7.8. Paper on signal blue 8.7. Danger on page 6.9.

# Typography

- **Display** (section titles, stat values, card titles): Inter Tight 800, tracking −0.05em, line-height 0.95. Stand-in for the card's heavy grotesk, which is not identified [src: x-2131010681457803342].
- **Poster** (hero headline, big section headlines on blue): Sofia Sans Extra Condensed 200, all caps, line-height ~0.86, set as wide as the container (Nous runs it at 300 px+). Stand-in for Rules Gothic Compressed [src: site-nousresearch-com-20261006].
- **Body**: Inter Tight 400, 16 px / 1.5. Nous body is Aeonik Fono; Inter Tight keeps the same narrow, even colour [stand-in].
- **Mono** (labels, meta, legends, table heads, code): Geist Mono 400, slashed zero, 12–14 px, `·` between items. Matches the card's labels closely [stand-in].
- **Labels**: mono uppercase, +0.04em, 11–12 px (`1 THREAD`, `32 THREADS`). Buttons use the condensed face in caps at 15 px, +0.02em, like Nous.

# Layout

- Card logic: a header row (title left, big number right with a mono meta line above), then panels separated by dotted rules, then a row of four stats split by dotted verticals, then the band [src: x-2131010681457803342].
- Generous outer margin (56 px on a 1600 card, ~3.5%); panel titles sit on a dotted underline with the panel's meta right-aligned on the same baseline.
- Nous: content column ~1234 px, 60 px section padding, full-bleed blue blocks inset by the frame [src: site-nousresearch-com-20261006].
- A thin signal-blue frame runs around the viewport on desktop (Nous `hw-frame`, hidden below md).

# Elevation & Depth

Flat. No shadows except a 1 px navy hairline under raised fields (Nous `xs`: `0 1px 0 rgb(0 0 145 / .12)`). Depth comes from blue blocks against paper, not from light.

# Shapes

Square by default. Buttons and inputs take 3 px corners (Nous, measured). Chart markers are squares: filled for the lead series, hollow for the rest [src: x-2131010681457803342]. Rules: 1.5 px dotted. Axes: 2 px solid.

# Motion & Micro-interaction

Short and plain: 150 ms `cubic-bezier(0, 0, 0.2, 1)` on background, colour and scale for buttons; 300 ms ease-out for page swaps [src: site-nousresearch-com-20261006, motion tokens]. Hover on the primary button swaps blue for deep navy; secondary buttons fill blue; danger darkens. Press scales to 0.98.

Signature moves [src: site-nousresearch-com-20261006]:
- The viewport frame breathes: opacity 0.8 to 1 on an 8 s loop (hw-frame-bloom).
- Hero copy slides up 16 px and fades in on load, staggered 100 ms (mo-slide-up).
- Section heads fade in on scroll; the hero key art drifts at a slower rate than the page (scroll reveal and parallax recipes). Both use scroll-driven animations and are skipped where unsupported.

Photos on the home page resolve into view in four hard opacity steps as they scroll in (scroll-driven, skipped where unsupported and under reduced motion) [inferred, in the spirit of the dither].

Dither logic for state changes [inferred]: switches, checkboxes, radios, accordion chevrons, toasts and menus move in four hard steps (`steps(4)`) instead of a tween, like pixels snapping. Card covers gain a dotted outline on hover. Dialog backdrops are a 50% blue checker, not a veil. Reduced motion removes all of it.

# Voice & Content Strategy

Measured and factual. Headlines state the result (`Worldgen benchmark`), the number does the bragging, and the context is a mono line of facts with `·` separators: hardware, settings, method [src: x-2131010681457803342]. Nous adds short manifesto lines in Title Case and two- or three-word button labels in caps (`READ MISSION`) [src: site-nousresearch-com-20261006].

# Components

- **Buttons**: primary = signal blue, paper text, condensed caps, 3 px corners. Secondary = fog fill, blue text. Ghost = blue text with a dotted underline on hover.
- **Fields**: white fill, dotted ink border, mono placeholder; focus turns the border solid.
- **Cards**: no box. A dotted top rule, a halftone image, a mono label, a heavy title.
- **Stats**: mono uppercase label, heavy number at headline size, mono comparison line.
- **Charts**: lead series solid ink with filled square markers, other series dashed with hollow markers; areas and secondary bars use the dither pattern; dotted gridlines with mono labels.
- **Tables**: mono, dotted row rules, the leading row in ink.
- **Band**: a dithered landscape, dense at the bottom, sparse dots toward the top, with mono captions in paper boxes sitting on it.

# Do's and Don'ts

Do:
- Keep to one blue. Make lighter values with dot density.
- Set the key number as big as the title.
- Put context in a single mono line with `·` separators.
- Use dotted rules to separate panels.

Don't:
- Use tints, gradients or transparency to lighten blue (except the photo screen).
- Add rounded cards, drop shadows or a second hue.
- Mix in a medium weight: it is heavy grotesk or light mono, nothing between.
- Use the condensed poster face for small text; it only works huge or as button caps.
