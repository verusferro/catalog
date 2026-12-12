---
name: style-mix
description: Mix 2-3 catalog styles into a new style, or pick an interesting pair yourself, and iterate on the result from the owner's feedback. Use when the owner says "mix A and B", pastes a Mix prompt from the catalog site, or asks for mix suggestions.
---

# style-mix

A mix is a new style whose `style.yaml` has `mixed_from: [a, b(, c)]`. Use the [project brief](../../../AGENTS.md) for shared decisions. Start with the split below; consult the [style recipe](../style-extract/SKILL.md) only for the build and review steps you need.

## 1. Understand the parents

A parent can be a variant (`<parent>/<v>`): read the parent style and the variant layer together. If a parent has palettes (e.g. `dark`), say which the mix keeps.

For each parent read `style.yaml`, `DESIGN.md` (especially the "why it feels this way" list) and `style.css`, and screenshot it in the template (build to `/tmp/style-check` as in style-extract §5). A mix of styles you have not looked at is a guess.

## 2. Choose (when the owner asked you to pick)

Read all styles. Propose 2-3 pairings with one line each on the tension that makes it interesting (e.g. "blue-dither's strict data grid + candy-pop's round, glossy surfaces: serious structure, playful skin"). Ask the owner which one to build unless they said "just pick".

## 3. Decide the split before writing CSS

Mixing averages produces mud. Instead assign each **axis** to one parent, or name a deliberate blend:

| Axis | From | Why |
|---|---|---|
| palette (roles) | | |
| display type | | |
| body/mono type | | |
| shape (radii, borders) | | |
| surfaces & texture | | |
| depth (shadows) | | |
| image treatment | | |
| motion (big movements, signature animations) | | |
| micro-interactions | | |
| scene (3D/canvas) | | |
| mobile treatment | | |
| density & layout | | |

Rules of thumb: one parent owns the palette's accent; one owns display type; texture and motion usually travel together; three parents only when each owns clearly separate axes. Write this table into the new DESIGN.md Overview.

**Mixing at component level.** A parent's structural component (`use.components` in its `style.json`, e.g. Hex Rooms' `page-switch` rail) can travel into the mix as a unit: import its `presentations` key from the parent's module in the mix's `style.js`, and load its components CSS before your token layer. Check it first in the parent's demo with your tokens: `/styles/<parent>/components/<host>.html?tokens=<other-parent>`. Never copy the parent's default `mount` to get a component; that drags its scene along.

## 4. Build, verify, publish

Name and slug follow style-extract §4 naming: describe the result, not `a-x-b` (e.g. `glossy-blueprint`). Make a new cover art (style-extract §4) that reads as the mix. `style.yaml`: `mixed_from`, `sources:` = union of the parents' primary sources (role `supporting`), `history` v1 "Mix of a + b: <split summary>". Then style-extract §5 (verify with screenshots of the mix next to both parents) and §6 (publish, report with link).

## 5. Iterate

Mixes rarely land first time. Feedback arrives as "refine <slug>: …" (site feedback box or chat). For each round: save `versions/v<N>.css`, change only what the feedback targets (and say which axis it moved), bump `version`, add a `history` line, verify, publish, and show the before/after screenshots.
