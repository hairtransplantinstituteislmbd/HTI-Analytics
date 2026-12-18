/* eslint-disable react-refresh/only-export-components */
// src/entry-server.jsx
// Used only at build time by scripts/prerender.mjs to turn each page into static HTML.
import { StrictMode } from 'react';
import { Buffer } from 'node:buffer';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export function render(url) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const stream = new PassThrough();
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    stream.on('error', reject);

    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() {
          pipe(stream);
        },
        onError(err) {
          reject(err);
        },
      }
    );
  });
}

export { getSeo, listRoutes, NOT_FOUND_SEO, SITE_URL } from './seo.js';
export { clinicVideos, getYoutubeThumbnail, getYoutubeEmbedUrl } from './videosData.js';
