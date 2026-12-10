# QA report — NIFES website redesign

- **Build environment:** Node.js 22 / Vite 7 / React 19
- **QA date:** 10 December 2026
- **Branch:** `arena/1c155d55-nifes`

## Automated and browser checks run

| Check | Result | Notes |
|---|---|---|
| `npm install --no-audit --no-fund` | Pass | Dependencies resolved; lockfile generated. |
| `npm run check` | Pass | Production bundle built, 69 canonical/legacy route variants pre-rendered and sitemap generated; the strengthened smoke checker passed. |
| Canonical route and metadata checks | Pass | 55 canonical route files verified, each with a `<main>` landmark, title and correct canonical URL. The sitemap includes every canonical page, all 19 article slugs and five event detail routes. |
| Local source asset references | Pass | All 13 local `/assets/...` references found in app/data/index source files exist. |
| Rendered-link crawl | Pass | All 69 pre-rendered HTML files checked; each local `href`/`src` resolves to an emitted page or asset. |
| Editorial dataset checks | Pass | The 19 article slugs and five event slugs are unique. The NACF directory contains 78 source rows, with search and area filter controls. |
| Chromium route and responsive audit | Pass | Headless Chromium loaded all 55 canonical routes at 14 viewport widths (320–1440 px; 770 route/viewport checks total). No route errors, horizontal overflow or broken eager same-origin images were found. |
| Representative visual review | Pass | Reviewed rendered screenshots of the home page at 320, 390, 768, 1024 and 1440 px; also reviewed the NACF, Contact and National Links layouts at desktop/mobile sizes. The mobile Contact and National Links layouts were corrected after the first responsive audit exposed column overflow. |
| Navigation behavior | Pass | Verified desktop dropdown expansion and mobile menu open/close, initial focus, reverse-tab wrap, Escape close and focus restoration to the menu toggle. No application runtime errors were observed. |

`npm run check` is the recommended repeatable build, route, metadata, sitemap and local-link QA command. The browser/viewport pass was a separate Chromium-based visual audit.

## Implemented checks and safeguards

- Shared responsive desktop/mobile navigation, keyboard Escape close, skip link, semantic main landmarks and native disclosure elements.
- Form fields have visible labels, required state and built-in browser validation. The contact form does **not** submit to or store data on a server; it prepares a `mailto:` draft only.
- Contact copy states clearly that no submission backend is present.
- Reduced-motion preference is respected; images use native lazy loading except the primary hero assets.
- Internal links, route map and SEO metadata are pre-rendered at build time; sitemap and robots files are emitted to the built site.
- Event, governance, leadership, NACF and legal pages carry explicit caveats where the public source is stale or conflicting.
- The old forum is not imported because the public source contained spam and unmoderated adult-content posts.
- No fake upcoming event date, invented statistics, bios, office details or bank account numbers are published.

## Not verified in this environment

- Browser QA used one headless Chromium engine. Full testing in actual mobile/tablet/desktop browsers and with screen readers is still required; this is not a WCAG audit or cross-browser certification.
- Current office hours/addresses, leaders, event dates, centre contacts, donation destinations, app links and policy statements require NIFES confirmation; see `docs/content-confirmation.md`.
- Third-party media URLs (including NIFES updates audio, YouTube and article images) were not exhaustively availability-tested. Several official `nifes.org.ng` image requests returned `ERR_CONNECTION_CLOSED` inside the restricted sandbox, so live availability must be checked from staging or a normal browser. Local images used for the representative visual checks loaded successfully.
- Image licensing and permission to reuse portraits and event photos should be confirmed. `docs/asset-catalogue.csv` records provenance confidence and which source URLs still need confirmation.
- A production form backend/provider, live WordPress/CMS connection, redirect strategy, analytics consent, deployment origin and CDN/image pipeline are outside the current repository scope and need an agreed owner.

## Launch gate

Do not replace the live NIFES site until the national office has approved the content-confirmation list, image rights, legal copy, current directory records and contact submission pathway, and staging has completed cross-browser and assistive-technology checks.
