# NIFES Conference Centre website

A standalone React + Vite application for the NIFES Conference Centre, kept in its own directory so it can be developed, built and deployed independently of the national NIFES website in the repository root.

## Source of truth

The official site used for this migration is:

**https://conferencecentre.nifes.org.ng/**

The request also mentioned `https://conferencecenter.nifes.org.ng/`. At audit time that hostname did **not resolve** (`NXDOMAIN`). The published site uses the British spelling, **conferencecentre**, and that is the host used throughout this application and its documentation. See [`docs/WEBSITE-AUDIT.md`](docs/WEBSITE-AUDIT.md) and [`docs/MIGRATION-REPORT.md`](docs/MIGRATION-REPORT.md).

The source is a WordPress/Pagelayer project microsite with three public pages: Home, Project Page and Donate. It does not publish accommodation, facilities, events, booking or reservation pages. The redesign therefore preserves the actual content and workflows instead of inventing a hotel or venue-booking product. Full evidence is recorded in the audit.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Run locally

```bash
cd conference-centre
npm install
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`.

## Build and verify

```bash
npm run build   # production build + pre-render + sitemap generation
npm run check   # build + route/link/asset/metadata smoke checks
npm run preview # serve the generated dist/ locally
```

The production output is written to `conference-centre/dist/`.

`npm run build` runs Vite and then `scripts/prerender.mjs`, which:

- pre-renders every canonical route, including the branded 404 page;
- writes route-specific titles, descriptions, canonical URLs and Open Graph/Twitter metadata;
- generates `sitemap.xml`;
- preserves legacy URLs as aliases.

`scripts/smoke-check.mjs` verifies canonical routes, legacy aliases, rendered HTML, local links and media references.

## Project structure

```text
conference-centre/
├── index.html
├── public/
│   ├── assets/
│   │   ├── brand/
│   │   └── images/
│   │       ├── construction/
│   │       ├── hero/
│   │       ├── people/
│   │       ├── renders/
│   │       ├── video/
│   │       └── vision/
│   ├── .htaccess
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── scripts/
│   ├── prerender.mjs
│   └── smoke-check.mjs
├── src/
│   ├── components/
│   │   ├── layout.jsx
│   │   └── ui.jsx
│   ├── pages/
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
├── docs/
│   ├── WEBSITE-AUDIT.md
│   ├── MEDIA-INVENTORY.md
│   └── MIGRATION-REPORT.md
└── package.json
```

The application deliberately does not import page components from the national site. It has its own routes, content data, components, assets, build and deployment output. It follows the same editorial design language and uses the same font families so the two properties still feel related.

## Content and integrations

- Content, navigation, gallery data, team information and route metadata live in [`src/data.js`](src/data.js).
- Online giving uses the four Flutterwave links published on the official Donate page. They are external links opened in a new tab; there is no payment backend in this app.
- Direct bank details are the official NIFES Fidelity Bank account details and include a copy-to-clipboard action.
- The two films are embedded from the official NIFES National YouTube channel using privacy-enhanced `youtube-nocookie.com` embeds. No third-party video is rehosted.
- The contact section uses the official email address, phone number, office address and Google Maps location.
- The official site has no booking form, reservation engine, availability calendar or booking partner. The Contact page states this explicitly and directs enquiries to the published phone and email contacts.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/about/` | About the Centre, vision, mission, story and team |
| `/project/` | Project overview, construction gallery and masterplan |
| `/gallery/` | Filterable gallery with lightbox |
| `/videos/` | Both official films |
| `/donate/` | Flutterwave giving and bank transfer details |
| `/contact/` | Contact details, map and enquiry information |
| `/404.html` | Branded not-found page |

Legacy aliases: `/home/`, `/home/donate/`, `/project`, `/donate`, `/contact`, `/the-centre/`.

The original WordPress starter post at `/2021/09/06/hello-world/` is redirected to `/` by `public/.htaccess`.

## Deployment

Deploy the contents of `dist/` to the Conference Centre subdomain. The included `.htaccess`:

- serves the branded `404.html` for unknown paths;
- redirects the old WordPress starter-post URL;
- sets long-lived cache headers for images and short-lived cache headers for CSS/JS.

If the target host is not Apache, configure equivalent SPA/static 404 handling so that unknown paths return `dist/404.html`.

## Documentation

- [`docs/WEBSITE-AUDIT.md`](docs/WEBSITE-AUDIT.md) — complete audit of the official site, page-by-page content, links, media and functionality.
- [`docs/MEDIA-INVENTORY.md`](docs/MEDIA-INVENTORY.md) — original media-to-local-asset mapping and video inventory.
- [`docs/MIGRATION-REPORT.md`](docs/MIGRATION-REPORT.md) — what was migrated, what was unavailable, exclusions, redirects and verification results.
