import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gallery, routeMeta, videos } from '../src/data.js';

const canonicalRoutes = Object.keys(routeMeta);
const aliasRoutes = ['/home/', '/home/donate/', '/project', '/donate', '/contact', '/the-centre/'];

for (const route of canonicalRoutes) {
  const file = route === '/' ? 'dist/index.html' : join('dist', route.replace(/^\/+|\/+$/g, ''), 'index.html');
  assert.ok(existsSync(file), `Missing pre-rendered route: ${route}`);
  const html = readFileSync(file, 'utf8');
  assert.match(html, /<main id="main-content"/, `No main landmark rendered for ${route}`);
  assert.match(html, /<title>[^<]+<\/title>/, `No route title rendered for ${route}`);
  const canonical = `https://conferencecentre.nifes.org.ng${route}`;
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`), `Incorrect canonical URL for ${route}`);
}

for (const route of aliasRoutes) {
  const file = join('dist', route.replace(/^\/+|\/+$/g, ''), 'index.html');
  assert.ok(existsSync(file), `Missing legacy alias route: ${route}`);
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
  for (const match of html.matchAll(/(?:href|src|srcSet|imagesrcset)="([^"]+)"/g)) {
    for (const candidate of match[1].split(',')) {
      const value = candidate.trim().split(/\s+/)[0];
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
}

assert.ok(existsSync('dist/404.html'), 'Missing branded 404 page');
assert.match(readFileSync('dist/404.html', 'utf8'), /noindex, follow/, '404 page must be noindex');
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
for (const route of canonicalRoutes) {
  assert.ok(sitemap.includes(`https://conferencecentre.nifes.org.ng${route}`), `Sitemap is missing ${route}`);
}
assert.equal(new Set(gallery.map((item) => item.id)).size, gallery.length, 'Gallery IDs must be unique');
assert.equal(gallery.length, 28, 'The original gallery should preserve 28 images');
assert.equal(videos.length, 2, 'Both original films should be preserved');

console.log(`Conference Centre checks passed: ${canonicalRoutes.length} canonical routes, ${aliasRoutes.length} legacy aliases, ${htmlFiles.length} rendered HTML files with unbroken local links/assets, ${gallery.length} gallery images, ${videos.length} videos.`);
