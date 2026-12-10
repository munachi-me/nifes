# Official Conference Centre website audit

Audit date: 2026-12-10

## 1. Source and hostname

The official Conference Centre site audited for this redesign is:

**https://conferencecentre.nifes.org.ng/**

The brief also gave `https://conferencecenter.nifes.org.ng/` (American spelling). That hostname returned `curl: (6) Could not resolve host` and had no DNS record during the audit. The hostname with the British spelling, `conferencecentre.nifes.org.ng`, is the live site and is the source used here.

This distinction is recorded because publishing links to the non-resolving hostname would create broken navigation. The live host is used in `src/data.js` and in the generated canonical URLs, sitemap and metadata.

## 2. Platform and discovery method

The site is WordPress with the Pagelayer page builder, hosted on Apache. Discovery used:

- the public page HTML;
- the WordPress REST API (`/wp-json/wp/v2/pages`, `/wp-json/wp/v2/posts`, `/wp-json/wp/v2/media`);
- the WordPress sitemap index (`/wp-sitemap.xml`) and page/post sitemaps;
- the public `robots.txt`;
- browser inspection of the rendered navigation, carousels, videos, map and footer.

The site has no dropdown menus, search, login, account area or public forms. Its only interactive content is carousel/lightbox-style browsing, two YouTube embeds, four external giving links, a Google Maps embed and the bank details.

## 3. Page inventory

| # | Original URL | WordPress title / browser title | Purpose | Redesigned route |
| --- | --- | --- | --- | --- |
| 1 | `/` | `Home` / `Conference Centre – Land of Promise` | Project introduction, vision and mission, story, renders, films, team, giving CTA and map | `/` |
| 2 | `/project/` | `Project Page` / `Project Page – Conference Centre` | Project overview, auditorium construction update, 13-photo project gallery, masterplan, giving CTA and map | `/project/` |
| 3 | `/home/donate/` | `Donate` / `Donate – Conference Centre` | Giving methods: four Flutterwave options and direct bank transfer | `/donate/` |
| 4 | `/donate/` | Redirects to the Donate page | Short giving URL used from the homepage | `/donate/` (canonical) and `/home/donate/` (legacy alias) |
| 5 | `/home/` | Redirects to the homepage | Legacy WordPress home URL | `/` and `/home/` (alias) |
| 6 | `/2021/09/06/hello-world/` | `Hello world!` | WordPress starter post, indexed in the post sitemap but not linked from the site | Redirect to `/`; not reproduced as page content |

The page sitemap contains exactly the three content pages: `/`, `/project/` and `/home/donate/`. The post sitemap contains only the starter post. There are no other published pages, posts, custom post types with public content, or downloadable documents.

The original footer/navigation has three items: **Home**, **Project Page** and **Donate**. The redesign keeps those destinations and adds About, Gallery, Videos and Contact as clearly derived views of the same published content.

## 4. Page-by-page content audit

### 4.1 Homepage — `/`

Browser title: `Conference Centre – Land of Promise`

Navigation: Home, Project Page, Donate.

**Hero**

- `NIFES Land of Promise`
- `CONFERENCE CENTRE`
- `we are calling you to be part of this great work by donating towards the NIFES Conference Centre Project as we set out to raise 5billion naira for the total completion of the project.`
- Hero background uses the official masterplan render (`4.jpg`).

**Film 1**

- Title/link: `NIFES Conference Center Development`
- Author: `Nifes National`
- YouTube: `https://www.youtube.com/watch?v=pb6Rc8gBGEo`

**Giving CTA**

- Button: `Donate to NIFES Conference Center`
- Destination: `/donate/` (which redirects to the Donate page)

**Vision**

- `To be a movement of Christ-like students in Nigeria’s tertiary institutions transforming the campus, and society upon graduation.`
- Label: `Our Vision Statement`
- Icon: `mission-png-1121.png` (the gold circular mark used by the site for the vision card)

**Mission**

- `NIFES exists to reach out to students through evangelism and discipleship training, to mobilize them upon graduation to impact the Campus, Church and Society with godly values.`
- Label: `Our Mission Statement`
- Icon: `OIP.jpeg` (the target mark)

**NIFES story**

> NIFES for the past 55 years has been in the business of shaping the destinies of students on campus towards national transformation. With over 30,000 students under the mentorship of Nigeria Fellowship of Evangelical students, the organization run with the vision of producing Christ like students on campus who will change the narrative of the campus, church and society upon graduation. We do this by organizing trainings and conferences geared towards training students to be agent of transformation and with limited resources we have trained numbers of graduates who currently work in Nigeria and in diaspora and we call them associates.

**Conference Centre project**

> NIFES in the bid of delivering the God-given Vision, is building a Conference Centre to train and disciple more students across the nation, with a desire to create a serene environment for training. We have in the past years tirelessly pursue this project, now we are calling you to be part of this great work by donating towards the NIFES Conference Centre Project as we set to raise 5billion naira for the total completion of the project.

The story/project text block has a purple-tinted architectural render background (`1.png`). That image is the same view as `B.jpg`; the untinted `B.jpg` is the version preserved in the gallery.

**Render carousel**

Ten `A.jpg`–`J.jpg` renders and three `.bmp` site-plan renders are presented in a carousel with previous/next controls, pagination dots and a one-second autoplay interval. The published images are preserved in the gallery as the 14 official masterplan/architectural visuals (the hero `4.jpg` plus A–J plus 1–3.bmp).

**Film 2**

- Title/link: `The #5 Billion Project`
- Author: `Nifes National`
- YouTube: `https://www.youtube.com/watch?v=jxaV0mmP0tg`

**Team**

- `Faithfulness Ibrahim - NCCD Desk Officer`
- `Faithfulness Ibrahim is a highly skilled and results-driven marketer with a passion for advancing the kingdom of God. With a strong educational background and extensive experience in marketing strategy, customer engagement, and branded content creation, Faithfulness is a valuable asset to any organization seeking to drive growth and success.`
- `Professional Expertise:`
  - `Marketing Strategy & Execution`
  - `Customer Profiling & Engagement`
  - `Branded Content Creation`
  - `Lead Generation & Business Growth`
- `Personal Qualities:`
  - `Goal-oriented and driven`
  - `Passionate about kingdom advancement`
  - `Excellent communication and interpersonal skills`
  - `Proven ability to work effectively in team environments`
- Photograph: `faithfulness_3-scaled.jpg`

**Location and footer**

- Google Maps embed for `Nigeria Fellowship of Evangelical Student (NIFES) conference center Kwali, Abuja`.
- Office: `No. 22 JD Gomwalk Boulevard GRA, Jos, Plateau State.`
- Phone: `+2348162852239`
- Email: `info@nifes.org.ng`
- The original phone and email are plain text in the footer, not `tel:` or `mailto:` links. The redesign makes them actionable without changing the published details.

### 4.2 Project page — `/project/`

Browser title: `Project Page – Conference Centre`

Navigation: Home, Project Page, Donate.

**Content**

- `Project Overview`
- `Project Update | Auditorium Construction`
- A 13-image project carousel numbered `1` to `13`.
- Google Maps embed for the Kwali site.
- Footer contact details (same office, phone and email as above).
- `Take Action` section with the project giving CTA.

**Project photographs**

The 13 full-size photographs are:

`totebtc_63-scaled.jpg`, `totebtc_64-scaled.jpg`, `totebtc_66-scaled.jpg`, `totebtc_68-scaled.jpg`, `totebtc_69-scaled.jpg`, `totebtc_70-scaled.jpg`, `totebtc_72-scaled.jpg`, `totebtc_73-scaled.jpg`, `totebtc_74-scaled.jpg`, `totebtc_75-scaled.jpg`, `totebtc_76-scaled.jpg`, `totebtc_77-scaled.jpg`, `totebtc_78-scaled.jpg`.

The redesign presents them as the Project update section and in the filterable gallery, with the same count and order.

### 4.3 Donate page — `/home/donate/`

Browser title: `Donate – Conference Centre`

Navigation: Home, Project Page, Donate.

**Content**

- Heading: `Donate`
- Intro: `Give to NIFES Conference Centre today`
- Tabbed giving interface with two parent tabs: `Online Payment` and `Direct Payment Through Bank`.
- Inside `Online Payment`, four frequency tabs:
  1. `One Time Payment` → `https://flutterwave.com/pay/cseivklxn4r7`
  2. `Monthly Payment` → `https://flutterwave.com/pay/ucu7qz0i688h`
  3. `Quarterly Payment` → `https://flutterwave.com/pay/owuftzwhbubx`
  4. `Biannual Payment` → `https://flutterwave.com/pay/zsb5uslt4uzc`
- Each Flutterwave frequency tab ends with a button labelled `Click to give` opening in a new tab.
- Bank details:
  - Account number: `4110033245`
  - Account name: `NIFES`
  - Bank: `Fidelity Bank`
- Google Maps embed for the Kwali site.
- Footer contact details.

The redesign keeps all four Flutterwave destinations, the bank details and the tabbed distinction between online and direct transfer. The four online options are presented together with their original tab titles so the giving rhythm is visible without hiding options behind nested tabs.

### 4.4 WordPress starter post

`/2021/09/06/hello-world/` contains only:

> Welcome to WordPress. This is your first post. Edit or delete it, then start writing!

It is not linked from the public navigation, contains no Conference Centre content, and is a CMS placeholder. It is not reproduced. The old URL is redirected to `/` in `public/.htaccess` so the indexed URL does not become a dead end.

## 5. Functional audit

| Feature | Present on original? | Original behaviour | Redesign |
| --- | --- | --- | --- |
| Main navigation | Yes | Home / Project Page / Donate | Sticky header with The Centre, Project, Gallery, Videos, Contact and a prominent Donate CTA |
| Dropdown menus | No | — | Not needed |
| Mobile navigation | Theme-dependent | Standard WordPress responsive menu | Purpose-built mobile drawer with focus management and Escape support |
| Render carousel | Yes | Autoplaying carousel with prev/next and dots | Gallery grid plus accessible lightbox with prev/next, counter, Escape and focus restoration |
| Project photo carousel | Yes | 13-image carousel, numbered 1–13 | Project gallery and full gallery, same 13 photographs |
| YouTube film 1 | Yes | Iframe embed `pb6Rc8gBGEo` | Privacy-enhanced embed, click/tap to load, link to YouTube |
| YouTube film 2 | Yes | Iframe embed `jxaV0mmP0tg` | Privacy-enhanced embed, click/tap to load, link to YouTube |
| Flutterwave giving | Yes | Four external payment links | All four preserved, opened in a new tab |
| Bank transfer | Yes | Account details only | Details preserved, plus copy-to-clipboard helper and contact link |
| Google Maps | Yes | Embedded map | Embedded map plus “Open in Google Maps” link |
| Contact phone/email | Yes | Plain footer text | `tel:` and `mailto:` actions with published values unchanged |
| Search | No | — | Not added |
| Login/account | No | — | Not added |
| Booking form or booking engine | **No** | — | Not invented |
| Availability calendar | **No** | — | Not invented |
| Accommodation pages/rates | **No** | — | Not invented |
| Facilities/services pages | **No** | — | Not invented |
| Event-space pages/capacities | **No** | — | Not invented |
| Downloadable PDFs/brochures | **No** | — | None to migrate |
| Public contact form | **No** | — | Email/phone enquiry path preserved |
| Newsletter/social feed | **No** | — | Not added |

## 6. Link inventory

### Internal/legacy

- `/`
- `/project/`
- `/home/donate/`
- `/donate/` (redirects to the Donate page)
- `/home/` (redirects to the homepage)
- `/2021/09/06/hello-world/` (WordPress starter post; redirected to `/` in the redesign)

### External

- `https://www.youtube.com/watch?v=pb6Rc8gBGEo`
- `https://www.youtube.com/watch?v=jxaV0mmP0tg`
- `https://flutterwave.com/pay/cseivklxn4r7`
- `https://flutterwave.com/pay/ucu7qz0i688h`
- `https://flutterwave.com/pay/owuftzwhbubx`
- `https://flutterwave.com/pay/zsb5uslt4uzc`
- Google Maps embed URL for the NIFES Conference Centre, Kwali, Abuja
- The NIFES National YouTube channel: `https://www.youtube.com/@nifesnational`
- The national NIFES website: `https://nifes.org.ng/` (used in the “A project of NIFES” link; parent organisation link)
- Social profiles used in the redesign footer: Facebook, X/Twitter and Instagram for NIFES National. These are parent-organisation profiles, not new Conference Centre accounts; the original Conference Centre site did not publish separate social profiles.

## 7. Negative findings: accommodation, facilities and booking

The brief anticipated accommodation, guest rooms, conference halls, meeting rooms, dining, recreation, facilities, services, event spaces, capacities, rates and booking. The published Conference Centre site contains **none of these**. It is a project and fundraising microsite for a Conference Centre still under development.

Consequently the redesign:

- does not add room categories, amenities, capacities, prices or availability;
- does not claim the Centre is open for bookings;
- states on the Contact page that the official site does not publish an online booking service and directs enquiries to the project team;
- keeps the actual action available to visitors: give to the project, watch the films, inspect the renders and construction progress, or contact the NCCD desk at the NIFES national office.

This is a deliberate content-integrity decision, not an omission.

## 8. Media and document summary

- 14 published official render/masterplan visuals (hero `4.jpg`, ten A–J JPGs, three BMP site plans).
- 13 published construction photographs from the Project page.
- One published team photograph.
- Two published vision/mission card icons.
- One published NIFES logo.
- Two YouTube films.
- Zero downloadable PDFs, brochures or office documents.
- Two placeholder CSS images: `header-bg.jpg` (1920 × 1455) and `counter-bg.jpg` (1920 × 1280), both grey images containing only their dimensions.
- Two blank 355-byte PNG placeholders (`2.png`, `3.png`).
- One tinted background derivative (`1.png`) of the published `B.jpg` render.

The full mapping, including the 100-item WordPress media library and the items not referenced by published pages, is in [`MEDIA-INVENTORY.md`](MEDIA-INVENTORY.md). The migration decisions and exclusions are in [`MIGRATION-REPORT.md`](MIGRATION-REPORT.md).

## 9. Redesigned route mapping

| Original content | Redesigned page(s) |
| --- | --- |
| Homepage hero, vision, mission, story, project summary, films, team, map, giving CTA | `/` |
| Homepage vision, mission and story in depth; team profile | `/about/` |
| Project overview and auditorium construction update | `/project/` |
| 13 project photographs | `/project/` and `/gallery/` (Construction progress filter) |
| 14 renders and site plans | `/`, `/project/`, `/gallery/` (Masterplan & renders filter) |
| Both films | `/videos/` and homepage |
| Four Flutterwave links and bank details | `/donate/` |
| Office address, phone, email, map and enquiry route | `/contact/` and footer |
| Legacy `/home/`, `/home/donate/`, `/donate/`, `/project` | Aliases in `src/App.jsx`; pre-rendered by `scripts/prerender.mjs` |
| Starter post | 301 redirect to `/` in `public/.htaccess` |
