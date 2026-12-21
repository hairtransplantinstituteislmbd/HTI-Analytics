/* eslint-disable react-refresh/only-export-components */
// src/entry-server.jsx
// Used only at build time by scripts/prerender.mjs to turn each page into static HTML.
import { StrictMode } from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

function warmupLazyRoute(element) {
  return new Promise((resolve, reject) => {
    const sink = new Writable({
      write(_chunk, _enc, cb) {
        cb();
      },
    });
    const { pipe } = renderToPipeableStream(element, {
      onAllReady() {
        pipe(sink);
      },
      onError(err) {
        reject(err);
      },
    });
    sink.on('finish', resolve);
    sink.on('error', reject);
  });
}

const EAGER_PATHS = new Set(['/', '/contact', '/location']);

export async function render(url) {
  const element = (
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );

  const cleanPath = (url || '/').split('?')[0].replace(/\/$/, '') || '/';
  // Eager routes render synchronously immediately. Lazy routes first resolve
  // their React.lazy() modules via warmupLazyRoute so renderToString emits
  // complete, flat HTML with zero hidden Suspense streaming wrappers ($RC/B:0/S:0).
  if (!EAGER_PATHS.has(cleanPath)) {
    await warmupLazyRoute(element);
  }
  return renderToString(element);
}

export { getSeo, listRoutes, NOT_FOUND_SEO, SITE_URL } from './seo.js';
export { clinicVideos, getYoutubeThumbnail, getYoutubeEmbedUrl } from './videosData.js';
