# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

Bhanusai Katakam's personal portfolio: a static site with three viewing modes that all render the same content.

- Live: https://bhanusai.dev (apex redirects to `www.bhanusai.dev`)
- Hosting: Vercel project `portfolio`, connected to `BhanusaiKatakam/portfolio`. **Every push to `main` deploys to production** — there is no staging branch.

## Hard constraints

- **No framework, no build step, no dependencies.** Plain HTML, CSS and classic `<script>` tags. Do not add a bundler, package.json, npm packages, TypeScript or ES modules. The site must keep working when `index.html` is opened straight from disk (`file://`), which is why scripts are not modules.
- **Content lives only in `js/data.js`.** Renderers must read from `window.PORTFOLIO`; never hardcode résumé facts (numbers, dates, titles, bullets) inside a mode file. A content change should be a one-file edit that shows up in all three modes.
- **Every fact must trace to the résumé** (`assets/Bhanusai_Katakam_Resume.pdf`). Do not invent metrics, employers, dates, projects or skills, and do not round or embellish the existing numbers. Wording that is not from the résumé (headline, section titles, the third "About" paragraph, contact line) is editorial copy — keep it clearly non-factual.
- **Overview is the default for every visitor.** A mode only changes through the switcher, the `1`/`2`/`3` keys, or a `?mode=` link. Do not persist a mode beyond the session.

## Layout

```
index.html              shell, mode switcher markup, script/style tags
js/data.js              window.PORTFOLIO — all content
js/app.js               mode switching, ?mode= deep links, sessionStorage, key shortcuts
js/modes/default.js     Overview: hero, bento results grid, career track, project cards
js/modes/developer.js   Developer: API explorer, JSON highlighter, terminal
js/modes/creative.js    Creative: big type, before/after bars, project reel
css/base.css            reset + mode switcher (styled per mode)
css/default.css         Overview styles
css/developer.css       Developer styles
css/creative.css        Creative styles
assets/                 favicon, résumé PDF
```

## How modes work

- Each mode file registers `window.PortfolioModes.<name> = function (root, data, api) { ... }`. It fills `root` with HTML and **returns a cleanup function** that removes every listener, observer and timer it created. `app.js` calls that cleanup before rendering the next mode — leaking a global listener will break other modes.
- `app.js` sets `data-mode` on `<html>`. All mode CSS is scoped under `html[data-mode="<name>"]`, and class names are prefixed per mode: `d-` Overview, `v-` Developer, `c-` Creative. Keep new classes inside their mode's prefix so styles cannot collide.
- `api` gives modes `setMode(name)` and `reducedMotion()`. Any element with `data-goto-mode="<name>"` switches mode on click (handled globally in `app.js`).
- All text from `data.js` goes through the local `esc()` helper before being put in an HTML string.

To add a mode: create `js/modes/<name>.js` and `css/<name>.css`, add both tags to `index.html`, add the name to `MODES` and `THEME` in `js/app.js`, add a switcher button in `index.html`, and style the switcher for it in `css/base.css`.

## Conventions

- JavaScript is ES5-flavoured inside IIFEs (`var`, function expressions, string concatenation) to match the existing files. Stay consistent rather than mixing styles.
- Optional data fields hide their UI when empty: `github` and `resumeUrl` are checked before rendering links. Follow that pattern for any new optional field.
- The résumé download must stay available in all three modes (Overview buttons, Developer sidebar entry and `resume` terminal command, Creative hero and closing section).
- Respect `prefers-reduced-motion`: animations are disabled in CSS and timers are skipped via `api.reducedMotion()`.
- Overview supports light and dark via `prefers-color-scheme`; use the CSS variables (`--bg`, `--card`, `--ink`, `--muted`, `--line`, `--accent`) instead of literal colours. Overview also scales up with `zoom` at 1800px and 2300px viewports — check wide screens after layout changes.
- The mode switcher is `position: fixed` top-right (top-centre under 560px). Leave clear space for it at the top of every mode.
- The architecture diagram in `data.js` is box-drawing ASCII; every line must keep its exact column widths or the boxes break.

## Run and verify

```sh
python3 -m http.server 4173     # then open http://localhost:4173
for f in js/*.js js/modes/*.js; do node --check "$f"; done
```

There are no automated tests. After any change, load the page in a browser and check, with no console errors:

1. All three modes: `/`, `/?mode=developer`, `/?mode=creative`, plus switching between them.
2. A phone-width viewport (around 390–500px) and a wide one, with no horizontal overflow.
3. In Developer mode, the terminal: `help`, `ls`, `curl /v1/projects`, `resume`.
4. The résumé link resolves (`assets/Bhanusai_Katakam_Resume.pdf` returns 200).

## Git and deploy

- Commit only when asked. Pushing to `main` publishes to bhanusai.dev immediately, so verify locally first and confirm before pushing.
- The repository is public. The résumé PDF in `assets/` contains a phone number; the phone number is deliberately **not** rendered anywhere in the site's HTML — keep it that way unless asked.
- To update the résumé, replace the PDF at the same path (or update `resumeUrl` / `resumeFile` in `js/data.js`) and update `data.js` so the site matches the new document.
