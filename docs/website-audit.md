# NIFES public website audit & redesign map

- **Audit date:** 10 December 2026
- **Official site:** https://nifes.org.ng/
- **Source type:** Public WordPress website. `robots.txt` points to `https://nifes.org.ng/wp-sitemap.xml`; the sitemap and public REST API are accessible. The live site also links to an `updates.nifes.org.ng` subdomain for some media and legacy content.

## Summary of the original experience

The existing site contains a substantial body of NIFES material—mission, history, distinctiveness, values, doctrine, philosophy, leadership, governance, NACF, events, articles, audio and publications—but it is distributed across a WordPress/Elementor-style page structure, duplicate home pages, mixed legacy URLs and embedded media. Navigation is uneven: some child pages are only visible from the Community page’s expanded menu, while footer links point to an alternate `updates.nifes.org.ng` host. The source site’s footer still shows 2023, the About page’s national figures have no as-of date, several contact and event details conflict or are incomplete, and the old public forum displayed spam.

The public WordPress REST API listed 30 pages and 19 posts; the testimonial sitemap lists seven records. The redesign restructures this inventory into an accessible institutional site with a shared header/footer, reusable page layouts, data-driven content, searchable editorial and NACF directories, and explicit review labels wherever the source is stale or incomplete.

## Public-page inventory and redesigned equivalents

| Existing page / route | Purpose and source content observed | Redesigned destination |
|---|---|---|
| Home `/` | Vision, mission, NIFES introduction, four cardinal strategies, stakeholder section and testimonial slider. | `/` — editorial homepage with mission, strategies, history, testimonial, stories and clear calls to action. |
| About Us `/about-us/` | Who NIFES is, vision, mission, dream, history background and IFES affiliation; old figures of 409 groups / 30,000 students. | `/about-us/` — who we are, exact vision/mission, dream, history and IFES relationship; undated figures are not presented as current. |
| Our History `/our-history/` | PAFES roots and the 1968 inauguration, including 11 groups meeting in Ilorin; source references a book by S. E. Ifere. | `/our-history/` — readable narrative and sourced timeline. |
| Our Distinctiveness `/our-distinctive/` | Campus-based, fellowship, evangelical, student leadership, discipleship, inter/non-denominational identity, local churches, world mission, indigenous movement and IFES. | `/our-distinctive/` — separate editorial page with all 10 source distinctives. |
| Core Values `/core-values/` | Evangelical heritage, discipleship, leadership, integrity, student initiative, interdenominational identity, missions, academic/vocational excellence, reading culture and small groups. | `/core-values/` — 10 commitments in a readable index. |
| Doctrinal Statement `/our-doctrinal-statement/` | 11 doctrinal statements, aim and objectives; one objective is duplicated in source. | `/our-doctrinal-statement/` — 11 statements and deduplicated objectives. |
| Our Philosophy `/our-philosophy/` | “Students reaching Students”; shared responsibility of students, staff and associates. | `/our-philosophy/` — partnership and roles. |
| Management Team `/management-team/` | National Director and six management roles, with portraits; updated October 2026. | `/management-team/` — consistent staff directory; current National Director portrait uses the official image URL with a local fallback. |
| National Student Leaders `/national-student-leaders/` | Three national officials and course/level descriptions (Jethro Angani, Dima Mary Daso, Ayomide Felix Alade). | `/national-student-leaders/` — portrait directory; academic levels are marked as source-era information. |
| Governing Council `/governingcouncil/` | Board of Trustees, council representatives, student officers, area council chairmen and partner representatives. | `/governingcouncil/` — grouped governance directory with a term-confirmation note. |
| Areas & Zones `/areas-zones/` | Embedded slide deck with area coverage, staff/zone contacts, addresses and account details; extraction is incomplete. | `/areas-zones/` — area network scaffold using names also listed by the Governing Council; unverified individual contacts and bank details are not repeated. |
| Programmes / cardinal strategies | Home page and doctrinal objectives describe evangelism, discipleship, leadership development and missions. | `/programmes/` — dedicated page for the four documented strategies. |
| Upcoming Events `/upcoming-events/` | NDPC title and image, but placeholder “Lorem Ipsum” body; no current dates or registration. | `/upcoming-events/` and `/events/ndpc/` — current details explicitly marked unconfirmed; historical events separated. |
| Event Visitation Gallery `/event-visitation-gallery/` | National Missions Conference/WITNESS 2022, Open Day (Jos, 2021 and 2022), Associates Connect / Anglican Consecration 2022, national visit. | `/event-visitation-gallery/` — photo library with source-specific captions; events also appear in `/upcoming-events/`. |
| NIFES Blog `/blog/` and category pages | 19 articles (July 2023–April 2025) in Blog / Uncategorized categories. | `/blog/`, `/category/blog/`, `/category/uncategorized/`, plus redesigned article routes retaining the original slugs. |
| Testimonials custom post type | Seven published testimonial records and homepage quotes. | `/stories/` — seven testimonial excerpts. |
| NACF Nigeria `/nacfnigeria/` | Associates fellowship centre table across 12 area groupings; contact persons, numbers and meeting schedules; no visible update date. | `/nacfnigeria/` — searchable/filterable directory, with prominent verification note. |
| NACF UK `/nacf-uk/` | Executive names, regional leads and 2024 conference gallery. | `/nacf-uk/` — executive and regional lists; event details are labelled historical. |
| NACF South Africa `/nacf-south-africa/` | Coordinator and secretary, role descriptions, emails, contact numbers and addresses. | `/nacf-south-africa/` — contact directory with verification note. |
| NACF North America `/nacf-north-america-usa/` | Coordinator, contact details and a conflicting second role attribution. | `/nacf-north-america-usa/` — published contact with conflict explicitly flagged. |
| Get Involved `/get-involved/` | Prayer, giving, volunteering and staff/associate invitation. | `/get-involved/` — structured ways to participate. |
| Godly Investment `/godly-investment/` | Reasons to give, bank account details and Flutterwave / Conference Centre links. | `/godly-investment/` — official online giving links; account numbers withheld pending verification. |
| Contact `/contact-us/` | First name, email, phone and message form; Jos address and national email/phone. | `/contact-us/` — accessible form with client-side validation and mailto handoff; no server storage. Legacy `/contact/` resolves here. |
| Contact `/contact/` | WordPress comment/reply page, not a useful contact surface. | Legacy route resolves to `/contact-us/`. |
| Life Playlist `/life-playlist/` | NMC/NDPC recordings and Anchor devotional audio, mostly hosted on updates.nifes.org.ng. | `/life-playlist/` — selected recording list with streaming/download links to the official media host. |
| National Links `/national-links/` | “Equipped for Good Works”; source embeds `NL-Special-2025.pdf`. | `/national-links/` — accessible publication landing page and official PDF link. |
| FYB Form `/fybform/` | Final Year Brethren image and Google Form embed requiring sign-in/cookies. | `/fybform/` — accessible explanation and national-office request CTA pending a current public form URL. |
| NIFES App `/nifes-app-version-3/` | App features, Android-only note, Play Store placeholder and WeTransfer link. | `/nifes-app-version-3/` — feature summary; no unverified/possibly expired download URL. |
| Terms `/terms-of-reference/` | App terms for purpose, audience, conduct, data, donations and support. | `/terms-of-reference/` — plain-language app terms with review notice. |
| Privacy `/privacy-page/` | App/site data categories, use, retention and user rights. | `/privacy-page/` — readable privacy copy with a data-governance review notice. |
| Community `/community-2/` | WordPress forum and menu. Public forum displayed unrelated spam topics. | `/community-2/` — moderation/security notice; forum posts are not reproduced. |
| Duplicate Home `/home-2/`, `/home-elem/` | Duplicate or legacy homepage variants. | Both render the redesigned homepage and use `/` as canonical. |
| Additional route `/nifes-app-version-3/`, category pages, post details | WordPress pages/posts discovered by the published sitemap and internal links. | Retained as local routes; original article slugs are preserved. |

## Article slug inventory

All 19 sitemap-listed posts retain their original slugs as pre-rendered article routes. Each redesigned article page is labelled as an editorial summary, preserves the original author/date where available and links back to the original NIFES post.

| Published date | Article title | Retained route |
|---|---|---|
| 19 July 2023 | Dealing with Anxiety: Knowledge of a Caring Father | `/dealing-with-anxiety-knowledge-of-a-caring-father/` |
| 19 July 2023 | Dealing with Anxiety: Knowledge of a Sovereign God (II) | `/dealing-with-anxiety-knowledge-of-a-sovereign-god-ii/` |
| 19 July 2023 | Dealing with Anxiety (III): The Power of Prayer | `/dealing-with-anxiety-iii-the-power-of-prayer/` |
| 19 July 2023 | Dealing with Anxiety (IV): Knowing God’s Will | `/dealing-with-anxiety-iv-knowing-gods-will/` |
| 6 October 2023 | Finding Joy in Chaos: A Scriptural Guide for the Lost Student | `/finding-joy-in-chaos-a-scriptural-guide-for-the-lost-student/` |
| 30 October 2023 | Dealing with Guilt: The Impact of the Cross | `/dealing-with-guilt-the-impact-of-the-cross/` |
| 12 December 2023 | The Perils of Cohabitation: A Christian Perspective | `/the-perils-of-cohabitation-a-christian-perspective/` |
| 16 January 2024 | A Blessed Year: Navigating 365 Days with Biblical Wisdom | `/a-blessed-year-navigating-365-days-with-biblical-wisdom/` |
| 25 March 2024 | The Cross: A Testament to Redemption and Divine Love | `/the-cross-a-testament-to-redemption-and-divine-love/` |
| 11 April 2024 | God Is My Strength: A Reflection on Divine Fortitude | `/god-is-my-strength-a-reflection-on-divine-fortitude/` |
| 10 May 2024 | The Power of Faith: Why It Matters in Our Lives | `/the-power-of-faith-why-it-matters-in-our-lives/` |
| 1 July 2024 | A Graceful Encounter: A Story of Redemption and Friendship | `/a-graceful-encounter-a-story-of-redemption-and-friendship/` |
| 6 August 2024 | The Love of God: The Story of Paul | `/the-love-of-god-the-story-of-paul/` |
| 9 October 2024 | The Power of Waiting: Lessons from King David’s Journey | `/the-power-of-waiting-lessons-from-king-davids-journey/` |
| 16 October 2024 | The Power of Influence: Choosing Light Over Darkness | `/the-power-of-influence-choosing-light-over-darkness/` |
| 24 October 2024 | Money: A Tool or a Master? | `/money-a-tool-or-a-master/` |
| 31 October 2024 | How to Build a Relationship with Jesus | `/how-to-build-a-relationship-with-jesus/` |
| 8 November 2024 | Body Image and Self-Esteem: A Christian Perspective | `/body-image-and-self-esteem-a-christian-perspective/` |
| 14 April 2025 | Leaps in the Dark: On Faith and the Unseen | `/leaps-in-the-dark-on-faith-and-the-unseen/` |

## Content retained

- Official name: Nigeria Fellowship of Evangelical Students (NIFES).
- Official vision and mission wording.
- NIFES’ own summary as an indigenous, non-governmental and interdenominational evangelical Christian student movement.
- The official dream statement and “students reaching students” philosophy.
- The 1968 inauguration date, Ilorin location and 11 founding groups as stated in the published history.
- Four cardinal strategies: evangelism, discipleship, leadership development and missions.
- Distinctiveness, core values, doctrinal basis, aim and objectives.
- Staff/associates/student partnership and IFES affiliation.
- Publicly listed leadership, governance, NACF and testimonial information, with appropriate verification notes.
- NIFES blog titles/dates/attributions and article summaries; source archive links remain available.
- Published event/history/media information, with no unconfirmed upcoming dates.

## Official media catalogue collected for the redesign

The assets below are local copies in `public/assets/`. The logo, national student leader graphics and management portraits are attributable to official NIFES pages. Event-photo previews include NIFES branding/watermarks; several direct source URLs were not retained and are marked for confirmation in `docs/asset-catalogue.csv`. Student-leader poster graphics were cropped for the directory. All imagery and portrait permissions should be confirmed before production.

| Local asset | Use | Public source / provenance |
|---|---|---|
| `assets/brand/nifes-logo.png` | Primary NIFES mark; shown proportionally in header/footer. | `https://nifes.org.ng/wp-content/uploads/2023/09/NIFES-LOGO-PNG.png` (official About page) |
| `assets/photos/hero-gathering.jpg` | Hero / national fellowship image. | Official NIFES media API record for `DSC_2792-scaled.jpg`, uploaded April 2024; the photo itself is a 2023 NDPC/Scripture Engagement gathering. |
| `assets/photos/fellowship-speaker.jpg` | Speaker and programme imagery. | NIFES NDPC / Scripture Engagement 2023 event photo; exact source URL was not retained during preview search. |
| `assets/photos/prayer-gathering.jpg` | Prayer and gathering imagery. | NIFES event-photo preview with NIFES / Scripture Engagement 2023 context; exact source URL was not retained. |
| `assets/photos/conference-worship.jpg` | Conference archive. | NIFES conference photo preview with NIFES branding visible; exact source URL was not retained. |
| `assets/photos/student-reflection.jpg` | Student reflection / programme imagery. | NIFES campus-ministry image preview; exact source URL was not retained. |
| `assets/people/jethro-angani.jpg` | National President portrait crop. | Official National Student Leaders page, `/wp-content/uploads/2025/02/1.png` |
| `assets/people/dima-mary-daso.jpg` | National Vice President portrait crop. | Official National Student Leaders page, `/wp-content/uploads/2025/02/2.png` |
| `assets/people/ayomide-felix-alade.jpg` | National Secretary portrait crop. | Official National Student Leaders page, `/wp-content/uploads/2025/02/3.png` |
| `assets/people/paul-shammah.jpg` | Director of Finance & Administration portrait. | Official Management Team page, `/wp-content/uploads/2023/10/6.png` |
| `assets/people/joy-chimmin.jpg` | Director of Missions & Evangelism portrait. | Official Management Team page, `/wp-content/uploads/2023/10/5.png` |
| `assets/people/grace-iyanda.jpg` | Director of Research, Development & Publication portrait. | Official Management Team page, `/wp-content/uploads/2023/10/2.png` |
| `assets/people/julius-ogunlade.jpg` | Director of Campus Ministries portrait. | Official Management Team page, `/wp-content/uploads/2023/10/3.png` |
| `Mr. Wale Oloyede` (remote image in `src/data.js`) | Director of Associates portrait. | Official Management Team page, `/wp-content/uploads/2023/10/4.png`; local search-preview crop removed to avoid a wrong attribution. |
| Kayode Adunola portrait | National Director portrait, loaded from current official media URL with initials fallback. | `https://nifes.org.ng/wp-content/uploads/2026/10/Uncle-Kayode-Adunola.jpg` (public WordPress media API) |

The source homepage also exposed `IMG_0227(1)`, `_DSC1361`, `DSC_2522`, `IMG_0931`, `DSC_2590` and a 2023 PNG; those are not used unless relevant, to avoid adding redundant or contextually uncertain imagery. Audio files are streamed from the original NIFES updates media library rather than copied into the repository.

## Design reference analysis

- **IFES** — Useful grouped information architecture (Our Work / Our World / Get Involved / Blogs / About) and a strong global-to-local movement narrative. Adapted through grouped NIFES navigation and a separate IFES affiliation page.
- **Hillsong** — Strong regional entry points and ministry-specific content; homepage fetch was accessible, but its design was treated as a reference rather than a template.
- **Elevation Church** — Clear, editorial hero, purpose statement and direct paths into connection, ministry and events. Adapted through a direct NIFES mission hero and concise participation pathways.
- **Life.Church** — Homepage fetch returned HTTP 403 during automated research, so no page-specific design claims were used.
- **NIFES adaptation** — Editorial institutional styling, deep navy and neutral paper tones with restrained rose accents, original NIFES logo and local official photography. A typographic hierarchy, broad whitespace, restrained borders and real content distinguish this from a generic church/WordPress theme. Mobile navigation, stacked hero and one-column content transitions are deliberately designed rather than merely scaled down.

## Quality and technical notes

- React/Vite static frontend, reusable page and directory components, local data modules and responsive CSS tokens.
- Existing public slugs are retained; duplicate homepage slugs resolve to the homepage. `/contact/` resolves to the improved contact page. The sitemap includes the primary redesigned public pages.
- Keyboard-focus styles, skip link, semantic landmarks, accessible menu toggle state, native form validation, visible directory controls and reduced-motion CSS support are included.
- `npm run build` pre-renders HTML for all canonical pages, the 19 article slugs, five event-detail routes and legacy aliases. Per-route titles, descriptions, canonical and social metadata are present in the rendered HTML. The build also generates a sitemap; the index includes Organization JSON-LD.
- The route data remains client-side React and uses Vite SPA fallback for any path not emitted at build time. Apache rewrite guidance is included for shared hosting.
- No backend, live CMS adapter, analytics, search API or submission service was present in the repository. The README and confirmation list document these production decisions.
