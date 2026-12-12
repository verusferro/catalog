# Style-owned presentations for Halcyon Drift

[Project brief](../AGENTS.md) · [Current runtime contract](../template/CONTRACT.md) · [Reference library](https://catalog.verusferro.com/sources/)

Work on `feat/style-presentations`, using private previews. Do not publish to `site/` or replace `main` as part of a prototype. The phase checkboxes below are the implementation backlog, not a claim that a proposed API already exists. Mark a phase complete only with evidence for its exit criteria. Link the relevant code, comparisons and unresolved gaps, not a chat transcript. If picking this up, start at the first unchecked item and check current branch and working tree first.

## What must stay comparable

The constant is the **product**, not identical HTML or coordinates. Each implementation must feel authored in the reference's design language without copying its identity, prose or unlicensed assets. It must be possible to tell which product you're using and complete the same tasks. Never remove a feature because it is hard to fit.

| Surface | Shared obligations | Freedom |
| --- | --- | --- |
| Home | Halcyon Drift identity, premise, purchase and trailer actions, media/features, players, news, roadmap, editions, FAQ, playtest form | Highest: page composition, section navigation, camera, transitions and pacing |
| App | Same games and actions, active downloads, friends and chat, achievements, stats/history, settings and patch notes | High: dashboards, workstations, spatial panels and dedicated phone navigation |
| Specimen | Same inventory and comparable order, real components including idle, hover, focus, pressed, open, loading, error and disabled states | Show the style's implementations at usable scale. Group special materials and interaction demos alongside their category. No separate imitation of the real controls. |

Use the current [section inventory](../template/CONTRACT.md#2-structure-and-class-names-stable-styles-may-target-them). Downloads, for example, need not be a separate section to be a required task. Keep Home / App / Specimen, the catalog style picker, room variants and palettes independent. Preserve the current page, meaningful section, input values, selection, focus and reading context across swaps. A change in layout must not send someone browsing downloads back to the hero. Provide an explicit reachable fallback when exact focus or position cannot survive.

## Implementation principles

- Keep vanilla HTML, CSS, ES modules, the static build and existing URLs. Use one source of product content and state. Start from real semantic nodes and actions before extracting data. Do not maintain one template copy per style, add a framework, or require small styles to implement everything.
- Offer only as much customization as needed: tokens → component markup and behavior → section/page composition → scene-driven interaction. These are independent choices, not quality ranks. A new shared feature appears by default in styles without an override.
- Let styles own structure where necessary. Keep names, values, focus, routing, form submission, menus and event semantics in the product. Presentation code can arrange real controls, not cover them with fake ones. Avoid duplicated IDs, global CSS that relocates unrelated controls, and selectors based on child order. Layout owns placement; a generic icon or hover rule must not change it.
- Resolve overrides on demand: variant before family before shared default. Palette changes affect colors, surfaces and scene treatments, not layout or navigation. Make replacements reversible on initial load, style swaps, rapid cancellation, resize, motion changes and repeated entry. Clean listeners, observers, animation loops, GPU resources and temporary nodes. Preserve the existing slanted wipe. Defer heavy GPU work until after it.
- Prefer DOM text, native buttons and links over rasterized controls. Project or align interactive HTML with a scene when useful. Respect pause, reduced motion, static thumbnails, visibility, touch and no GPU. A fallback still has to work. Keep dependencies local, licensed and attributable.

## Phases and acceptance

- [x] **0 · Baseline.** Starting commit `d3a05d7`, references `site-tsubi-club-20261211` and `site-lula-gg-20261210`. The deployed tree at `b473af7` differed in cover art and generators only. [Capture procedure](#reproducing-the-baseline) below. Before changes: 37 looks, three pages, two widths, 222 full-page captures with no page or local HTTP errors. Hovering Specimen changed Mint Grid from `#a1c8bc` to `#402484`. Ninth Moon's desktop menu opened but sat 419 px down and 225 px from the right edge, leaving only 3 px below it. At phone width it was 10 px from the top and right. These are interaction baselines, not approval of the designs.
- [x] **1 · Foundation: component boundary.** `page-switch` is the first reversible host ([component contract](../template/CONTRACT.md#component-presentations)). Product links, state and actions stay shared. The runtime composes supplied frames, restores defaults on teardown and keeps usable links when the import fails. Other families require no conversion. Extend this to page composition only as a real pilot needs it, not by forking three templates per style.
- [ ] **2 · Hex Rooms pilot.** Revisit `site-tsubi-club-20261211`, including its subpages. Replace the round switcher plus conflicting angular tabs with one console navigation treatment. Hover/focus must not select another palette or recolor the entire room. Use local feedback and a clear current-page marker. Check the yellow sprite, slanted wipe, keyboard focus and narrow layout. Develop asymmetric, room-specific compositions for Home, Blog, Files, Network and Shop without losing the product. Exit: all five rooms work on all three destinations. **Review side by side with the owner before locking the pattern.**
- [ ] **3 · Snow Y2K pilot.** Revisit `site-lula-gg-20261210` desktop and phone sequences. Reproduce the spatial interaction, not a flat site with a snowy background. Fix the clipped library action on desktop as a placement regression. Home: original CRT room, game media on glass, floating glossy controls, lighting, cables, snow and camera travel to real sections. App: selected game on the main monitor, downloads/friends/activity on auxiliary screens, operable playback and context controls. Specimen: showroom of the same CRTs, materials, inputs and control states. Phone: stacked screens, touch carousel, switch-on transitions, perspective grid; avoid tiny desktop projections. Exit: text remains legible, hit areas track any camera movement, every task works without GPU or motion. **Review with the owner before broad migration.**
- [ ] **4 · Validate the architecture.** Compare both pilots with reference and baseline. Test transitioning between them, back to Default and across palettes, variants and pages. Check meaningful state, first paint, motion preferences, failed assets, focus, pointer, touch and cleanup. Remove pilot-specific workarounds from the runtime. Exit: both use the same small contract and existing styles need no mandatory conversion.
- [ ] **5 · Remaining families.** Inventory from the branch's generated `styles.json` rather than freezing a count. Review each reference and all variants. Explore terminal panes and keyboard interaction (Pixel Terminal), cinematic planet and editorial pacing (Pixel Horizon), physical objects and expressive presses (Doodle Bounce), editorial dither and space (Blue Dither), layered stickers (Raspberry Candy), responsive material lighting (Ferro Opal) and atmosphere (Phosphor Sun). These are hypotheses, not designs to impose. Keep CSS-only where it wins. Exit: each family has explicit visual review and owner approval, with any deviations documented.
- [ ] **6 · Reuse and authoring.** Update build validation, contract, extraction and mixing skills, coverage page, style detail, `llms.txt`, manifests and per-style JSON. Keep current CSS category and markdown downloads. Distinguish evidence (`sourced` / `derived` / `default`) from implementation (themed / structural / standalone). A component should declare the markup, CSS, JS, assets, dependencies and action bindings it actually needs. Exit: an agent can reuse one pilot control in isolation, without the whole scene, and mix it without breaking its behavior.
- [ ] **7 · Prevent regressions.** Run fast functional invariants and targeted layout checks on PRs. Produce private visual diffs for affected routes; shared changes cover all styles. Require explicit review of changed images before updating baselines. Keep CI reproducible with pinned browser and local assets. Publishing uses the reviewed revision only. Exit: evidence of detected clipping, interaction and state regressions and a documented recovery path to the last approved release.

## Agent reference path (phase 6, starting alongside the pilots)

The visitor experience and the implementation reference have different jobs. Design for a fresh agent with only the catalog URL and a task. Keep the same static site, not a second product or a login system.

- [x] **Discovery.** Advertise `/llms.txt` and the manifest through machine-readable links on the homepage. Explain the shortest path from a name or visual trait to the correct family, variant, palette and component. Give concrete examples and stable direct URLs. Don't require an agent to operate the Switcher, inspect hidden UI, guess paths or read every design note.
- [x] **Visitor surfaces.** No Details buttons or disguised links to implementation pages in the Switcher, Grid, dock or visitor navigation. Keep previewing, selecting, mixing, feedback and the Board usable. Preserve existing reference URLs and nonvisual discovery. Hiding a button is not access control.
- [x] **Style details.** Lead with identity, purpose, distinguishing behavior and constraints. Make parent inheritance, variants and palette differences explicit. Group only useful, nonempty implementation choices by task. Link directly to previews, category CSS, matching notes, assets, required markup and behavior, with dependencies and reuse instructions. Keep full design notes, provenance and history available on demand instead of printing everything twice.
- [x] **Sources and coverage.** Keep one canonical record per reference with a stable anchor. Group by family and identify which variants or decisions use it. Surface original link, credit, role, evidence type and limitations first. Keep galleries, contact sheets and long notes behind clear disclosures. Preserve source and coverage cross-links inside the reference area. Never publish internal instructions, credentials, raw submissions or private capture notes as guidance.
- [x] **Cold-start check.** Starting only at the catalog root, find a particular substyle's component, resolve inherited parts, retrieve its dependencies and identify its source. Check the direct links and usable fallback without scripting, unknown or missing parts, and narrow keyboard navigation. Verify the visitor shell exposes no details entry points. Test a standalone reuse example before marking phase 6 complete. Evidence: `scripts/check-discovery.mjs` (cold HTTP walk from `/`, no visitor Details entry points, standalone reuse of `hex-rooms/blog` components), run in CI.

## First implementation checkpoint

**Phase 2 approved; agent reference path done. Phase 3 review candidate: Snow Y2K [room](presentations/snow-room.webp), [camera travel](presentations/snow-travel.webp), [app CRT](presentations/snow-app.webp).** Compare [previous desktop](presentations/hex-before.webp), [revised desktop](presentations/hex-rooms.webp) and [phone](presentations/hex-phones.webp). Rows: Home, Blog, Files, Network, Shop. Columns: landing page and launcher. Specimen retains the shared order and room navigation.

The launch stage separates the release notice from the controls. Blog uses an editorial spread and an index. Files uses hexagonal library cells and a viewer. Network leaves the left side for the point cloud. Shop reserves a display stage and a thumbnail rail. [Ember Hex on touch](presentations/ember-touch.webp) no longer inherits a desktop scrollbar. Check on a physical phone too; emulation does not replicate every browser's native scroll indicator.

| Change | Evidence |
| --- | --- |
| [Switcher caption](presentations/switcher.webp) | The selected label is below the art, including on desktop. Checked 320, 390, 1024 and 1440 px; selecting a different cover does not change neighboring positions. |
| [Hex navigation, before and after](presentations/hex-navigation.webp) | App selected in Home, Blog, Files, Network and Shop, in that order. Page links use a cut-corner rail, not a second pill. Hovering Specimen leaves the mint page mint. |
| [Snow library, before and after](presentations/snow-library.webp) | The desktop menu now sits 19 px from the top and right of the card. All four menus open inside the artwork at six widths. This is not the CRT experience yet. |

The first Chromium comparison retained the same section inventory, destinations and active page on all 222 captures. The 186 non-pilot captures kept their dimensions; 94 matched byte for byte. Others varied by at most 0.052% of pixels at a grayscale difference of at least 10/255. Clocks and procedural imagery are not frozen. Review diffs, not just a global score. Browser checks also covered rapid swaps, loss of a module, keyboard focus on motion remount, the two wipe directions, touch emulation and menu dismissal. This is not cross-browser approval.

## Quality gates for every phase

1. **Function:** shared tasks and labels, deep links, form state, current selection, keyboard/touch parity, Escape and focus return, working popovers and menu actions. No duplicate IDs, handlers, stale canvases, failed requests or console errors. Switch rapidly, change palette, resize and return.
2. **Geometry:** inspect 320, 390, 768, 1024, 1440 and 1920 CSS pixels and resize across actual breakpoints. Check local bounds, hit testing, clipping, focus indicators, overlap, long text, touch targets, zoom and intentional scrollers. Page scroll width alone did not catch the clipped Snow Y2K menu. Check contrast on the actual rendered surfaces.
3. **Taste and fidelity:** compare references and previous approved versions beside new renders. Inspect each section and state on desktop and phone. Record the moving scene and interaction sequences separately from stills. Verify reduced motion, static and unavailable rendering paths independently. Can a viewer recognize the design language without the reference's logo or copy? The owning agent makes that judgment; tests cannot.

Keep new features off production until approved. For review, provide the branch, exact run command, before/after images or clips, checks that passed, limitations and the next unchecked gate. Revert a rejected presentation independently of shared product content.

## Reproducing the baseline

Use the same Playwright browser, host and fonts for both runs. Run the branch's review script against a preview built from `d3a05d7` and again against the change. Use different output directories. To build the prior revision, use a separate checkout, not a reset of someone's working tree.

```sh
npm ci
npx playwright install chromium
npm run check -- --out ./tmp/review-site --base http://127.0.0.1:8000
python3 -m http.server --bind 127.0.0.1 --directory ./tmp/review-site 8000
# Separate terminal, in the redesign checkout:
node scripts/review-presentations.mjs http://127.0.0.1:8000 ./tmp/review-shots
# Against the new implementation only (the old build should fail these checks):
node scripts/check-presentations.mjs http://127.0.0.1:8000
```

Add family slugs after the output path for a targeted pass, e.g. `hex-rooms y2k-snow`. `CHROMIUM_PATH` selects an installed browser. The initial run used Chromium 151.0.7922.34. The script captures the generated manifest's distinct looks, including inherited palettes and default variants, with reduced motion, DPR 1, local resources only and 1440×900 / 390×844 viewports. Inspect the JPGs, pilot PNGs and `report.json` privately. Remote fonts, animation timing, the actual touch device and GPU fidelity require separate review; full-page stills alone cannot certify them.
