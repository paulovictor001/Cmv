# AGENTS.md

Static HTML/CSS academic prototype ("Mevo Pacientes"). No Node project, no build tool, no CI, no tests.

## Working with the repo

- No `package.json`, `node_modules`, linter, test runner, typecheck, or dev server. Do not run `npm install`, `npm test`, lint, or typecheck — nothing exists to run.
- Open pages directly in a browser (or any static server). Entry point: `pages/atestado-medico.html` — the only populated page.
- `src/index.html` and `pages/prescricao.html` are empty (0-byte placeholders). Do not treat them as real pages.
- Styles: `src/styles.css`, linked from `pages/atestado-medico.html` via `../src/styles.css`. Edits here affect that page.
- Scripts: `src/scripts.js` (nav, cookie modal, tabs, accordion, demo download, hamburger menu) exists but is **not linked** from any HTML page, so its interactions are inactive until a `<script src="../src/scripts.js">` tag is added.
- Fonts load from Google Fonts — network required for correct typography.
- Content language is Portuguese (`lang="pt-br"`). Demo downloads show a fictional-document disclaimer (no medical validity).

## Verification

- No test suite, lint, or typecheck. Verify manually by opening the HTML in a browser.

## Git

- Single local commit (`feat:página de atestado`) on `main`; no remote configured. Nothing to fetch, push, or deploy. Working tree is clean.
