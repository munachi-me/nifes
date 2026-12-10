import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { articles, events, routeMeta } from '../src/data.js';

const canonicalRoutes = [...new Set([
  ...Object.keys(routeMeta),
  ...articles.map((article) => `/${article.slug}/`),
  ...events.map((event) => `/events/${event.slug}/`),
])];
const localFiles = ['src/App.jsx', 'src/data.js', 'index.html'];
const referencedAssets = new Set();

for (const file of localFiles) {
  const content = readFileSync(file, 'utf8');
  for (const match of content.matchAll(/(?:['"`])\/(assets\/[^'"`\s)]+)(?:['"`])/g)) {
    referencedAssets.add(match[1]);
  }
}

for (const asset of referencedAssets) {
  assert.ok(existsSync(join('public', asset)), `Missing local asset: ${asset}`);
}

for (const route of canonicalRoutes) {
  const file = route === '/' ? 'dist/index.html' : join('dist', route.replace(/^\/+|\/+$/g, ''), 'index.html');
  assert.ok(existsSync(file), `Missing pre-rendered route: ${route}`);
  const html = readFileSync(file, 'utf8');
  assert.match(html, /<main id="main-content"/, `No main landmark rendered for ${route}`);
  assert.match(html, /<title>[^<]+<\/title>/, `No route title rendered for ${route}`);
  assert.match(html, new RegExp(`<link rel="canonical" href="https://nifes\\.org\\.ng${route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`), `Incorrect canonical URL for ${route}`);
}

function walkHtml(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) return walkHtml(fullPath);
    return entry.isFile() && entry.name.endsWith('.html') ? [fullPath] : [];
  });
}

const htmlFiles = walkHtml('dist');
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (!value.startsWith('/') || value.startsWith('//')) continue;
    const pathname = value.split(/[?#]/, 1)[0];
    const target = pathname === '/'
      ? 'dist/index.html'
      : /\.[a-z0-9]+$/i.test(pathname)
        ? join('dist', pathname.replace(/^\/+/, ''))
        : join('dist', pathname.replace(/^\/+|\/+$/g, ''), 'index.html');
    assert.ok(existsSync(target), `Broken local link or asset ${value} in ${file}`);
  }
}

const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
for (const route of canonicalRoutes) {
  assert.ok(sitemap.includes(`https://nifes.org.ng${route}`), `Sitemap is missing ${route}`);
}
assert.equal(new Set(articles.map((article) => article.slug)).size, articles.length, 'Article slugs must be unique');
assert.equal(new Set(events.map((event) => event.slug)).size, events.length, 'Event slugs must be unique');

console.log(`Smoke checks passed: ${canonicalRoutes.length} canonical routes, ${htmlFiles.length} rendered HTML files with unbroken local links/assets, ${articles.length} article records, ${events.length} event records, ${referencedAssets.size} local source asset references.`);
