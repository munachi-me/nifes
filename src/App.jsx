import React, { useEffect } from 'react';
import { articles, brand, events, routeMeta } from './data';
import { SiteLayout } from './components/layout';
import HomePage from './pages/Home';
import { AboutPage, DoctrinePage, DistinctivenessPage, HistoryPage, PhilosophyPage, ValuesPage } from './pages/About';
import { AreasPage, CouncilPage, ManagementPage, NACFInternationalPage, NACFPage, ProgrammesPage, StudentLeadersPage } from './pages/Work';
import { ArticlePage, BlogPage, EventDetailPage, EventsPage, GalleryPage, LifePlaylistPage, NationalLinksPage, StoriesPage } from './pages/Resources';
import { AppPage, CommunityPage, ContactPage, FybFormPage, GetInvolvedPage, GivingPage, IFESPage, PageNotFound, PrivacyPage, TermsPage } from './pages/Connect';

function normalizedPath(pathname = '/') {
  const noTrailing = pathname.replace(/\/+$/, '');
  return `${noTrailing || ''}/`;
}

export function resolvePage(path = '/') {
  const normalized = normalizedPath(path);
  if (normalized === '/' || normalized === '/home-2/' || normalized === '/home-elem/') return { type: 'home', canonical: '/' };
  if (normalized === '/about-us/') return { type: 'about', canonical: normalized };
  if (normalized === '/our-history/') return { type: 'history', canonical: normalized };
  if (normalized === '/our-distinctive/') return { type: 'distinctive', canonical: normalized };
  if (normalized === '/core-values/') return { type: 'values', canonical: normalized };
  if (normalized === '/our-philosophy/') return { type: 'philosophy', canonical: normalized };
  if (normalized === '/our-doctrinal-statement/') return { type: 'doctrine', canonical: normalized };
  if (normalized === '/management-team/') return { type: 'management', canonical: normalized };
  if (normalized === '/national-student-leaders/') return { type: 'student-leaders', canonical: normalized };
  if (normalized === '/governingcouncil/') return { type: 'council', canonical: normalized };
  if (normalized === '/programmes/' || normalized === '/programs/') return { type: 'programmes', canonical: '/programmes/' };
  if (normalized === '/areas-zones/') return { type: 'areas', canonical: normalized };
  if (normalized === '/nacfnigeria/') return { type: 'nacf', canonical: normalized };
  if (normalized === '/nacf-uk/') return { type: 'nacf-uk', canonical: normalized };
  if (normalized === '/nacf-south-africa/') return { type: 'nacf-south-africa', canonical: normalized };
  if (normalized === '/nacf-north-america-usa/') return { type: 'nacf-north-america', canonical: normalized };
  if (normalized === '/blog/' || normalized === '/news/') return { type: 'blog', canonical: '/blog/' };
  if (normalized === '/category/blog/') return { type: 'blog-category', category: 'Blog', canonical: '/blog/' };
  if (normalized === '/category/uncategorized/') return { type: 'blog-category', category: 'Uncategorized', canonical: '/blog/' };
  if (normalized === '/stories/') return { type: 'stories', canonical: normalized };
  if (normalized === '/upcoming-events/' || normalized === '/events/') return { type: 'events', canonical: '/upcoming-events/' };
  if (normalized.startsWith('/events/') || normalized.startsWith('/upcoming-events/')) {
    const slug = normalized.split('/').filter(Boolean)[1];
    const event = events.find((item) => item.slug === slug);
    return event ? { type: 'event-detail', event, canonical: `/events/${slug}/` } : { type: 'events', canonical: '/upcoming-events/' };
  }
  if (normalized === '/event-visitation-gallery/') return { type: 'gallery', canonical: normalized };
  if (normalized === '/life-playlist/') return { type: 'playlist', canonical: normalized };
  if (normalized === '/national-links/') return { type: 'national-links', canonical: normalized };
  if (normalized === '/get-involved/') return { type: 'get-involved', canonical: normalized };
  if (normalized === '/godly-investment/') return { type: 'giving', canonical: normalized };
  if (normalized === '/contact-us/' || normalized === '/contact/') return { type: 'contact', canonical: '/contact-us/' };
  if (normalized === '/ifes/' || normalized === '/partnerships/') return { type: 'ifes', canonical: '/ifes/' };
  if (normalized === '/nifes-app-version-3/' || normalized === '/nifes-app/') return { type: 'app', canonical: '/nifes-app-version-3/' };
  if (normalized === '/fybform/') return { type: 'fyb', canonical: normalized };
  if (normalized === '/privacy-page/' || normalized === '/privacy-policy/') return { type: 'privacy', canonical: '/privacy-page/' };
  if (normalized === '/terms-of-reference/' || normalized === '/app-terms/') return { type: 'terms', canonical: '/terms-of-reference/' };
  if (normalized === '/community-2/' || normalized === '/community/') return { type: 'community', canonical: '/community-2/' };

  const article = articles.find((item) => normalized === `/${item.slug}/`);
  if (article) return { type: 'article', article, canonical: normalized };
  return { type: '404', canonical: normalized };
}

export function getMetadata(page) {
  const path = page.canonical || '/';
  const fallback = page.type === 'article'
    ? [`${page.article.title} | NIFES`, page.article.excerpt]
    : page.type === 'event-detail'
      ? [`${page.event.title} | NIFES`, page.event.description]
      : page.type === '404'
        ? ['Page not found | NIFES', 'The page you are looking for could not be found. Visit the NIFES homepage or browse our stories.']
        : ['NIFES | Nigeria Fellowship of Evangelical Students', 'The Nigeria Fellowship of Evangelical Students: students reaching students for Christ.'];
  const [title, description] = routeMeta[path] || fallback;
  const imageSource = page.type === 'article'
    ? page.article.image
    : page.type === 'event-detail'
      ? page.event.image
      : '/assets/photos/hero-gathering.jpg';
  const image = /^https?:\/\//.test(imageSource) ? imageSource : `${brand.url}${imageSource}`;
  return { title, description, canonical: `${brand.url}${path}`, image };
}

function updateMetadata(page) {
  const meta = getMetadata(page);
  document.title = meta.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', meta.description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', meta.canonical);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const ogUrl = document.querySelector('meta[property="og:url"]');
  const ogImage = document.querySelector('meta[property="og:image"]');
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  const twitterImage = document.querySelector('meta[name="twitter:image"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);
  if (ogDescription) ogDescription.setAttribute('content', meta.description);
  if (ogUrl) ogUrl.setAttribute('content', meta.canonical);
  if (ogImage) ogImage.setAttribute('content', meta.image);
  if (twitterTitle) twitterTitle.setAttribute('content', meta.title);
  if (twitterDescription) twitterDescription.setAttribute('content', meta.description);
  if (twitterImage) twitterImage.setAttribute('content', meta.image);
}

export default function App({ pathname }) {
  const page = resolvePage(pathname ?? window.location.pathname);
  useEffect(() => { updateMetadata(page); }, [page.type, page.canonical, page.article?.slug, page.event?.slug]);
  let content;
  switch (page.type) {
    case 'home': content = <HomePage />; break;
    case 'about': content = <AboutPage />; break;
    case 'history': content = <HistoryPage />; break;
    case 'distinctive': content = <DistinctivenessPage />; break;
    case 'values': content = <ValuesPage />; break;
    case 'philosophy': content = <PhilosophyPage />; break;
    case 'doctrine': content = <DoctrinePage />; break;
    case 'management': content = <ManagementPage />; break;
    case 'student-leaders': content = <StudentLeadersPage />; break;
    case 'council': content = <CouncilPage />; break;
    case 'programmes': content = <ProgrammesPage />; break;
    case 'areas': content = <AreasPage />; break;
    case 'nacf': content = <NACFPage />; break;
    case 'nacf-uk': content = <NACFInternationalPage country="uk" />; break;
    case 'nacf-south-africa': content = <NACFInternationalPage country="south-africa" />; break;
    case 'nacf-north-america': content = <NACFInternationalPage country="north-america" />; break;
    case 'blog': content = <BlogPage />; break;
    case 'blog-category': content = <BlogPage defaultCategory={page.category} />; break;
    case 'article': content = <ArticlePage article={page.article} />; break;
    case 'stories': content = <StoriesPage />; break;
    case 'events': content = <EventsPage />; break;
    case 'event-detail': content = <EventDetailPage event={page.event} />; break;
    case 'gallery': content = <GalleryPage />; break;
    case 'playlist': content = <LifePlaylistPage />; break;
    case 'national-links': content = <NationalLinksPage />; break;
    case 'get-involved': content = <GetInvolvedPage />; break;
    case 'giving': content = <GivingPage />; break;
    case 'ifes': content = <IFESPage />; break;
    case 'contact': content = <ContactPage />; break;
    case 'app': content = <AppPage />; break;
    case 'fyb': content = <FybFormPage />; break;
    case 'privacy': content = <PrivacyPage />; break;
    case 'terms': content = <TermsPage />; break;
    case 'community': content = <CommunityPage />; break;
    default: content = <PageNotFound />;
  }
  return <SiteLayout>{content}</SiteLayout>;
}
