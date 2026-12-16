# Style Catalog

**[Start here: project guidelines for any agent](AGENTS.md)**. This README covers installation and local development.

A catalog of UI styles applied to the same three-page showcase, Halcyon Drift. Compare layers and variants in the switcher or grid, or consume the style JSON, CSS and design notes directly. The hosted catalog is at [catalog.verusferro.com](https://catalog.verusferro.com).

## Run locally

Install Node.js 22 or newer, npm, and Python 3. From the repository root:

```sh
npm ci
npm run check
npm run build -- --out ./tmp/preview --base http://127.0.0.1:8000
python3 -m http.server --bind 127.0.0.1 --directory ./tmp/preview 8000
```

Open [127.0.0.1:8000](http://127.0.0.1:8000). The static pages, switcher, and style downloads work without credentials. Use `--out` on every local preview build. The build replaces its output directory; reserve `tmp/preview` for generated files. `npm run build` with no `--out` writes into `site/`, which is the live document root on the deployment host.

## Work on the inbox

The Board, comments, feedback, and mix requests use the optional Node service. For API changes, run a local instance in another terminal:

```sh
HOST=127.0.0.1 PORT=8787 DATA_DIR="$(mktemp -d)" KEYS=dev:local-dev-only \
  node inbox-service/server.mjs
```

`curl -fsS http://127.0.0.1:8787/api/health` should return `{"ok":true}`. Use `local-dev-only` when the local site prompts you for a passcode. Never use a production passcode for local testing.

To test the inbox in the browser, stop the Python preview and run [Caddy](https://caddyserver.com/docs/install) with this config instead. That keeps `/api/` and the static site on the same origin:

```sh
caddy run --config /dev/stdin --adapter caddyfile <<'CADDY'
http://127.0.0.1:8000 {
    handle /api/* {
        reverse_proxy 127.0.0.1:8787
    }
    handle {
        root * ./tmp/preview
        file_server
    }
}
CADDY
```

## Where things live

| Path | Purpose |
| --- | --- |
| `catalog-ui/` | Shell, switcher, grid, style details and inbox UI |
| `template/` | The three showcase pages and the [style contract](template/CONTRACT.md) |
| `styles/` | Style metadata, CSS, JavaScript, variants, covers and design notes |
| `sources/` | Reference metadata (`source.json`) and measured extractions (`extraction/`). Capture media and private notes stay off GitHub |
| `scripts/` | Build, source ingest, cover generation and review |
| `inbox-service/` | Optional inbox API |

See the [PR checklist](CONTRIBUTING.md) or [Linux WebGPU setup](docs/webgpu.md) when needed. The repository is public; capture media and the private `notes.json` stay on the owner's machine and are ignored by Git. Never commit it, and do not assume its assets share a license with the code.
