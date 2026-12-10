# Conference Centre migration report

Date: 2026-12-10

## 1. Executive summary

The official site at `https://conferencecentre.nifes.org.ng/` is a three-page WordPress/Pagelayer project and fundraising microsite. It was fully audited, and all meaningful public content was migrated into the independent `conference-centre/` React/Vite application.

The new application:

- redesigns every published page: Home, Project Page and Donate;
- adds derived About, Gallery, Videos and Contact views without inventing new organisational facts;
- preserves all 28 unique published photographs/renders (14 renders and site plans, 13 construction photographs, one team photograph);
- preserves the vision/mission icons and official NIFES logo;
- preserves both official YouTube films as embeds;
- preserves all four Flutterwave giving links and the NIFES Fidelity Bank account details;
- preserves the office address, phone, email and Google Maps location;
- provides a responsive navigation system, gallery lightbox, video presentation, donation tabs and contact actions;
- pre-renders every route and generates SEO metadata and a sitemap;
- keeps the national NIFES application independent and buildable.

## 2. Original website coverage

| Original item | Migrated? | Where |
| --- | --- | --- |
| Homepage hero and giving copy | Yes | `/` hero |
| Vision statement and icon | Yes | `/`, `/about/` |
| Mission statement and icon | Yes | `/`, `/about/` |
| NIFES story (55 years, 30,000 students, associates) | Yes | `/`, `/about/` |
| Conference Centre project description and ₦5 billion goal | Yes | `/`, `/about/`, `/project/`, `/donate/` |
| 14 renders/site plans | Yes | `/gallery/`, `/`, `/project/`, `/about/` |
| 13 construction photographs | Yes | `/project/`, `/gallery/` |
| Film 1: NIFES Conference Center Development | Yes | `/videos/`, `/` |
| Film 2: The #5 Billion Project | Yes | `/videos/`, `/` |
| Faithfulness Ibrahim profile, expertise and qualities | Yes | `/about/`, `/` |
| Four Flutterwave payment links | Yes | `/donate/` |
| Bank name, account name and account number | Yes | `/donate/` |
| Google Maps location | Yes | `/`, `/contact/` |
| Office address, phone and email | Yes | Footer, `/contact/`, `/donate/` |
| Home, Project Page and Donate navigation | Yes | Header, mobile drawer, footer |
| WordPress starter post | No, intentional | Redirected to `/`; it contains no NIFES content |
| WordPress feeds, REST API, admin and sitemap infrastructure | No, intentional | Not user-facing pages; replaced by static sitemap/robots |

## 3. Hostname correction

The brief named `https://conferencecenter.nifes.org.ng/`. DNS resolution failed for that hostname during the audit. The actual live host is:

**https://conferencecentre.nifes.org.ng/**

All source URLs, canonical URLs and documentation use the live British-spelling host. This is not an omission; using the American-spelling hostname would have produced broken links.

## 4. Inaccessible, unavailable or excluded resources

| Resource | Decision | Reason |
| --- | --- | --- |
| `conferencecenter.nifes.org.ng` | Not used | NXDOMAIN / no DNS record |
| `2021/09/header-bg.jpg` | Not migrated | 1920 × 1455 placeholder image containing only the dimensions, not a photograph |
| `2021/09/counter-bg.jpg` | Not migrated | 1920 × 1280 placeholder image containing only the dimensions, not a photograph |
| `2024/05/2.png`, `2024/05/3.png` | Not migrated | Blank 355-byte placeholders |
| `2024/05/1.png` | Not separately exported | Purple-tinted background derivative of the published `B.jpg`; the source render is preserved as `ground-02` |
| WordPress media-library items not referenced by published pages | Not migrated | 66 unreferenced legacy uploads; not part of the public website. Examples and the full published inventory are in `MEDIA-INVENTORY.md` |
| `/2021/09/06/hello-world/` | Redirected to `/` | WordPress starter post; contains only “Welcome to WordPress” placeholder text |
| WordPress feeds (`/feed/`, `/comments/feed/`) | Not reproduced | Technical feeds, not pages; no content unique to the public site |
| WordPress REST API and admin endpoints | Not reproduced | CMS infrastructure, not public pages |
| Accommodation, facilities, event-space and booking content | Not added | These sections do not exist on the official site; adding them would invent information |
| Downloadable PDFs/brochures | None found | No links to documents on any published page |
| Public contact/booking form | None found | No form exists; phone and email are the published enquiry routes |

## 5. File and route migration

### Routes

| Original | New canonical | Redirect/alias behaviour |
| --- | --- | --- |
| `/` | `/` | None needed |
| `/project/` | `/project/` | `/project` also resolves to the same page |
| `/home/donate/` | `/donate/` | Both URLs render the giving page; `/donate/` is the preferred canonical URL |
| `/donate/` | `/donate/` | Original short link resolves through the app |
| `/home/` | `/` | Alias renders the homepage |
| `/the-centre/` | `/about/` | Added friendly alias for the redesigned About page |
| `/contact` | `/contact/` | Added alias |
| `/2021/09/06/hello-world/` | `/` | 301 redirect in `public/.htaccess` |

The source `/donate/` redirects to `/home/donate/`; the redesign keeps both URLs useful while choosing `/donate/` as the canonical giving page.

### Assets

The local asset tree is:

```text
public/assets/
├── brand/nifes-logo.png
└── images/
    ├── construction/progress-01..13 (700, 1400)
    ├── hero/masterplan (1200, 1920)
    ├── people/faithfulness-ibrahim (450, 900)
    ├── renders/aerial-01..03 (800, 1600)
    ├── renders/ground-01..10 (800, 1600)
    ├── video/*.webp
    └── vision/vision-mark-240.webp, mission-mark-240.webp
```

Every published image has responsive `src`/`srcSet` candidates. The build smoke check confirms that all 95 image candidate URLs exist.

## 6. Functional preservation

- **Giving:** Four Flutterwave links are preserved exactly and open in a new tab. The bank tab shows the exact account number, account name and bank. The redesign adds copy-to-clipboard and an email contact action; it does not create a payment backend.
- **Videos:** Both YouTube IDs are preserved and embedded through `youtube-nocookie.com`. The original watch links remain available.
- **Map:** The official Kwali Google Maps embed is preserved on the homepage and Contact page, with a direct Google Maps link.
- **Navigation:** The original three destinations are preserved; the redesigned navigation adds the derived sections and a direct giving CTA.
- **Contact:** Published phone and email are now actionable links. No contact form or booking workflow was invented.
- **Team:** The NCCD Desk Officer profile and both expertise/quality lists are preserved.
- **Construction evidence:** All 13 project photographs remain, in the original project order.
- **Renders:** All 14 published renders/site plans remain, with categories for masterplan/renders and construction.

## 7. Content-integrity decisions

The official site does not describe accommodation types, room rates, amenities, hall capacities, services, event spaces or a booking process. The redesign does not fabricate them. Instead:

- the Contact page explicitly states that the official site publishes no online booking service;
- the homepage presents the actual project/fundraising purpose;
- the giving and contact routes remain prominent;
- the copy remains anchored to the published vision, mission, project and team statements.

## 8. Verification performed

- `npm run check` in `conference-centre` passes:
  - 7 canonical routes;
  - 6 legacy aliases;
  - 11 rendered HTML files including the branded 404;
  - 28 gallery images;
  - 2 videos;
  - no broken local links or assets.
- All responsive image candidates were verified to exist (95 candidate URLs).
- Browser QA covered desktop, tablet and mobile widths, including 320 px and 390 px.
- Mobile navigation, Escape handling and focus behaviour were tested.
- Gallery filtering and lightbox next/previous/Escape were tested.
- Donation tabs and `#online` / `#bank` deep links were tested.
- The map embed and both YouTube embeds were tested.
- Canonical URLs, `og:title`, `theme-color`, `robots.txt`, `sitemap.xml`, `site.webmanifest` and `404.html` were verified in `dist/`.
- The root NIFES national build still passes independently.

## 9. Build and deployment

See [`README.md`](../README.md). In short:

```bash
cd conference-centre
npm install
npm run check
npm run preview
```

Deploy `dist/` to the Conference Centre subdomain. The bundled `.htaccess` handles the branded 404 and the legacy starter-post redirect.
