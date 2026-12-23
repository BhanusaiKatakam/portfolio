# Bhanusai Katakam — Portfolio

One portfolio, three ways to read it.

| Mode | What it is | Link |
| --- | --- | --- |
| **Overview** (default) | Clean two-column résumé site — what everyone lands on | `/` |
| **Developer** | The portfolio as an API explorer with JSON responses and a working terminal | `/?mode=developer` |
| **Creative** | Big type, before/after charts, a horizontal project reel | `/?mode=creative` |

Switch with the control in the top-right corner, or press `1`, `2`, `3`.

## Run locally

No build step and no dependencies. Open `index.html`, or serve the folder:

```sh
python3 -m http.server 4173
# http://localhost:4173
```

## Edit content

All content lives in [`js/data.js`](js/data.js). Every mode renders from that one object, so a change there updates all three views.

Two optional fields are empty by default:

- `github` — set to your profile URL and a GitHub link appears in every mode.
- `resumeUrl` — drop a PDF at `assets/resume.pdf`, set this to `"assets/resume.pdf"`, and a download link appears. The PDF is not committed by default because it contains a phone number.

## Structure

```
index.html            shell + mode switcher
js/data.js            all content
js/app.js             mode switching, deep links, keyboard shortcuts
js/modes/default.js   Overview renderer
js/modes/developer.js Developer renderer (API explorer + terminal)
js/modes/creative.js  Creative renderer
css/base.css          reset + switcher
css/<mode>.css        styles scoped to each mode
```

To add a mode: write `js/modes/<name>.js` that registers `window.PortfolioModes.<name> = function (root, data, api) { … }` (return a cleanup function), add a stylesheet scoped to `html[data-mode="<name>"]`, then add the name to `MODES` in `js/app.js` and a button in `index.html`.

## Deploy to GitHub Pages

```sh
git remote add origin git@github.com:<you>/<repo>.git
git push -u origin main
```

Then in the repository: **Settings → Pages → Deploy from a branch → `main` / root**.
