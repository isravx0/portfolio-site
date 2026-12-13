# ISRAA.OS — Portfolio

Clean static frontend based on the approved V6 design. No framework, bundler or runtime dependency is required. The root `index.html` is the single entry point; the five views use hash routing so direct links work with GitHub Pages.

## Run locally

From this directory, open with VS Code Live Server, or run:

```sh
python -m http.server 8000
```

Open http://localhost:8000. Use a local HTTP server (ES modules are not reliably supported via `file://`).

## Structure

- `index.html`: semantic markup for Home, About, Projects, Blog and Contact.
- `assets/css/`: styles by feature, loaded in deliberate cascade order by `main.css`.
- `assets/js/main.js`: application entry point.
- `assets/js/core/`: DOM helpers, motion preferences and hash router.
- `assets/js/data/`: named project records and separate local artwork templates.
- `assets/js/components/`: reusable project rendering.
- `assets/js/features/`: carousel, inventory, skills, blog and desktop window management.
- `assets/js/features/mini-apps/`: individual workout, garden, task, budget and terminal demos.
- `tests/`: dependency-free automated checks, using the Node.js test runner.
- `assets/images/profile/`: approved portrait, extracted from the original embedded image without recompression.

## Automated checks

With Node.js 20+ installed, run `npm test` from the project directory. No `npm install` is needed. The checks cover the project catalog, HTML escaping, garden movement, local assets, form configuration and module syntax/import paths.

Seven tests passed in the refactor environment. Browser navigation was blocked by the environment, so visual and full interaction checks still need to be done in Live Server.

## Maintenance

Add projects in `assets/js/data/projects.js` and corresponding artwork in `project-art.js`. Update static page copy in `index.html`; each view is identified by its section ID. Edit the appropriate feature stylesheet or JS module. The project thumbnail uses `.garden-preview` and the playable grid uses `.garden-board` so their styles do not conflict. Keep the stylesheet import order intact to preserve the original appearance. Mini apps are illustrative demos, not production applications. Blog entries are draft ideas.

## Contact

The existing Formspree POST action and original name, email, subject, message and `_subject` fields are preserved. No mailto fallback, private credentials or new email service. Test delivery yourself before deploying; no real submission was made during refactoring.

## Deploy to the existing repository

Create a redesign branch first. Copy `index.html`, `assets/`, `tests/`, `package.json`, `.editorconfig` and this README into the existing repository root (merge README content if needed). Keep `CNAME`, existing project pages, images and deployment configuration. Do not copy the older `portfolio-os-*` files; the new entry point no longer references them. Existing localization and individual project detail pages have not been integrated into the new design. Review those separately before replacing the live website. No changes were pushed to GitHub.

