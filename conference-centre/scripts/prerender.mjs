import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { brand, routeMeta } from '../src/data.js';

const canonicalPaths = Object.keys(routeMeta);
const aliasPaths = ['/home/', '/home/donate/', '/project', '/donate', '/contact', '/the-centre/'];
const renderPaths = [...new Set([...canonicalPaths, ...aliasPaths])];
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const toUrl = (path) => `${brand.url}${path}`;

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true },
});

try {
  const { default: App, resolvePage, getMetadata } = await vite.ssrLoadModule('/src/App.jsx');
  let template = readFileSync('dist/index.html', 'utf8');
  const rendered = [];

  for (const pathname of renderPaths) {
    const page = resolvePage(pathname);
    if (page.type === '404') continue;
    const meta = getMetadata(page);
    const body = renderToString(React.createElement(App, { pathname })).replace(/<link rel="preload"[^>]*\/>/g, '');
    let html = template.replace('<html lang="en">', `<html lang="en" data-prerendered-path="${pathname}">`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
    html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(meta.description)}" />`);
    html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(meta.title)}" />`);
    html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`);
    html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`);
    html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escapeHtml(meta.image)}" />`);
    html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`);
    html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`);
    if (page.type !== 'home') html = html.replace(/<link rel="preload" as="image"[^>]*\/>\n?/, '');

    const output = pathname === '/' ? 'dist/index.html' : join('dist', pathname.replace(/^\/+|\/+$/g, ''), 'index.html');
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, html);
    rendered.push({ pathname, canonical: meta.canonical });
  }

  const notFoundMeta = getMetadata({ type: '404', canonical: '/404.html' });
  const notFoundBody = renderToString(React.createElement(App, { pathname: '/404' })).replace(/<link rel="preload"[^>]*\/>/g, '');
  let notFoundHtml = template.replace('<html lang="en">', '<html lang="en" data-prerendered-path="/404">').replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);
  notFoundHtml = notFoundHtml.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(notFoundMeta.title)}</title>`);
  notFoundHtml = notFoundHtml.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(notFoundMeta.description)}" />`);
  notFoundHtml = notFoundHtml.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeHtml(notFoundMeta.canonical)}" />`);
  notFoundHtml = notFoundHtml.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(notFoundMeta.title)}" />`);
  notFoundHtml = notFoundHtml.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(notFoundMeta.description)}" />`);
  notFoundHtml = notFoundHtml.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeHtml(notFoundMeta.canonical)}" />`);
  notFoundHtml = notFoundHtml.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(notFoundMeta.title)}" />`);
  notFoundHtml = notFoundHtml.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(notFoundMeta.description)}" />`);
  notFoundHtml = notFoundHtml.replace(/<link rel="preload"[^>]*\/>\n?/, '');
  notFoundHtml = notFoundHtml.replace('</head>', '  <meta name="robots" content="noindex, follow" />\n  </head>');
  writeFileSync('dist/404.html', notFoundHtml);

  const sitemapUrls = canonicalPaths.map((pathname) => `  <url><loc>${toUrl(pathname)}</loc></url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  writeFileSync('public/sitemap.xml', sitemap);
  writeFileSync('dist/sitemap.xml', sitemap);

  console.log(`Pre-rendered ${rendered.length} Conference Centre routes and generated sitemap.xml.`);
} finally {
  await vite.close();
}
