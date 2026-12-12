# Website

- `site/` in this folder is published at https://catalog.verusferro.com (static files only, served by nginx).
- To deploy, put the built files there (`site/index.html` is the home page). Changes are live immediately: no restart, no deploy command.
- That folder is the only public place you can publish to. Symlinks and dotfiles inside it are not served.
- Keep sources and build tooling outside `site/`; only build output goes in it.

# Style catalog

The owner's curated catalog of design styles, for anything from personal sites to apps. One showcase (`template/`, a 3-page fictional sci-fi co-op game "Halcyon Drift": landing, app, specimen) is re-skinned by every style. The catalog shows the styles in a switcher (a toggleable top bar of covers and names; the preview slides between styles) and a grid.

Mainly read by the owner's coding agents: everything a person can see is also available as JSON, markdown and per-category CSS (`/llms.txt`, `/styles.json`, `/styles/<slug>/style.json`, `/styles/<slug>/parts/<category>.css`), so an agent can fetch "the widgets from X" directly.

## Layout

```
template/            showcase pages + CONTRACT.md (tokens, class names, coverage categories; read it before writing any style)
styles/<slug>/       style.yaml, style.css, optional style.js, DESIGN.md, cover.svg, assets/, versions/v<N>.css
sources/<id>/        one reference each: source.json + original media, thumbs, screenshots, video frames, extraction/
inbox/               written by the inbox service behind https://catalog.verusferro.com/api/ (mixes, feedback, submissions, comments): <id>/item.json + uploads. Gitignored. Mark handled items "status": "done"; never delete. Service code: inbox-service/ (redeploying = ask the owner, see DEPLOYED.md)
docs/                llm-ui-smells.md (copy and UI rules), plus reference notes
scripts/ingest.mjs   reference → sources/<id>/   (x.com posts, websites incl. web.archive.org and WebGL, local images/videos)
scripts/covers/      one generator per cover (node scripts/covers/<name>.mjs rewrites the cover.svg); text-path.py draws a name in a style's font, cover-review.mjs renders the shelf for review
scripts/build.mjs    builds the site to /tmp/catalog-build and rsyncs it into site/ (--check validates only; --out <dir> builds without publishing; --styles <dir> builds a subset)
catalog-ui/          the catalog's own pages (switcher, grid, detail, coverage, sources, board)
.omp/skills/         style-extract, style-mix: how to make and change styles
```

## Owner preferences (apply everywhere)

- **No unnecessary subtext** on the site or in styles: labels and data only, no ledes, no helper sentences (`docs/llm-ui-smells.md`).
- **The template is a real-feeling product**, not a debug page: common usage on the first page, then the app page; the exhaustive specimen comes last.
- **Styles are judged on taste and behaviour**: type, components, motion, micro-interactions, scrollbars and reading aids, mobile differences, 3D scenes. Not just palettes. Animations on the source must move in the style.
- **Coverage categories** (CONTRACT §5) tell what each style really offers, grouped Look / Build / Move (all 13 mixable CSS/JS parts), so styles can be mixed per category. `mobile` is reserved for dedicated phone UIs, not basic responsive reflow.
- **Style names** are simple, clean, unique and self-explanatory (style-extract §4). Each style has a cover art like a game box cover, built to the cover house rules in style-extract §4 (full bleed, the style's own font as paths, animated, sub-styles as a family).
- **Taste work stays in the main session.** Covers, art direction and visual judgement are not delegated to sub-agents; sub-agents may capture, measure and build.
- **Look at everything**: crawl every subpage, scroll every page to the end, view every frame of a video. Write down what you could not capture; never sample and assume.
- **Palette vs variant**: a palette is the same design in other colours (colour, texture, shadows, scene only); a variant (sub-style) is a sibling design that changes type, layout or shapes. CONTRACT §1 has the table; the build enforces it.
- **Similar new reference → ask** the owner: update, fork, or new.
- **No third-party integrations** (Discord, etc.) unless the owner asks. Free and local first.

## Sessions

- Two kinds of sessions. **Site-builder** sessions change the template, catalog UI and scripts. **Style** sessions (new style, update, fork, mix, refine) follow `.omp/skills/style-extract` or `.omp/skills/style-mix` and touch only `styles/`, `sources/`, `inbox/`.
- Template changes that alter structure update `template/CONTRACT.md` in the same change.
- Images the owner attaches in chat are saved under `~/.paseo/uploads/upload_<uuid>/<name>` (newest = most recent). Ingest them by path. File extensions there can lie; ingest checks the bytes.
- Playwright and designlang: `export PLAYWRIGHT_BROWSERS_PATH=$HOME/.local/share/ms-playwright` (ingest.mjs sets it itself). No GPU: WebGL renders in software with the launch args in style-extract §5. RAM is small and shared: one browser at a time, and never `pkill` browsers.
- Several sessions may run at once. Build with `--out` while working; publish (`node scripts/build.mjs --check && node scripts/build.mjs`) only finished work. Style folders without `style.yaml` are skipped as work in progress.
- The site is public: never put secrets or private notes in `site/`. The inbox is public through /api/ by design; posting needs a passcode the owner holds.
- Commit with Conventional Commits (e.g. `feat(style): add blue-dither`, `fix(template): …`).
- Log installs and config changes outside this folder in `changes.log`.
