# Website

- `site/` in this folder is published at https://catalog.verusferro.com (static files only, served by nginx).
- To deploy, put the built files there (`site/index.html` is the home page). Changes are live immediately: no restart, no deploy command.
- That folder is the only public place you can publish to. Symlinks and dotfiles inside it are not served.
- Keep sources and build tooling outside `site/`; only build output goes in it.
