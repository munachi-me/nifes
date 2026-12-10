# NIFES national website redesign

A responsive, content-led redesign of the Nigeria Fellowship of Evangelical Students national website, built with React and Vite. The site uses a small set of reusable page and editorial components, local design tokens, authentic NIFES imagery and data-driven directories.

## Run locally

```bash
npm install
npm run dev
```

Create a pre-rendered production bundle and run the route/link/asset smoke checks with:

```bash
npm run check
npm run preview
```

`npm run build` builds the client bundle, pre-renders canonical pages and legacy aliases as static HTML, and generates the sitemap.

## Project notes

- The repository contained only a short README at project start; no application stack, CMS integration or backend was present.
- The existing public NIFES website is WordPress. The redesign is a front-end implementation with editable content in `src/data.js`; a Vite build pre-renders route HTML for search/social crawlers, but it does not replace or connect to the live WordPress CMS.
- Internal legacy URLs are retained in the client-side route map. Apache rewrite guidance is included in `public/.htaccess`; another static host should be configured to serve `index.html` for these paths. Vite’s dev/preview servers already provide SPA fallback.
- The contact form validates in the browser and opens a pre-addressed email draft. It does not store or transmit form data. A production submission flow requires an approved NIFES backend or form provider.
- Some source information is outdated, incomplete or inconsistent. Review `docs/website-audit.md` and `docs/content-confirmation.md` before publishing the redesign to the official domain.
- Original and redesigned page inventories, asset provenance and the design reference analysis are documented under `docs/`.
