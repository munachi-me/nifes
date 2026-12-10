import React, { useEffect } from 'react';
import { brand, heroImage, routeMeta } from './data';
import { SiteLayout } from './components/layout';
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import ProjectPage from './pages/Project';
import GalleryPage from './pages/Gallery';
import VideosPage from './pages/Videos';
import DonatePage from './pages/Donate';
import ContactPage from './pages/Contact';
import NotFoundPage from './pages/NotFound';

const normalizePath = (path = '/') => {
  const withoutQuery = path.split(/[?#]/, 1)[0];
  const noTrailing = withoutQuery.replace(/\/+$/, '');
  return `${noTrailing || ''}/`;
};

export function resolvePage(path = '/') {
  const normalized = normalizePath(path);
  if (normalized === '/' || normalized === '/home/') return { type: 'home', canonical: '/' };
  if (normalized === '/about/' || normalized === '/the-centre/') return { type: 'about', canonical: '/about/' };
  if (normalized === '/project/' || normalized === '/project') return { type: 'project', canonical: '/project/' };
  if (normalized === '/gallery/') return { type: 'gallery', canonical: '/gallery/' };
  if (normalized === '/videos/') return { type: 'videos', canonical: '/videos/' };
  if (normalized === '/donate/' || normalized === '/donate' || normalized === '/home/donate/') return { type: 'donate', canonical: '/donate/' };
  if (normalized === '/contact/' || normalized === '/contact') return { type: 'contact', canonical: '/contact/' };
  return { type: '404', canonical: '/404.html' };
}

export function getMetadata(page) {
  const path = page.canonical || '/';
  const [title, description] = routeMeta[path] || [
    'Page not found | NIFES Conference Centre',
    'The page you are looking for could not be found. Visit the NIFES Conference Centre homepage or contact the project team.',
  ];
  return {
    title,
    description,
    canonical: `${brand.url}${path}`,
    image: `${brand.url}${heroImage.src}`,
  };
}

function updateMetadata(page) {
  const meta = getMetadata(page);
  document.title = meta.title;
  const set = (selector, attribute, value) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute(attribute, value);
  };
  set('meta[name="description"]', 'content', meta.description);
  set('link[rel="canonical"]', 'href', meta.canonical);
  set('meta[property="og:title"]', 'content', meta.title);
  set('meta[property="og:description"]', 'content', meta.description);
  set('meta[property="og:url"]', 'content', meta.canonical);
  set('meta[property="og:image"]', 'content', meta.image);
  set('meta[name="twitter:title"]', 'content', meta.title);
  set('meta[name="twitter:description"]', 'content', meta.description);
  set('meta[name="twitter:image"]', 'content', meta.image);
}

export default function App({ pathname }) {
  const page = resolvePage(pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/'));
  useEffect(() => { updateMetadata(page); }, [page.type, page.canonical]);
  let content;
  switch (page.type) {
    case 'home': content = <HomePage />; break;
    case 'about': content = <AboutPage />; break;
    case 'project': content = <ProjectPage />; break;
    case 'gallery': content = <GalleryPage />; break;
    case 'videos': content = <VideosPage />; break;
    case 'donate': content = <DonatePage />; break;
    case 'contact': content = <ContactPage />; break;
    default: content = <NotFoundPage />;
  }
  return <SiteLayout pathname={page.canonical}>{content}</SiteLayout>;
}
