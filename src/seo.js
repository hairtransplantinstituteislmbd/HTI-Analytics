// src/seo.js
// One place that defines the title, description, canonical URL and structured data
// for every page. It is used in two places:
//   1. src/components/RouteSeo.jsx updates the tab title / meta tags when people navigate.
//   2. scripts/prerender.mjs writes the same tags into the static HTML for each page,
//      so Google sees them without having to run JavaScript.

import { servicesData } from './servicesData';
import { doctors } from './doctorsData';
import { patientDetailsData } from './patientDetailsData';

export const SITE_URL = 'https://hti.com.pk';
export const SITE_NAME = 'Hair Transplant Institute (HTI)';

export const COST_PAGE_PATH = '/hair-transplant-cost-pakistan';

const HOME = {
  title: 'Hair Transplant in Islamabad | FUE, DHI, FUT | Dr. Humayun',
  description:
    'Hair Transplant Institute Islamabad – FUE, DHI and FUT hair transplants by Dr. Humayun. Natural results, ISHRS fellowship. Book a consultation today.',
};

const DOCTOR_SEO = {
  'Humayun-Saeed': {
    fullName: 'Dr. Humayun Mohmand',
    description:
      'Dr. Humayun Mohmand, FRCS (Ed), FISHRS, ABHRS Diplomate, is a plastic and hair restoration surgeon in Islamabad with over 20 years of experience.',
  },
  'dr-ali': {
    fullName: 'Dr. Shahrukh Mohmand',
    description:
      'Dr. Shahrukh Mohmand, FCPS, is a plastic and hair restoration surgeon at Hair Transplant Institute, Islamabad, focused on natural-looking hairlines.',
  },
};

const STATIC_PAGES = {
  '/': HOME,
  '/services': {
    title: 'FUT, FUE & Hair Transplant Services in Islamabad | HTI',
    description:
      'Explore FUT (Linear Strip), FUE (Follicular Unit Extraction), Hybrid FUT + FUE, PRP, and regenerative hair treatments with real patient results at HTI Islamabad.',
    crumb: 'Services (FUT & FUE)',
  },
  '/fellowship': {
    title: 'ISHRS Hair Restoration Fellowship Training | HTI Islamabad',
    description:
      'Train in hair restoration surgery with Dr. Humayun, FISHRS and ISHRS-approved Fellowship Training Director in Islamabad, Pakistan.',
    crumb: 'ISHRS Fellowship',
  },
  '/gallery': {
    title: 'Hair Transplant Before and After Results | HTI Islamabad',
    description:
      'See real before and after hair transplant results from Hair Transplant Institute, Islamabad. FUE and FUT cases performed by our surgeons.',
    crumb: 'Gallery',
  },
  '/videos': {
    title: 'Hair Transplant Videos | Hair Transplant Institute Islamabad',
    description:
      'Watch videos from Hair Transplant Institute, Islamabad: procedures, patient experiences and information from our surgeons.',
    crumb: 'Videos',
  },
  '/contact': {
    title: 'Contact Hair Transplant Institute Islamabad | Book a Consultation',
    description:
      'Book a hair transplant consultation in Islamabad. Call 051-8441444 or message us on WhatsApp. Open Monday to Friday, 7:30 AM to 5:00 PM.',
    crumb: 'Contact',
  },
  '/location': {
    title: 'Hair Transplant Clinic in Islamabad and Peshawar | Location',
    description:
      'Find Hair Transplant Institute in Islamabad and our Peshawar branch. Phone, WhatsApp, email and opening hours.',
    crumb: 'Location',
  },
  '/about-us': {
    title: 'About Hair Transplant Institute Islamabad | Surgeon-Led Clinic',
    description:
      'Learn about Hair Transplant Institute in Islamabad, a surgeon-led hair restoration clinic founded by Dr. Humayun.',
    crumb: 'About Us',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Hair Transplant Institute Islamabad',
    description: 'Privacy policy of Hair Transplant Institute, Islamabad.',
    crumb: 'Privacy Policy',
    sitemap: false,
  },
  [COST_PAGE_PATH]: {
    title: 'Hair Transplant Cost in Pakistan 2026 | HTI Islamabad',
    description:
      'How much does a hair transplant cost in Pakistan? See what decides the price, FUE vs DHI vs FUT, and how to get your quote from Dr. Humayun in Islamabad.',
    crumb: 'Hair Transplant Cost',
  },
};

// ---------- helpers ----------

function clean(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

// Cut to a maximum length at a word boundary.
function trim(text, max) {
  const t = clean(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\-–]$/, '') + '…';
}

function withSuffix(title, suffix, max = 62) {
  return (title + suffix).length <= max ? title + suffix : title;
}

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: SITE_URL + item.path,
    })),
  };
}

function normalize(pathname) {
  let p = (pathname || '/').split('?')[0].split('#')[0];
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p || '/';
}

// ---------- route table ----------

export function listRoutes() {
  const routes = Object.keys(STATIC_PAGES).map((path) => ({
    path,
    inSitemap: STATIC_PAGES[path].sitemap !== false,
    priority: path === '/' ? '1.0' : path === COST_PAGE_PATH ? '0.9' : '0.7',
  }));
  servicesData.forEach((s) =>
    routes.push({ path: `/service/${s.id}`, inSitemap: true, priority: '0.8' })
  );
  doctors.forEach((d) =>
    routes.push({ path: `/doctor/${d.id}`, inSitemap: true, priority: '0.8' })
  );
  Object.keys(patientDetailsData).forEach((id) =>
    routes.push({ path: `/patient-details/${id}`, inSitemap: true, priority: '0.6' })
  );
  return routes;
}

export const NOT_FOUND_SEO = {
  title: 'Page Not Found | Hair Transplant Institute Islamabad',
  description: 'This page could not be found. Visit the Hair Transplant Institute homepage.',
  canonical: SITE_URL + '/',
  robots: 'noindex, follow',
  jsonLd: null,
};

export function getSeo(pathname) {
  const path = normalize(pathname);
  let page = null;
  let jsonLd = null;

  if (STATIC_PAGES[path]) {
    page = STATIC_PAGES[path];
    if (path !== '/') {
      const crumbs = breadcrumb([
        { name: 'Home', path: '/' },
        { name: page.crumb, path },
      ]);
      const extraSchemas = {
        '/gallery': {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/' },
        },
        '/videos': {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/' },
        },
        '/contact': {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
        },
        '/about-us': {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
        },
        '/fellowship': {
          '@context': 'https://schema.org',
          '@type': 'EducationalOccupationalProgram',
          name: 'ISHRS Hair Restoration Fellowship Training',
          description: page.description,
          url: SITE_URL + path,
          provider: { '@type': 'MedicalClinic', name: SITE_NAME, url: SITE_URL + '/' },
        },
      };
      jsonLd = extraSchemas[path] ? [crumbs, extraSchemas[path]] : crumbs;
    }
  }

  let m;
  if (!page && (m = path.match(/^\/service\/([^/]+)$/))) {
    const s = servicesData.find((x) => x.id === m[1]);
    if (s) {
      page = {
        title: withSuffix(`${s.title} in Islamabad`, ' | HTI'),
        description: trim(`${s.description} Hair Transplant Institute, Islamabad.`, 158),
      };
      jsonLd = [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: s.title, path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'MedicalProcedure',
          name: s.title,
          description: trim(s.fullDetails || s.description, 260),
          url: SITE_URL + path,
          performer: { '@type': 'MedicalClinic', name: SITE_NAME, url: SITE_URL + '/' },
        },
      ];
    }
  }

  if (!page && (m = path.match(/^\/doctor\/([^/]+)$/))) {
    const d = doctors.find((x) => x.id === m[1]);
    if (d) {
      const info = DOCTOR_SEO[d.id] || { fullName: clean(d.name), description: clean(d.title) };
      page = {
        title: `${info.fullName} | Hair Transplant Surgeon in Islamabad`,
        description: info.description,
      };
      jsonLd = [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: info.fullName, path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: info.fullName,
          jobTitle: clean(d.title),
          description: info.description,
          url: SITE_URL + path,
          worksFor: { '@type': 'MedicalClinic', name: SITE_NAME, url: SITE_URL + '/' },
        },
      ];
    }
  }

  if (!page && (m = path.match(/^\/patient-details\/([^/]+)$/))) {
    const p = patientDetailsData[m[1]];
    if (p) {
      const named = p.name && clean(p.name).toLowerCase() !== 'patient';
      const heading = named ? `${clean(p.name)} Hair Transplant Results` : 'Hair Transplant Case Study';
      page = {
        title: withSuffix(heading, ' | HTI Islamabad'),
        description: trim(`${clean(p.description)} Before and after photos from Hair Transplant Institute, Islamabad.`, 158),
      };
      jsonLd = breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Gallery', path: '/gallery' },
        { name: named ? clean(p.name) : 'Case Study', path },
      ]);
    }
  }

  if (!page) return NOT_FOUND_SEO;

  return {
    title: page.title,
    description: page.description,
    canonical: SITE_URL + (path === '/' ? '/' : path),
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    jsonLd,
  };
}
