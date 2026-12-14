# Pinpoint

An interactive Pinterest concept by Sasha Khajanchi. Visitors explore sample boards, vote on pins and see a group decision. Votes are simulated in the browser. No backend or build step is required.

## Site files

- `index.html` is the root entry page and uses assets in `docs/`.
- `docs/index.html` contains the page, sharing metadata and résumé dialog.
- `docs/styles.css` controls layout, responsive styles and animations.
- `docs/app.js` contains the sample data, walkthrough and voting logic.
- `docs/photos/` and `docs/resume.png` are public assets. Keep paths relative so they work under /pinpoint/.

## Preview

Open index.html in a browser. Inter Tight loads from Google Fonts.

## GitHub Pages

Push main to GitHub. In Settings → Pages, choose Deploy from a branch, select main and / (root), then save. The /docs folder is also a valid publishing source. Subsequent pushes to main update the site.

Expected URL https://sashakhajanchi.github.io/pinpoint/

Both entry pages show the full site directly. When editing page markup, update both index.html files and retain the base tag in the root entry.
