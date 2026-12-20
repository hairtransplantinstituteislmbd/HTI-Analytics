// src/components/RouteSeo.jsx
// Keeps the browser tab title and the SEO meta tags in sync with the current page.
// The same values are written into the static HTML at build time (see scripts/prerender.mjs).
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo } from '../seo';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function RouteSeo() {
  const { pathname, search } = useLocation();
  const seo = getSeo(pathname);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    if (seo.keywords) {
      setMeta('name', 'keywords', seo.keywords);
    } else {
      const existingKeywords = document.head.querySelector('meta[name="keywords"]');
      if (existingKeywords) existingKeywords.remove();
    }
    setMeta('name', 'robots', seo.robots);
    setMeta('property', 'og:type', seo.ogType || 'website');
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical || window.location.href);
    setMeta('property', 'og:image', seo.ogImage || 'https://hti.com.pk/hti-preview.jpg');
    setMeta('property', 'og:image:alt', seo.ogImageAlt || seo.title);
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.ogImage || 'https://hti.com.pk/hti-preview.jpg');
    setCanonical(seo.canonical);

    // Initial page load is already tracked by index.html snippets; track every subsequent SPA navigation
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    // Do not report 404/not-found screens as normal page views in GA4 or Meta Pixel
    if (!seo.canonical) return;

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: seo.title,
        page_location: window.location.href,
        page_path: pathname + search,
      });
    }
  }, [
    pathname,
    search,
    seo.title,
    seo.description,
    seo.keywords,
    seo.robots,
    seo.canonical,
    seo.ogType,
    seo.ogImage,
    seo.ogImageAlt,
  ]);

  if (!seo.jsonLd) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(seo.jsonLd) }}
    />
  );
}
