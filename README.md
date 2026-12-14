# Nophar Shalom, portfolio

A plain HTML/CSS/JS site with no build step, ready for GitHub Pages.

## Edit content
- **Projects** (home records, case-study list, project pages): `js/projects.js`. The first 5 show on the home page.
- **Case study template**: `project.html` (every project uses it, filled in from `?p=slug`).
- **About**: `about.html`. Skills list: `js/about.js`.
- **Other work wall**: `other-works.html`. Swap each `<div class="ph">` placeholder for `<img src="assets/your-image.jpg" alt="...">`.
- **Look and feel**: `css/style.css` (colours at the top).

## Preview locally
    python -m http.server 8417
then open http://localhost:8417

## Publish on GitHub Pages
1. Create a repo (e.g. `nopharshalom.github.io` for a root URL).
2. Upload everything in this folder.
3. Settings → Pages → Deploy from branch → `main` / root.
