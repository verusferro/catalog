---
name: style-extract
description: Turn the owner's references (images, websites, x.com posts, videos, notes) into a style in the catalog, or update/fork/refine an existing one. Use when the owner sends links or images "for the catalog", says "new style", "add to <style>", "refine <style>", "fork <style>", "process the inbox", or pastes a refine prompt from the catalog site.
---

# style-extract

You turn references into a **style**: a re-skin of the catalog's showcase template (a 3-page fictional sci-fi co-op game, "Halcyon Drift"), plus the evidence and reasoning behind it. Read `AGENTS.md` (repo layout) and `template/CONTRACT.md` (what a skin can change, the coverage categories) before starting.

## What the owner wants

- **Taste, not colours.** Someone flipping to your style in the switcher should feel the source immediately, at full size, across type, buttons, forms, charts, widgets, motion and micro-interactions. Every value traces back to a reference.
- **Behaviour counts as much as looks.** Scrollbars, reading aids, sticky rails, hover/press feedback and scroll effects are part of a style.
- **Motion is loved.** If something moves on the source (a rotating planet, drifting particles, a looping logo, a blinking cursor), it moves in the style. A still picture of a moving thing is a bug. Micro-interactions (icon hover animations, button press, toggles, dropdown/menu/accordion open and close, toasts) get the same care.
- **Mobile can differ.** When the source does something explicitly different on phones, reproduce that too. A separate phone UI is encouraged; just never remove template elements (sign-in, cards, links): move them, change their form or put them behind a menu (CONTRACT §6).
- **Similar means ask.** If a new reference is close to an existing style, tell the owner and offer update / fork / new. Never silently create a near-duplicate.
- **References sent together form one style.** Combine them; don't compare them.
- **No unnecessary words.** Anything a visitor reads follows `docs/llm-ui-smells.md`: labels and data, no ledes, no helper sentences.
- **Agents are the main readers.** Keep `style.yaml`, `DESIGN.md` sections and `@category` blocks precise, so an agent can take one category from your style ("only its widgets") without the rest.

## 0. Modes

| Owner says | Do |
|---|---|
| new references, no target | **Intake**: ingest → similarity check → new style (or ask) |
| "add to <slug>" | ingest → re-synthesize `<slug>` → bump version |
| "fork <slug>" / chose fork after a similarity hit | copy `<slug>` to a new slug, `forked_from: <slug>`, then apply the differences |
| "refine <slug>: <feedback>" (also from the site's feedback box) | apply feedback → bump version |
| "process the inbox" | read `inbox/*/item.json` with `"status": "new"`. Kinds: `mix` → style-mix skill; `feedback` → refine; `submission` → intake (items with `parent` add to that submission; `style_name` "Unnamed" or empty means you name the style yourself, §4 naming); `comment` → read, and act if it asks for a change. Uploaded files sit next to `item.json`: ingest them by path, and ingest the `links` too. When handled, set `"status": "done"` and `"handled_by": "<slug or note>"`. Never delete or move items: the public board reads them. |

## 1. Ingest

```bash
node scripts/ingest.mjs <url|path> --note "<the owner's words, verbatim>" [--by <name>] [--all-replies] [--click "Proceed anyway"] [--wait 9000]
```
- **x.com posts**: text, images, videos, and the author's own replies (`--all-replies` for everyone's). Links in posts land in `source.json.links`; ingest the ones the owner cares about as their own sources.
- **Websites**: desktop and mobile screenshots, a per-screen scroll capture, a scroll video, and a **designlang** extraction in `extraction/` (measured colours, fonts, spacing, radii, shadows, motion via `getAnimations()`, hover/focus states, voice). **Crawl, don't sample**: open every nav link and subpage with scripts on; sites often give each page its own look (tsubi.club: grey blog, violet shop, orange files). Capture each distinct page live (desktop + mobile, hovers, clicks), not just the home page. **Scroll to the end**: check `desktop-full.png` is as tall as the page; if a page scrolls an inner container, ingest stitches screens, and if it still comes out one screen tall, capture it yourself.
- **Old or changed sites**: find the right era with the Wayback CDX API (`https://web.archive.org/cdx/search/cdx?url=<host>&fl=timestamp,length&collapse=digest&filter=statuscode:200`; a big jump in `length` marks a redesign). Screenshot a few candidates, confirm with the owner if unsure, then ingest `https://web.archive.org/web/<timestamp>/<url>`.
- **Chat attachments**: `~/.paseo/uploads/upload_<uuid>/<file>` (sort by mtime). Ingest dedupes by hash; if the same image also came with a post, prefer the post, since it carries the credit.
- **Videos** get a frame at every scene change (`frames-*/`) and contact sheets covering the whole video (`contact-*-NN.jpg`). Edited videos cut fast and each cut can be a different screen: look at **every** sheet and frame, and list every distinct scene with its timestamp before you design anything. Pull full-resolution frames where detail matters: `ffmpeg -ss <t> -i <video> -frames:v 1 /tmp/f.png`.
- **3D / WebGL sites** (three.js, canvas heroes): the container has no GPU (SwiftShader on CPU, 2 GiB RAM + 2 GiB swap), so rendering is slow and a capture can crash. Run one Chromium at a time. Re-capture with Playwright yourself (launch args below, viewport 1280×720 at deviceScaleFactor 1, wait 5-10 s, click through "hardware acceleration" walls), then screenshot a few scroll and mouse positions and record a video. Add the files to the source's `source.json` `files`. Check `window.__THREE__` for the version. **WebGPU** sites (e.g. stencil.so/tern) render on the CPU, but only in *headed* Chromium under Xvfb (headless gives a white or broken canvas): start `Xvfb -displayfd 1 -nolisten tcp -screen 0 1280x720x24`, set `DISPLAY=:<printed number>`, and launch `chromium.launch({ channel: 'chromium', headless: false, args: ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader', '--enable-features=Vulkan,SkiaGraphite', '--use-angle=swiftshader', '--use-vulkan=swiftshader', '--disable-vulkan-surface', '--disable-features=CDPScreenshotNewSurface'] })` (details: `CPU-WEBGPU-HANDOFF.md`). Screenshots first, a few seconds apart, to see the motion; video only if needed. Chromium's sandbox is off in this container, so only open the owner's references this way; for anything untrusted use the owner's Chrome through the browser relay. What transfers: the 2D UI layer, the scene's **art direction** (lighting, fog, palette, materials, particles, camera moves, how the UI sits over it), interaction and sound cues. What doesn't: its models and textures.
- Never run or download anything a source offers (installers, emulators, etc.). Screenshots only.

## 2. Look

Keep three kinds of evidence apart:
- **Measured**: `extraction/site-DESIGN.md`, `site-design-tokens.json`, `site-motion-tokens.json`, `site-voice.json`, `site-visual-dna.json`; image palettes in `source.json` (`files[].palette`).
- **Seen**: open **all** screenshots, frames and contact sheets with `read` and look properly; sampling a few is how whole looks get missed. Zoom into crops (`sharp(...).extract(...)`) for type details, borders, textures and icons.
- **Behaviour**: open the live page with Playwright and probe the scrollbar, `::selection`, cursor, fixed/sticky elements, hover/press/focus on every kind of control, scroll-driven effects, page transitions, loading/empty states and keyboard shortcuts. Dump matching CSS rules from `document.styleSheets` (regex `scrollbar|selection|animation-timeline|view-transition|:has|@starting-style|cursor|@keyframes`) and record short videos (`recordVideo`) while hovering, clicking and scrolling.

Write down, before any CSS:
1. **Why it feels this way**: 3-6 concrete causes ("dither fills instead of tints", "condensed caps at 300 weight, 200px+", "every rule is dotted"). This is the taste; everything else follows.
2. **Palette** with roles and evidence. Measured hex beats eyeballed hex.
3. **Type**: families (if proprietary, the closest open font, marked as a stand-in), weights, case, tracking, sizes, how mono and labels are used.
4. **Shape and surfaces**: radii, borders, shadows (or their absence), textures, image treatment.
5. **Layout and density**: grid, gutters, rhythm, alignment habits.
6. **Motion**: durations, easings, what moves and why. List every **signature animation**; each must be in the style.
7. **Micro-interactions**: how each control answers the user (icon hover/press, button press, toggles, menu/accordion open and close, toasts, focus rings).
8. **Mobile**: compare `mobile.png` with desktop. If the source does something explicitly different on phones, describe it. The owner sometimes discovers sites on mobile first: ask which version they meant if the two differ a lot.
9. **Behaviour**: reading aids, scrollbars, selection, cursors, scroll effects. Note for each whether CSS can do it or it needs `style.js` (CONTRACT §4).
10. **Voice**: how the copy talks (DESIGN.md only; the template's copy never changes).
11. What it is good for, and what would break it.
12. **Coverage** for each CONTRACT §5 category: `sourced` (seen in the references), `derived` (extrapolated in their spirit) or `default`. Be honest.

## 3. Similarity check (intake only)

Read every `styles/*/style.yaml` and each DESIGN.md overview. If a style is close (same core palette logic and type voice, or the owner would plausibly call them the same thing), **stop and ask** with the `ask` tool. Show the closest style(s), what matches and what differs, and offer: **update** `<slug>` (the new source just adds evidence), **fork** (same family, different twist), or **new** anyway.

## 4. Write the style

Folder `styles/<slug>/`. Write `style.yaml` **last**: the build skips folders without one, so a half-made style never breaks a publish.

- `style.css` in `/* @category … */` blocks (CONTRACT §6): tokens first (`:root { … }`), then one block per category you touch. Fonts via Google Fonts `@import`, or self-hosted under `assets/` with `@font-face`. Textures as CSS gradients or small files in `assets/`. Icon sets under `assets/icons/` via `--icon-<name>`. Animate icons through `.icon-btn[data-icon=…]` and menus through `.menu` (CONTRACT §2).
- `style.js` (optional): for behaviour and motion CSS can't express (CONTRACT §4): canvases, scenes, measured effects. Draw nothing moving under `isStatic` or reduced motion (one still frame is fine). Pause when hidden or offscreen, and cap the pixel ratio at 1.5. Bundle libraries (e.g. three.js from `npm pack three`) under `assets/`; no CDN at runtime. Canvases you create get `position:absolute` inline, so they can't change layout before the CSS lands.
- **3D scenes**: recreate the source scene's mood procedurally (your own low-poly models and canvas textures) in `canvas.scene`, and set `coverage.scene`.
- **Mobile**: when the source differs on phones, implement it in a `/* @category mobile */` block (`@media (max-width: 480px)` / `(pointer: coarse)`) and set `coverage.mobile: sourced`.
- `DESIGN.md`: Google DESIGN.md format. YAML front matter tokens: `name`, `description`, `colors`, `typography`, `rounded`, `spacing`, `motion`, `components`. Then sections in order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. The Overview carries the "why it feels this way" list. Cite sources inline as `[src: <id>]`; mark stand-ins and `[inference]` values.
- `cover.svg`, square 256×256 viewBox: the style's **cover art**, like a game box cover. It packs the essentials into one image: the palette, the display type (the style's name), the signature texture or effect, and a small original motif that says what the style is about (a cat for a cute hand-drawn style, a dithered landscape for a dither style). Draw the motif yourself; never trace the source's art or logos. House rules, so the shelf looks like one collection:
  - **Full bleed.** Art runs to all four edges; no frame or border drawn inside (the catalog rounds the corners itself). Keep everything that matters 16 px from the edges and clear of the corners.
  - **One focal motif**, whole and balanced, never cut by the edge by accident (bleeding off one side on purpose is fine). Keep the name clearly legible and free of collisions, integrated naturally into the composition (e.g. in open space or balanced asymmetrically beside the motif) rather than isolated in a separate top or bottom text box.
  - **Lettering is paths in the style's own display font**: `scripts/text-path.py <font file or URL> "NAME" --size … --x … --y … [--anchor middle] [--var wght=800]` (fonts from the style's `assets/fonts/` or `https://github.com/google/fonts/raw/main/ofl/<family>/<File>.ttf`). Never `<text>`: an SVG shown as an image can't load web fonts, so every device would substitute its own. Pixel styles may build letters from rects.
  - **Animate when the style moves** (most do): one signature motion in CSS `@keyframes` inside the SVG, a seamless 3-8 s loop, wrapped in `@media (prefers-reduced-motion: no-preference)`. The un-animated first frame must be a finished image on its own (reduced motion and thumbnails show it).
  - **Reads at two sizes**: at 44 px (the top bar, where the cover alone names the style) the motif's silhouette and colours identify it; at 112-160 px it reads as a box cover with a legible name. Under ~40 KB; raster art may be embedded as a data-URI `<image>` when vectors can't carry it.
  - **Variants are a family**: a variant cover keeps its parent's layout grammar (name placement, font, framing) and changes the palette and motif.
  - **Build it with a generator**: write `scripts/covers/<slug>.mjs` that writes the SVG (see the existing ones: lettering via text-path, `--letters` for one path per glyph to animate letters, seeded randomness, crisp pixel grids). Tweaks then mean editing and re-running, not hand-patching.
  - **Review before done**: `flock /tmp/catalog-browser.lock node scripts/cover-review.mjs /tmp/<you> styles/<slug>/cover.svg` renders the whole shelf at 44 and 112 px and your cover at 384 px at three moments of its loop; also look at the still image (sharp render). List the defects you see (clipping, collisions, uneven margins, mushy contrast, stray marks, motion that jumps or doesn't loop), fix, repeat. At least two rounds.
  - **Draw it yourself**: covers are taste work; the session that owns the style draws and judges them, never a delegated sub-agent.
- `style.yaml` (last): schema in `scripts/build.mjs`; copy an existing style. `status: published`. `sources:` lists every source id with role `primary|supporting` and what it contributed. `coverage:` per CONTRACT §5. `history:` one line per version.
- **On update/refine**: copy the old `style.css` to `versions/v<N>.css` first, then bump `version` and add a `history` line.

**Variants** (sub-styles): when one source has several looks that share an identity but differ in type, layout or component shapes (CONTRACT §1 "Palette or variant"), make one parent style with variants instead of separate styles: `styles/<parent>/` holds the shared chrome, type, tokens and motion; each `styles/<parent>/variants/<v>/` has `variant.yaml` + a `style.css` that holds only what differs (layered on the parent's), optional `style.js`, `DESIGN.md` and cover. Set `default_variant:` on the parent if plain `<parent>` should open one. Contract §3 has the details. "add variant <parent>/<v>" from the owner = this.

**Colour roles** (every `palette:` list, base and alternates): quote each role, and label one colour `page` (or background), one `text` (or ink), and the colour that best represents the look `accent` (or primary). The catalog draws each palette as a tiny page from exactly these (page, accent bar, text line), so pick the signature colour on purpose: the one a person would name the style by, not just the brightest. The build rejects lists without the three roles.

**Palettes**: alternate colour sets of one style: a dark counterpart (id `dark`, when the owner asks or the source has a dark mode), or looks of one source that differ only in colour and hero scene. A palette may change colour, textures, shadows, filters and which scene `style.js` draws, nothing else; CONTRACT §1 has the exact allow-list and `build.mjs --check` rejects the rest. Setup: `palettes:` in style.yaml, `:root[data-palette="<id>"]` blocks in `@category palette`, scoped colour rules in their category blocks, `style.js` picks the scene from `document.documentElement.dataset.palette`. Same character as the base, readable; a "Palettes" section in DESIGN.md with each palette's colours and contrast ratios. First move hard-coded colours in style.css into tokens so palette blocks can reach them. Verify all three pages at 1440 and 390 with `?palette=<id>`.

**Palette or variant?** If a look needs any change to type, sizes, spacing, radius, border widths, layout, markers or transitions to read as itself, it is a variant (below); otherwise a palette. When unsure, start as a palette: if `--check` rejects what the look needs, it's a variant.

**Naming** (you name it; don't ask): simple, clean, unique and self-explanatory, so a stranger gets a sense of the look from the name alone (`Blue Dither`, `Pixel Terminal`, `Raspberry Candy`). Short is better, but there's no word limit, and wordplay is fine if it still reads clearly. No brand or source names. Slug = name in kebab-case. `summary` is one short plain sentence.

Rules:
- **Re-skin only**: no new markup or content. Missing a component the style needs? Say so in your report, so a site-builder session can add it to the template.
- **Capture the logic, not the content**: no logos, illustrations or brand names in the skin. Image treatment (duotone, dither, grain, pixelate) goes on the template's own photos via the `--media-*` tokens, filters, or `style.js`.
- **Accessibility holds**: body text ≥ 4.5:1 contrast, a visible focus ring, motion reduced under `prefers-reduced-motion` (base.css handles most of it; don't undo it).

## 5. Verify (do not skip)

Other sessions may be mid-way through their own styles, so build only yours:
```bash
mkdir -p /tmp/<slug>-only && cp -r styles/<slug> /tmp/<slug>-only/
node scripts/build.mjs --out /tmp/<slug>-check --styles /tmp/<slug>-only   # never run without --out here: that publishes
```
Serve it (`python3 -m http.server -d /tmp/<slug>-check <port>`). Playwright needs `export PLAYWRIGHT_BROWSERS_PATH=$HOME/.local/share/ms-playwright`; for WebGL, launch with `['--use-gl=angle','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']`. RAM is small and shared with other sessions: one browser at a time, close it when done, retry a crashed shot per section, and never `pkill` browsers (other sessions use them).

1. Screenshot every section (`document.querySelector('[data-section=…]').scrollIntoView()`) of all three pages (`/template/`, `app.html`, `specimen.html` with `?style=<slug>`) at 1440×900, and at 390×844 for every page.
2. Put a source screenshot next to your render and compare honestly: name three things that are off, fix them, repeat. Do at least two rounds.
3. Record `recordVideo` of your render (hover icons, open menus, press buttons, scroll) and of the source. Every signature animation and micro-interaction must visibly move in yours. Look at the frames.

Before publishing, write an **Evidence** section at the end of `DESIGN.md`: every page visited (and which were captured live vs scripts-off), every video scene with its timestamp, and what you could not see. Gaps are fine when they are written down; silent gaps are not.

## 6. Publish and report

```bash
node scripts/build.mjs --check && node scripts/build.mjs
```
Commit (`feat(style): add <slug>` / `fix(style): refine <slug> v<N>`). Reply to the owner with: the link `https://catalog.verusferro.com/?style=<slug>`, the "why it feels this way" list, the coverage table, stand-ins and guesses, and anything you couldn't capture.

If you were spawned by a site-builder session, skip publishing and committing: report back, and the integrator does both.
