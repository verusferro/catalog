# Template contract

The template is three pages for one fictional sci-fi co-op game, Halcyon Drift, sharing `base.css` and `template.js`:

- `index.html`: the game's landing page (hero with key art, features, players, news, roadmap, editions, FAQ, playtest sign-up).
- `app.html`: the signed-in launcher (library, downloads, friends and chat, achievements, stats, match history, settings, patch notes).
- `specimen.html`: every component in every variant and state, palette swatches read live from the tokens, type scale, icon grid.

The three pages share product content, actions and state. A style can use `styles/<slug>/style.css` alone, add assets or behavior, or supply a component presentation (§4). Start with tokens when they suffice. Use a presentation when the default markup gets in the way, not a second copy of the product.

## 1. Tokens (custom properties on `:root`)

`template/base.css` defines every token with a neutral default. A style redefines the ones it needs.

| Group | Tokens |
|---|---|
| Colour | `--c-bg` page, `--c-surface` raised areas, `--c-surface-2` sunken/alt areas, `--c-fg` text, `--c-fg-muted` secondary text, `--c-border`, `--c-accent` primary action/brand, `--c-on-accent` text on accent, `--c-accent-2` secondary accent, `--c-success`, `--c-warning`, `--c-danger`, `--c-focus` focus ring, `--c-chart-1` … `--c-chart-4` |
| Type families | `--font-display`, `--font-body`, `--font-mono` |
| Type details | `--fw-display`, `--fw-body`, `--fw-strong`, `--ls-display` letter-spacing, `--lh-display`, `--lh-body`, `--tt-display` text-transform of headings, `--tt-label` / `--ls-label` / `--font-label` small labels (buttons, table heads, field labels) |
| Type sizes | `--fs-xs`, `--fs-sm`, `--fs-base`, `--fs-lg`, `--fs-xl`, `--fs-2xl`, `--fs-3xl`, `--fs-display` (hero, usually `clamp()`) |
| Shape | `--r-sm`, `--r-md`, `--r-lg`, `--r-pill`, `--bw` border width, `--border-style` (`solid`/`dashed`/`dotted`), `--divider` full border shorthand for section rules |
| Depth | `--shadow-1`, `--shadow-2`, `--shadow-3` |
| Space | `--sp` base unit (spacing is `calc(var(--sp) * n)`), `--container` max content width, `--gutter` page side padding, `--section-gap` vertical space between showcase sections |
| Motion | `--dur-1` micro (hover/press), `--dur-2` standard (enter/exit), `--dur-3` large (page/scene), `--ease-out`, `--ease-in-out`, `--ease-emph` (overshoot/spring-ish) |
| Surfaces & media | `--texture` a `background` value for the decorative band (`none` by default), `--media-filter` CSS `filter` applied to all photos, `--media-blend` `mix-blend-mode` for photos, `--media-tint` colour layered over photos (transparent by default), `--media-scrim` the `background` laid over the hero key art and scene so its text reads, `--c-on-media` text colour on top of the hero art, `--pattern-fill` SVG paint for secondary chart series: `url(#pat-dots)`, `url(#pat-hatch)`, `url(#pat-dither)`, `url(#pat-grid)` or a colour |
| Reading & chrome | `--measure` reading line length (e.g. `68ch`), `--scrollbar-thumb`, `--scrollbar-track`, `--scrollbar-width` (`auto` / `thin` / `none`), `--selection-bg`, `--selection-fg`, `--caret` caret colour |
| Icons | `--icon-<name>` for every icon name below: a `url(…)` to an SVG used as a mask, so a style can swap the whole icon set (`url(assets/icons/search.svg)`). Icon colour follows `currentColor`; `--icon-size` and `--icon-stroke` (for stroke-based sets drawn by the style) |

Palettes: a style may ship alternate colour palettes (a dark counterpart, or several looks of one source that differ only in colour and hero scene). Each lives in the `@category palette` block under `:root[data-palette="<id>"] { ... }`; small colour rules a palette needs elsewhere are scoped `:root[data-palette="<id>"] .x { }` inside their own category blocks. style.yaml lists them: `palettes: [{ id, name, dark?: true, palette: [{name, hex, role}] }]`; the base look stays in the top-level `palette:`, and `dark: true` at top level marks a base look that is dark. The id `dark` is reserved for a light style's dark counterpart. Every colour list (the top-level `palette:`, each palette's `palette:`, a variant's own `palette:`) names its roles, quoted (`role: "page background"`; unquoted commas inside `{ }` split the value): one colour whose role says `page` (or `background`/`backdrop`), one that says `text` (or `ink`), and one that says `accent` (or `primary`) for the colour that best represents it. The catalog draws each palette as a tiny page from these roles (page colour, an accent bar, a text line), and `build.mjs --check` rejects a list without them. `?palette=<id>` (or the catalog's `palette` field) sets `data-palette` on `<html>` before first paint, and `style.js` is remounted on every change, so it picks its scene from `document.documentElement.dataset.palette`. Never use `prefers-color-scheme`. Every palette keeps the style's character and stays readable: body and muted text ≥ 4.5:1 on every surface they sit on, visible focus ring, no pure `#000` page unless the source does it, imagery treatments and `style.js` canvases follow it.

**Palette or variant (enforced by `build.mjs --check`):**

| | Palette | Variant (§3) |
|---|---|---|
| Reads as | the same design in other colours | a sibling design from the same family |
| May change | colour, `color-scheme`, `background*` (incl. textures), `border-*-color`, `outline-color`, shadows, `text-decoration-color`, filters, `opacity`, blend modes, `accent-color`, `caret-color`, SVG `fill`/`stroke`/`stop-color`, `scrollbar-color`, `animation*` (texture motion), `cursor`/`touch-action`/`user-select` (scene interaction), `image-rendering`; style-private custom properties; contract colour, depth and surface tokens; which hero scene `style.js` draws | anything: type, sizes, spacing, radius, border widths, layout, component shapes, markers (`content`), transitions, its own `style.js` behaviour |
| May not change | type (`--font-*`, `--fs-*`, `--fw-*`, `--ls-*`, `--lh-*`, `--tt-*`), shape (`--r-*`, `--bw`, `--border-style`, `--divider`), space (`--sp`, `--container`, `--gutter`, `--section-gap`, `--measure`), motion tokens (`--dur-*`, `--ease-*`), icons (`--icon-*`), or any size, spacing, position, display, `content`, `transition` property | — |
| Lives in | the style's own style.css and style.yaml | `variants/<v>/` with its own yaml, CSS layer, DESIGN.md, cover |
| Example | Doodle Bounce dark; the tui video's koi, radar, ink | tsubi.club's blog, shop, files pages (Hex Rooms) |

If a look needs even one "may not" change to read as itself, it is a variant. A variant can have its own palettes.

## 2. Structure and class names (stable; styles may target them)

Page: `body > header.page-nav` (top bar: `.brand`, `nav.page-nav-links` or `.page-nav-search`, `nav.page-switch` with Home / App / Specimen, a trailing button), `main > section.showcase[data-section="…"]`, `footer.page-footer`. `body[data-page]` is `index`, `app` or `specimen`. Below 52rem the nav is not sticky (it scrolls away; `--nav-h` is then 0) and stacks as brand + trailing button / page switch + region menu / one scrolling line of links or search; keep it compact on phones. Sections have an `h2.section-title`; a `p.section-lede` only where the copy needs it. `.section-head-row` puts a control beside the title; `.split` sets the head beside the content.

Section ids (`data-section`) by page. An id is unique within a page; the specimen repeats the component ids with every variant.

| Page | Sections |
|---|---|
| `index.html` | `hero`, `features`, `community`, `news`, `roadmap`, `editions`, `faq`, `band` (playtest sign-up) |
| `app.html` | `app` (on `.app-frame`, the launcher shell: `.app-sidebar` + `main.app-main`), then inside `main.app-main`: `library`, `activity`, `progress`, `settings`, `reading` |
| `specimen.html` | `foundations`, `type`, `buttons`, `forms`, `cards`, `data`, `navigation`, `feedback`, `widgets`, `motion`, `interaction` |

Hero (`index.html`): layers back to front are `.hero-art` (key art photo), `canvas.scene` (empty and transparent by default, covers the whole hero), the `--media-scrim` overlay, then `.hero` (`.hero-copy` with `h1.hero-title`, `.hero-lede`, `.hero-actions`, `.hero-note`; `.hero-season` card). A style can draw a WebGL/three.js or 2D scene into `canvas.scene` from its `style.js` (§4), hide `.hero-art`, or set `--media-scrim: none`.

Icons: `<span class="icon" data-icon="<name>" aria-hidden="true">` rendered with `mask-image: var(--icon-<name>)`. Names: `search`, `menu`, `close`, `plus`, `minus`, `check`, `chevron-down`, `chevron-right`, `arrow-left`, `arrow-right`, `play`, `pause`, `skip-next`, `heart`, `star`, `bell`, `user`, `settings`, `home`, `calendar`, `upload`, `download`, `copy`, `external`, `info`, `warning`, `trash`, `edit`, `share`, `more`. Defaults (Lucide, ISC) live in `template/icons/`.

Components:
- Buttons: `.btn` + `.btn-primary | .btn-secondary | .btn-ghost | .btn-danger`, sizes `.btn-sm | .btn-lg`, `.icon-btn` (`data-icon="<name>"` on the button and on its inner `.icon`, so a style can animate one icon: `.icon-btn[data-icon="settings"]:hover .icon`; `aria-pressed` toggles), `.btn-group`, `.segmented` (radio-based), `a.link`
- Forms: `.field` (wraps `label.field-label`, control, `.field-hint`, `.field-error`), `.input`, `.textarea`, `.select`, `input[type=checkbox].check`, `input[type=radio].radio`, `input[type=checkbox][switch].switch` / `.switch`, `input[type=range].range`, `.search`, `.dropzone`
- Containers: `.card` (`.card-media`, `.card-body`, `.card-title`, `.card-meta`), `.pricing`, `.panel` (unboxed area separated by `--divider`)
- Landing: `.feature` (`.feature-media`, `.feature-copy`, `.feature-title`; rows alternate sides), `.quotes` (player `blockquote`s), `.signup` (inline form in the band)
- Launcher: `.game-featured`, `.library` of `.card.game` covers, `.friend-list` (`li.is-online | .is-playing`), `.achievement-list` (`li.is-unlocked`, `.achievement-mark`), `.settings` (`fieldset.settings-group`), `.app-download`
- Data: `.stat` (`.stat-label`, `.stat-value`, `.stat-delta`), `.chart` (inline SVG; series use `.series-1`…`.series-4`, axes `.axis`, gridlines `.gridline`), `.table`, `.progress`, `.meter`, `.badge` (+ `.badge-success | -warning | -danger`), `.tag`
- Navigation: `.tabs` (`[role=tab]`), `.breadcrumbs`, `.pagination`, `.accordion` (`details`), `.stepper`
- Menu: `.menu` (a `popover` with `role="menu"` opened by a `popovertarget` button, e.g. `.menu-trigger`; anchored below it with CSS anchor positioning, a fixed top-right panel where unsupported) holding `.menu-item` (`button` or `a`, `role="menuitem"` / `menuitemradio` with `aria-checked`, `.menu-check`, `.is-danger`) and `.menu-sep`. In `index.html` (region) and `app.html` (per-game `.card-menu` "⋯"). `template.js` handles focus, arrow keys and closing. Open/close animate through `:popover-open` + `@starting-style`.
- Press and hold: `.hold-btn[data-hold]` gets `.is-holding` while pressed for 1 s (`--hold-dur`), then shows a toast.
- Feedback: `.alert` (+ `-success | -warning | -danger`), `.toast`, `.tooltip` (popover), `dialog.dialog`, `.skeleton`, `.spinner`
- Widgets: `.player`, `.calendar`, `.avatar` (initials or an `img`), `.avatar-stack`, `.notifications`, `.chat` (`.bubble`, `.bubble-me`), `.code` (`pre`), `kbd`, `.clock`
- App screens: `.app-frame` (the launcher on `app.html`: `.app-sidebar`, `.app-main`; `body.page-app`), `.phone` (the companion app on `index.html`)
- Media: `img.photo` inside `.media` (affected by `--media-*` tokens), `.band` (full-width strip using `--texture`), `canvas.scene` (hero only)
- Reading: `article.reading` (long-form post: `h2`/`h3` with ids, paragraphs, inline `code`, `blockquote`, `figure` + `figcaption`, `pre.code`, table, footnotes `.footnotes`), `nav.toc` (links to the article headings; `template.js` sets `aria-current="true"` on the link of the heading in view), `.reading-progress` (a bar; `template.js` keeps `--read-progress` 0…1 on `:root` updated while the article is in view). A style decides how the TOC looks (list, tick rail, hidden) and whether the progress bar shows.

Motion demos (`data-section="motion"`, specimen) read only the motion tokens, so a style's timing and easing show up without extra CSS.

The `interaction` section (specimen) puts every micro-interaction side by side: icon buttons, dropdown (`.menu`), toggles, segmented control, toast trigger, press-and-hold, accordion. The default micro-interactions are all behind `prefers-reduced-motion: no-preference` and absent under `.is-static`; a style's own must be too.

Leave form focus outlines intact in forced-colors mode.

## 3. Loading a style

- `template/index.html?style=<slug>` (also `app.html`, `specimen.html`) loads `/styles/<slug>/style.css` after `base.css`. Links between the three pages keep `?style=` and `&static=1`, and follow the style after a swap.
- `&static=1` freezes the page for thumbnails: no animations or transitions, no pointer events, no autoplay.
- Variants: `?style=<parent>/<variant>` loads `styles/<parent>/style.css` then `styles/<parent>/variants/<variant>/style.css` (served at `/styles/<parent>/<variant>/style.css`) on top; the parent's `style.js` runs before the variant's. A variant folder holds `variant.yaml` (name, summary, status, version; palette, palettes, dark, fonts, tags, coverage, sources only where it differs), `style.css` (only what differs), optional `style.js`, `DESIGN.md`, cover. A parent may set `default_variant:` so plain `?style=<parent>` means that variant. Variant names `assets`, `parts`, `sections`, `versions`, `variants` are reserved.
- From a parent window: `iframe.contentWindow.postMessage({ type: 'catalog:set-style', slug, href?, direction: 'forward' | 'back', palette?: '<id>' | null }, '*')`. The template swaps the stylesheets inside a View Transition: the page stays in place and a slanted line, drawn in the new style's `--c-accent`, sweeps across with the new style behind it (right to left for `forward`, left to right for `back`, 650 ms; plain swap if unsupported or reduced motion) after the new sheet and its fonts load, then posts `{ type: 'catalog:style-applied', slug }` back.
- On load every page posts `{ type: 'catalog:ready', page: 'index' | 'app' | 'specimen' }` to its parent.
- Style URLs are absolute from the site root (`/styles/<slug>/style.css`); a style refers to its own files relatively (`url(assets/font.woff2)`).

## 4. Behaviour (optional `style.js`)

### Component presentations

The template marks stable hosts with `data-component`. Currently `page-switch` on all three pages owns the Home / App / Specimen links, their destinations and `aria-current`. A style module may export `presentations`, an object keyed by host name. A variant replaces only the keys it supplies. The default links work before loading and without JavaScript.

Each function receives one placeholder per direct child element in document order. Return a detached element containing each placeholder once, not nested inside another placeholder. These are temporary insertion points, not Shadow DOM. Do not clone actions, replace the host, hard-code the number of links, or add product copy. The runtime moves the original controls into the frame and sets `data-presented` on the host. Default component appearance applies only without that attribute; shared positioning still applies. Scope new visuals to the frame's own class. See `styles/hex-rooms/style.js` and `.hx-rail`.

The frame is installed before behavior runs, including static and reduced-motion modes. Teardown stops behavior first, restores the original controls in order, then removes the frame and marker. Prefer `moveBefore` for state; the fallback moves the same nodes and restores focus. Do not put live browsing contexts in movable hosts. Missing or invalid frames leave the shared default usable. Keep behavior and any extra listeners in the lifecycle below.

**Reuse outside the template.** The build publishes each host's markup at `/template/components/<host>.html`, the runtime's mount helper as `/template/present.js`, and per style a working demo at `/styles/<slug>/components/<host>.html` (`?tokens=<slug>` swaps in another style's tokens). `use.components.<host>` in the style's JSON lists the markup, CSS in load order, files the CSS loads, the module and its export key. Importing `presentations` alone never runs the style's default `mount`, so a scene stays out. Keep a presentation free of scene state so it works on its own.

**Implementation, separate from evidence.** Each part in `use.parts` also says how it is built: `themed` (CSS over the shared markup), `structural` (a presentation rearranges the component's own nodes; components only) or `standalone` (`style.js` draws its own, scene only). Coverage levels (`sourced`, `derived`, `default`) still say where the design came from.

### Behavior

Some styles are defined by how things behave, not only how they look (a tick-rail TOC that expands on hover, a cursor trail, a custom scroll indicator). CSS first: scroll-driven animations, `:has()`, `@starting-style`, `--read-progress` cover most of it. When CSS cannot, a style may ship `styles/<slug>/style.js`:

```js
// ES module. Called after the stylesheet is applied; must undo everything it did in the returned function.
export default function mount({ root, doc, reducedMotion, isStatic, afterReveal }) {
  // add listeners / elements, scoped to the template's existing markup
  return () => { /* remove them */ };
}
```

Rules: no third-party network requests (bundle libraries under `assets/` and import them relatively). Use the product's real content and controls, not parallel mockups. Do nothing heavy when `isStatic` (grid thumbnails; render at most one still frame), respect `reducedMotion`. The same module runs on all three pages, so check for the elements it needs (`canvas.scene` exists only on `index.html`).

The template finds a style's `style.js` through the `js` field of `/styles.json` (built from the presence of the file) and imports it on the initial load and after every swap, calling the previous style's teardown first. After teardown it replaces `canvas.scene` with a fresh, empty canvas, so a style may take any context type (`webgl2`, `2d`) and need not clear it. Size the canvas from its CSS box and `devicePixelRatio`, and stop animation frames and observers in the teardown.

During an animated style swap, `afterReveal` is a promise that settles after the native wipe and any superseding swaps; otherwise it is undefined. Defer expensive decorative scene setup until it settles and cancel pending setup in teardown. The returned teardown receives the outgoing wipe's promise as its first argument: stop animation and remove listeners immediately, but defer destructive GPU disposal until the old snapshot is no longer in use.

Changing the system motion preference remounts the current style with the updated `reducedMotion` value. Teardown must leave content visible without running an exit animation.

## 5. Coverage categories

Each style declares in `style.yaml` how far it goes in each category, so people and agents can take parts from different styles ("blue-dither's palette with pixel-terminal's widgets"). Categories are grouped by what they answer:

| Group | Category | What it covers | Where in the template |
|---|---|---|---|
| **Look** | `palette` | colour roles, light/dark | foundations (specimen) |
| | `typography` | families, scale, case, tracking | type (specimen), everywhere |
| | `icons` | custom icon set and icon styling | `.icon` everywhere |
| | `imagery` | photo treatment, textures, patterns, illustration | hero, band, photos everywhere |
| | `scene` | 3D/WebGL/WebGPU/canvas hero scenes drawn by `style.js` into `canvas.scene` | hero (index) |
| **Build** | `layout` | grid, density, app shells, page structure | app, library (app), page structure |
| | `components` | buttons, forms, cards, navigation, feedback | specimen sections; features, news, editions, faq (index); settings (app) |
| | `widgets` | player, calendar, chat, notifications, clock | widgets (specimen), activity (app) |
| | `data` | charts, stats, tables | data (specimen), progress (app), community (index) |
| | `reading` | long-form type, TOC, progress, scrollbar, selection | reading (app) |
| | `mobile` | dedicated phone UI that changes chrome, layout, or scene on mobile (not basic responsive reflow) | all pages at ≤ 480px |
| **Move** | `motion` | page/section entrances, ambient animations, transitions, overall timing and easing | motion (specimen), page load, scroll |
| | `interaction` | micro-interactions: hover/press feedback, toggles, menus, focus rings, cursor | every interactive element |

Level per category: `sourced` (seen in the references), `derived` (extrapolated in the references' spirit), `default` (left at the template default). Voice & copy tone live in each style's `DESIGN.md` rather than as a CSS coverage column.

## 6. Rules for style authors

- Keep the product contract. For a structural override use a declared presentation host (§4); if one is missing, add it in the shared template with a working default and document its obligations. Generic control styling must not override placement owned by a surrounding layout.
- Phones: a different phone UI is encouraged (another layout, nav pattern, component form, gestures), but every template element stays reachable. It may move, change form, or collapse into a menu, drawer, tab or carousel; it may not just disappear (`display: none` on content, nav buttons, cards, sections or links). Decoration (textures, ornaments, scene extras) may drop.
- Every token you set should trace to evidence in the style's sources (see the `style-extract` skill).
- Keep the template's copy; it is deliberately plain (see `docs/llm-ui-smells.md`).
- Organise `style.css` in blocks, each starting with a marker comment on its own line: first `/* @category tokens */` (fonts imports go above it), then one block per category you touch, e.g. `/* @category widgets */`. The build splits the file on these markers into `/styles/<slug>/parts/<category>.css` so an agent can take one category from a style (e.g. only its widgets) without the rest.
