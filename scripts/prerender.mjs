// scripts/prerender.mjs
// Runs after the two Vite builds. For every page it writes a real HTML file into dist/
// (so Google and social apps see the full content and the correct title/description),
// then writes sitemap.xml and 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const {
  render,
  getSeo,
  listRoutes,
  NOT_FOUND_SEO,
  SITE_URL,
  clinicVideos,
  getYoutubeThumbnail,
  getYoutubeEmbedUrl,
} = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function swap(html, regex, replacement, label) {
  if (!regex.test(html)) throw new Error(`prerender: could not find ${label} in dist/index.html`);
  return html.replace(regex, () => replacement);
}

async function buildPage(url, seo) {
  let html = template;
  let app = await render(url);
  // React 19 puts image preload hints at the very start of its output. They belong in <head>
  // (earlier in <head> lets the browser preload LCP images before third-party scripts/styles).
  const hints = (app.match(/^(?:<link[^>]*>)+/) || [''])[0];
  app = app.slice(hints.length);
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${app}</div>`, '#root');
  if (hints) {
    if (/<meta name="viewport"[^>]*>/.test(html)) {
      html = html.replace(/(<meta name="viewport"[^>]*>)/, `$1\n    ${hints}`);
    } else {
      html = html.replace('</head>', () => `${hints}\n  </head>`);
    }
  }
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`, '<title>');
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`, 'description');
  html = swap(
    html,
    /<meta name="keywords"[^>]*>/,
    seo.keywords ? `<meta name="keywords" content="${esc(seo.keywords)}" />` : '',
    'keywords'
  );
  html = swap(html, /<link rel="canonical"[^>]*>/, seo.canonical ? `<link rel="canonical" href="${esc(seo.canonical)}" />` : '', 'canonical');
  html = swap(html, /<meta name="robots"[^>]*>/, `<meta name="robots" content="${esc(seo.robots)}" />`, 'robots');
  html = swap(html, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${esc(seo.ogType || 'website')}" />`, 'og:type');
  html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(seo.title)}" />`, 'og:title');
  html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`, 'og:description');
  html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${esc(seo.canonical || SITE_URL + '/')}" />`, 'og:url');
  html = swap(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${esc(seo.ogImage || SITE_URL + '/hti-preview.jpg')}" />`, 'og:image');
  html = swap(html, /<meta property="og:image:alt"[^>]*>/, `<meta property="og:image:alt" content="${esc(seo.ogImageAlt || seo.title)}" />`, 'og:image:alt');
  html = swap(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(seo.title)}" />`, 'twitter:title');
  html = swap(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(seo.description)}" />`, 'twitter:description');
  html = swap(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${esc(seo.ogImage || SITE_URL + '/hti-preview.jpg')}" />`, 'twitter:image');
  if (!seo.canonical) {
    html = html
      .replace(/<!-- Google Analytics \(GA4\) -->[\s\S]*?gtag\('config',[\s\S]*?<\/script>\s*/g, '')
      .replace(/<!-- Meta Pixel Code -->[\s\S]*?<!-- End Meta Pixel Code -->\s*/g, '')
      .replace(/<noscript><img[^>]*facebook\.com\/tr\?[^>]*><\/noscript>\s*/g, '');
  }
  return html;
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

const routes = listRoutes();
for (const r of routes) {
  const html = await buildPage(r.path, getSeo(r.path));
  const file = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path, 'index.html');
  write(file, html);
  console.log('prerendered', r.path);
}

// 404 page (served by the host for unknown addresses, and told not to be indexed)
write(path.join(dist, '404.html'), await buildPage('/__not-found__', NOT_FOUND_SEO));
console.log('wrote 404.html');

// sitemap.xml built from the same route list
const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .filter((r) => r.inSitemap)
  .map(
    (r) =>
      `  <url>\n    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`
  )
  .join('\n');
write(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log('wrote sitemap.xml with', routes.filter((r) => r.inSitemap).length, 'urls');

// video-sitemap.xml for Google Video Search indexing
const videoEntries = clinicVideos
  .map((vid) => {
    const pageUrl = `${SITE_URL}/videos/${vid.slug}`;
    const thumb = getYoutubeThumbnail(vid.youtubeId);
    const embed = getYoutubeEmbedUrl(vid.youtubeId, false);
    const pubDate = vid.uploadDate || `${today}T00:00:00+05:00`;
    return [
      '  <url>',
      `    <loc>${esc(pageUrl)}</loc>`,
      '    <video:video>',
      `      <video:thumbnail_loc>${esc(thumb)}</video:thumbnail_loc>`,
      `      <video:title>${esc(vid.title)}</video:title>`,
      `      <video:description>${esc(vid.metaDescription || vid.desc)}</video:description>`,
      `      <video:player_loc allow_embed="yes">${esc(embed)}</video:player_loc>`,
      `      <video:publication_date>${esc(pubDate)}</video:publication_date>`,
      '      <video:family_friendly>yes</video:family_friendly>',
      '    </video:video>',
      '  </url>',
    ].join('\n');
  })
  .join('\n');

write(
  path.join(dist, 'video-sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${videoEntries}\n</urlset>\n`
);
console.log('wrote video-sitemap.xml with', clinicVideos.length, 'videos');

fs.rmSync(serverDir, { recursive: true, force: true });
