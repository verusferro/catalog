# Contributing

1. Get collaborator access, then create a branch from `main` and follow the [local setup](README.md#run-locally). Use `--out` when previewing; a PR should not deploy anything.
2. Keep each PR focused. For style changes, follow the [template contract](template/CONTRACT.md) and use an existing `style.yaml` as the starting point. Include CSS, `DESIGN.md`, updated coverage, and a source ID for claims based on a reference. Changes to shared markup or tokens should update the contract in the same PR. The [style workflow](.omp/skills/style-extract/SKILL.md) covers capture and visual review.
3. Run `npm run check`. For visual changes, check Home, App, and Specimen at desktop and phone widths, including reduced motion where relevant. Include screenshots or a short clip that shows any changed animation or interaction. For inbox changes, use [a local inbox](README.md#work-on-the-inbox) and describe which read and write flows you exercised.
4. Open the PR against `main`. Include what changed, why, and the checks you ran. Use a Conventional Commit subject (for example, `fix(template): keep keyboard focus in the style menu`). The build check also runs on GitHub.

Do not commit `node_modules/`, `site/`, `tmp/`, `inbox/`, passcodes, or local environment files. Keep attribution and license notices with assets, and do not add reference media you are not allowed to share with collaborators. The repository does not include production credentials, and merging a PR does not automatically deploy it.
