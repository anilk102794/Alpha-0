# RedrMyCollege

A static, mobile-friendly course library.

## Deploy

This project does not require a build step, package installation, or environment variables.

1. Download and extract the deploy ZIP.
2. Upload the **contents** of the extracted folder to any static website host.
3. Make sure `index.html` remains at the published site root.

Keep the `data/` folder alongside `index.html`; the app loads batch, video, and PDF JSON files from it. Do not upload only the HTML file.

## Project files

- `index.html` — site entry point
- `app.js` — navigation, search, player, favourites, and watched progress
- `style.css` — responsive layout and styles
- `favicon.svg` — site icon
- `data/batches.json` — batch catalogue
- `data/videos/` — lecture records for each batch
- `data/pdfs/` — study material records for each batch

The original captured source and MHT archive are retained in the GitHub repository for reference, but are not required to deploy the site.
