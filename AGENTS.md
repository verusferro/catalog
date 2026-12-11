# Website

- `site/` in this folder is published at https://catalog.verusferro.com (static files only, served by nginx).
- To deploy, put the built files there (`site/index.html` is the home page). Changes are live immediately: no restart, no deploy command.
- That folder is the only public place you can publish to. Symlinks and dotfiles inside it are not served.
- Keep sources and build tooling outside `site/`; only build output goes in it.

# Style catalog

The owner's curated catalog of design styles. One showcase page (`template/`) is re-skinned by every style; the site shows them in a grid and in a switcher that slides between styles.

## Layout

```
template/            showcase page + CONTRACT.md (tokens, class names; read it before writing any style)
styles/<slug>/       style.yaml (metadata), style.css (the skin), DESIGN.md, assets/ (fonts, images), versions/v<N>.css
sources/<id>/        one reference each: source.json + original media, thumbs, screenshots, video frames, extraction/
inbox/               written by the inbox service behind https://catalog.verusferro.com/api/ (mixes, feedback, submissions, comments): <id>/item.json + uploads. Gitignored. Mark handled items "status": "done"; never delete. Service code: inbox-service/ (redeploy = ask the owner, see DEPLOYED.md)
docs/                llm-ui-smells.md (copy rules), plus reference notes
scripts/ingest.mjs   reference → sources/<id>/   (x.com posts, websites incl. web.archive.org, local images/videos)
scripts/build.mjs    builds the site to /tmp/catalog-build and rsyncs it into site/ (--check validates only)
catalog-ui/          the catalog's own pages (grid, switcher, detail pages)
.omp/skills/         style-extract, style-mix: how to make and change styles
```

## Sessions

- This folder has two kinds of sessions. **Site-builder** sessions change the template, catalog UI and scripts. **Style** sessions (new style, update, fork, mix, refine) follow `.omp/skills/style-extract` or `.omp/skills/style-mix` and touch only `styles/`, `sources/`, `inbox/`.
- Images the owner attaches in chat are saved under `~/.paseo/uploads/upload_<uuid>/<name>` (newest = most recent attachment). Ingest them by path. File extensions there can lie; ingest checks the bytes.
- Chromium for Playwright and designlang: `export PLAYWRIGHT_BROWSERS_PATH=$HOME/.local/share/ms-playwright` (ingest.mjs sets it itself).
- Publish with `node scripts/build.mjs` after any change to styles, sources, template or catalog-ui. Run `node scripts/build.mjs --check` first.
- The site is public: never put secrets or private notes in `site/`. The inbox is public through /api/ by design; posting needs a passcode the owner holds.
- Commit with Conventional Commits (e.g. `feat(style): add blue-dither`, `fix(template): …`).
- Log installs and config changes outside this folder in `changes.log`.
