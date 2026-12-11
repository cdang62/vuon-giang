# Vườn Giang website

Tropical fruit trees from our home nursery, shipped to all 50 states.

## Run it on your computer

Requires Node.js 20 or newer.

```
npm install
npm run dev
```

Open http://localhost:5173.

## Edit the trees, prices and contact details

- Trees, prices, sizes, card descriptions and the order email: `src/data.js`
- Tree drawings on the cards: `src/illustrations.js`
- Varieties on a tree's detail page (for example guava): the `varieties` list of that tree in `src/data.js`. A featured tree with a `slug` and `varieties` gets a clickable card that opens `tree.html?t=<slug>`.
- Page text in English and Vietnamese: `src/i18n.js`
- Phone number and page structure: `index.html`
- Colors and layout: `src/styles.css`

## Publish

Every push to the `main` branch builds the site and publishes it with GitHub Pages
(`.github/workflows/deploy.yml`).

One-time setup on GitHub: open the repository's **Settings → Pages** and set
**Source** to **GitHub Actions**.

The site will be at `https://<your-username>.github.io/<repository-name>/`.
