import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

const rootElement = document.getElementById('root')

const app = (
  <StrictMode>
<BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are pre-built as static HTML at build time (see scripts/prerender.mjs).
// If the HTML is already there, attach to it; otherwise render normally.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
