---
name: style-extract
description: Turn the owner's references (images, websites, x.com posts, videos, notes) into a style in the catalog, or update/fork/refine an existing one. Use when the owner sends links or images "for the catalog", says "new style", "add to <style>", "refine <style>", "fork <style>", or pastes a refine prompt from the catalog site.
---

# style-extract

You turn references into a **style**: a re-skin of the catalog's showcase template, plus the evidence and reasoning behind it. Read `AGENTS.md` (repo layout) and `template/CONTRACT.md` (what a skin can change) before starting.

The bar: someone flipping to your style in the switcher should feel the source's taste immediately, at full size, across buttons, forms, charts, widgets and motion, not just in its colours. And every value should trace back to a reference.

## 0. Modes

| Owner says | Do |
|---|---|
| new references, no target | **Intake**: ingest → similarity check → new style (or ask) |
| "add to <slug>" | ingest → re-synthesize `<slug>` → bump version |
| "fork <slug>" / chose fork after a similarity hit | copy `<slug>` to a new slug, `forked_from: <slug>`, then apply the differences |
| "refine <slug>: <feedback>" (also from the site's feedback box) | apply feedback → bump version |
| "process the inbox" | read `inbox/*/item.json` with `"status": "new"` (kinds: `mix` → style-mix skill, `feedback` → refine, `submission` → intake (items with `parent` add to that submission), `comment` → read; act if it asks for a change). Uploaded files sit next to `item.json`: ingest them by path, ingest `links`. When handled set `"status": "done"` and `"handled_by": "<style slug or note>"`; never delete or move items (the public board reads them). |

## 1. Ingest

```bash
node scripts/ingest.mjs <url|path> --note "<the owner's words about it, verbatim>" [--by <name>] [--all-replies]
```
- x.com/twitter posts: text, images, videos, and the author's own replies (`--all-replies` for everyone's). Links found in posts are listed in `source.json.links`: ingest the ones the owner cares about as their own sources.
- Websites: desktop + mobile screenshots, a per-screen scroll capture, a scroll video, and a **designlang** extraction in `extraction/` (measured colours, fonts, spacing, radii, shadows, motion via `getAnimations()`, hover/focus states, voice). Old or changed sites: find the right era with the Wayback CDX API (`https://web.archive.org/cdx/search/cdx?url=<host>&fl=timestamp,length&collapse=digest&filter=statuscode:200`; a big jump in `length` marks a redesign), screenshot a few candidates, confirm with the owner if unsure, then ingest `https://web.archive.org/web/<timestamp>/<url>`.
- Chat attachments: `~/.paseo/uploads/upload_<uuid>/<file>` (sort by mtime). If an attachment is the same image as a post you also got, keep one (ingest dedupes files by hash; prefer the post, it carries the credit).
- Videos get scene frames + a contact sheet. Pull extra frames at full resolution where detail matters: `ffmpeg -ss <t> -i <video> -frames:v 1 /tmp/f.png`.
- Never run or download anything a source offers (installers, emulators, etc.). Screenshots only.
- **3D / WebGL sites** (three.js, canvas heroes): ingest renders WebGL in software, but some sites show a "hardware acceleration required" wall: open them with Playwright using the same launch args as `ingest.mjs`, click through ("Proceed anyway"), wait for the scene, then screenshot at a few scroll/mouse positions and record a video; check `window.__THREE__` for the three.js version. Software rendering is slow: give it 5-10 s per shot. What transfers from such a site: the 2D UI layer (menus, buttons, logo treatment, type, palette), the scene's **art direction** (lighting, fog, palette, materials, particles, camera moves, how the UI sits over the scene), interaction and sound cues. What doesn't: its models and textures (someone's art). Recreate the scene's mood with a small procedural scene in `style.js` rendering into the template's `canvas.scene` (bundle three.js under `assets/` if needed), and set `coverage.scene`.

## 2. Look

Collect two kinds of evidence and keep them apart:
- **Measured**: `extraction/site-DESIGN.md`, `site-design-tokens.json`, `site-motion-tokens.json`, `site-voice.json`, `site-visual-dna.json`; image palettes in `source.json` (`files[].palette`, OKLab k-means by pixel share).
- **Seen**: open the screenshots, thumbs, frames and contact sheets with `read` and look properly. Zoom into crops (`sharp(...).extract(...)`) for type details, borders, textures, icons.
- **Behaviour**: a style is also how things *work*, not only how they look. Open the live page with Playwright and probe: scrollbar (`scrollbar-color`, `::-webkit-scrollbar` rules), `::selection`, cursor, fixed/sticky elements (TOC rails, progress bars, headers that shrink), what happens on hover/press/focus, scroll-driven effects (`animation-timeline`, reveal-on-scroll), page transitions, loading/empty states, keyboard shortcuts. Dump matching CSS rules from `document.styleSheets` (regex for `scrollbar|selection|animation-timeline|view-transition|:has|@starting-style|cursor`), list fixed/sticky elements, hover them, record a short video. Blogs, docs and app screens hide the best behaviour on inner pages: ingest one of those too.

Write down, before any CSS:
1. **Why it feels this way**: 3-6 concrete causes ("dither fills instead of tints", "condensed caps at 300 weight, 200px+", "every rule is dotted, never solid"). This is the taste; everything else follows.
2. Palette with roles and evidence. Measured hex beats eyeballed hex.
3. Type: families (identify; if proprietary, the closest open font on Google Fonts and say it is a stand-in), weights, case, tracking, sizes, how mono/labels are used.
4. Shape & surfaces: radii, border widths/styles, shadows (or their absence), textures/patterns, image treatment.
5. Layout & density: grid, gutters, rhythm, alignment habits.
6. Motion: durations, easings, what moves and why (from `site-motion-tokens.json`, the scroll video, or video frames). "None" is a valid answer.
7. Mobile: compare `mobile.png` (390 px, touch) with desktop. If the source does something explicitly different on phones (other layout, navigation, scene, interactions), describe it and set `coverage.mobile: sourced`; implement it in a `/* @category mobile */` block with `@media (max-width: 480px)` / `(pointer: coarse)`. The owner sometimes discovers sites on mobile first: ask which version they meant if the two differ a lot.
8. Behaviour: reading aids, scrollbars, selection, cursors, hover/press/focus feedback, scroll effects. Note for each whether CSS can do it or it needs `style.js` (CONTRACT §4).
9. Voice: how the copy talks (only for DESIGN.md; the template's copy stays as is).
10. What it is good for, and what would break it (anti-patterns).
11. **Coverage**: for each category in CONTRACT §5, is it `sourced` (you saw it in the references), `derived` (you will extrapolate it in the spirit of the references), or `default`? Be honest: a palette-only reference has `sourced` palette and `derived` widgets.

## 3. Similarity check (intake only)

Read every `styles/*/style.yaml` (and `site/styles.json` if newer). Compare palette roles, fonts, tags and your "why it feels this way" list with each style's DESIGN.md overview.
If a style is close (same core palette logic and type voice, or the owner would plausibly call them the same thing), **stop and ask the owner** with the `ask` tool: show the closest style(s), what matches, what differs, and offer:
- **Update** `<slug>` with the new references (when the new source just adds evidence),
- **Fork** into a new style (when it is the same family with a different twist),
- **New** style anyway.
Multiple references the owner sends together for one style are combined, not compared.

## 4. Write the style

Folder `styles/<slug>/`.

- `style.yaml`: schema in `scripts/build.mjs` docs / existing styles. `sources:` lists every source id with role `primary|supporting` and a note on what it contributed. `coverage:` per CONTRACT §5. `history:` gets one line per version.
- `DESIGN.md`: Google DESIGN.md format (YAML front matter tokens: `name`, `description`, `colors`, `typography`, `rounded`, `spacing`, `motion`, `components`; then sections in order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts). The Overview carries the "why it feels this way" list. Cite sources inline as `[src: <id>]`. Mark stand-in fonts and inferred values.
- `style.css`: in `/* @category … */` blocks (CONTRACT §6): tokens first (`:root { … }`), then one block per category you touch. Fonts via Google Fonts `@import` at the top, or self-hosted under `assets/` with `@font-face` (`url(assets/…)`). Patterns/textures as CSS gradients or small SVG/PNG in `assets/`. Icon sets under `assets/icons/` via `--icon-<name>`.
- `cover.svg` (or `cover.webp`), square 256×256: the style's **cover art**, like a game box cover. It packs the essentials into one image: the palette, the display type (the style's name set in it is fine), the signature texture or effect, and a small original motif that says what the style is about (a cat for a cute hand-drawn style, a dithered landscape for a dither style, a glowing arc for a dark grain style). Draw the motif yourself in SVG; never trace or copy the source's artwork or logos. It shows at ~36 px in the sidebar and larger on cards, so it must read at both sizes.
- `style.js` (optional): only for behaviour CSS cannot express (CONTRACT §4).
- On update/refine: copy the old `style.css` to `versions/v<N>.css` first, then bump `version` and add a `history` entry.

**Naming** (you name it; don't ask): simple, clean, unique, and self-explanatory: a stranger should get a sense of the look from the name alone (`Blue Dither`, `Pixel Terminal`, `Candy Pop`). Short is better, but there is no word limit, and wordplay is fine if it still reads clearly. Avoid brand or source names. Slug = name in kebab-case. The `summary` is one short plain sentence; nothing else on the site needs explaining text.

Rules:
- Re-skin only: no new markup or content. Missing a component the style needs? Tell the owner in your reply so a site-builder session can add it.
- Capture the source's **logic**, not its content: no copying of logos, illustrations or brand names into the skin. Image treatment (duotone, dither, grain) is done with `--media-*` tokens and filters on the template's own photos.
- Accessibility still holds: body text ≥ 4.5:1 contrast, focus ring visible, motion reduced under `prefers-reduced-motion` (base.css already handles most of it; don't undo it).
- Copy rules in `docs/llm-ui-smells.md` apply to anything you write that a visitor reads (summary, DESIGN.md prose).

## 5. Verify (do not skip)

```bash
node scripts/build.mjs --out /tmp/style-check     # builds without publishing
```
Serve `/tmp/style-check` (`npx serve -l 4599 /tmp/style-check` or `python3 -m http.server -d /tmp/style-check 4599`) and screenshot with Playwright at 1440×900 **every section** of `/template/?style=<slug>` (scroll by section: `document.querySelector('[data-section=…]').scrollIntoView()`), plus 390 wide for hero + forms. Put a source screenshot next to your render and compare honestly: name three things that are off, fix them, repeat until the style reads as the source at a glance. Check the hover/focus demo states and the motion section (record a short video with Playwright `recordVideo` if motion matters to this style).

## 6. Publish and report

```bash
node scripts/build.mjs --check && node scripts/build.mjs
```
Commit (`feat(style): add <slug>` / `fix(style): refine <slug> v<N>`). Reply to the owner with: the link `https://catalog.verusferro.com/?style=<slug>`, the "why it feels this way" list, stand-ins and guesses you made, and anything you could not capture.
