/* eslint-disable react-refresh/only-export-components */
// src/entry-server.jsx
// Used only at build time by scripts/prerender.mjs to turn each page into static HTML.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

export { getSeo, listRoutes, NOT_FOUND_SEO, SITE_URL } from './seo.js';
