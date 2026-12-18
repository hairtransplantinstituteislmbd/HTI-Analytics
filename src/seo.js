// src/seo.js
// One place that defines the title, description, canonical URL and structured data
// for every page. It is used in two places:
//   1. src/components/RouteSeo.jsx updates the tab title / meta tags when people navigate.
//   2. scripts/prerender.mjs writes the same tags into the static HTML for each page,
//      so Google sees them without having to run JavaScript.

import { servicesData } from './servicesData';
import { doctors } from './doctorsData';
import { patientDetailsData } from './patientDetailsData';
import { blogPosts, resolveBlogCoverImage } from './blogData';
import {
  VIDEO_CATEGORIES,
  clinicVideos,
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
  getYoutubeWatchUrl,
} from './videosData';

export const SITE_URL = 'https://hti.com.pk';
export const SITE_NAME = 'Hair Transplant Institute (HTI)';
const DEFAULT_OG_IMAGE = `${SITE_URL}/hti-preview.jpg`;

export const COST_PAGE_PATH = '/hair-transplant-cost-pakistan';

const HOME = {
  title: 'Hair Transplant in Islamabad | FUE, DHI, FUT | Dr. Humayun',
  description:
    'Hair Transplant Institute Islamabad – FUE, DHI and FUT hair transplants by Dr. Humayun. Natural results, ISHRS fellowship. Book a consultation today.',
};

const DOCTOR_SEO = {
  'm-humayun-mohmand': {
    fullName: 'Dr. Mohammad Humayun Mohmand',
    title: 'Dr. Mohammad Humayun Mohmand (FRCS, FISHRS, ABHRS) | HTI Islamabad',
    description:
      'Dr. Mohammad Humayun Mohmand, FRCS (Ed), ABHRS, FISHRS, ISHRS Fellowship Chair, AAHRS Past President & US Patent holder with 23+ years in hair restoration.',
    memberOf: [
      'International Society of Hair Restoration Surgery (FISHRS — Chair Fellowship Training Committee)',
      'American Board of Hair Restoration Surgery (ABHRS — Examiner & Former Director)',
      'Royal College of Surgeons of Edinburgh (FRCS Ed)',
      'Asian Association of Hair Restoration Surgeons (AAHRS — Past President 2018–2020)',
      'Hair Restoration Society Pakistan (HRSP — Founder Elected President)',
      'Pakistan Association of Plastic Surgeons (PAPS)',
      'International Society of Aesthetic Plastic Surgery (ISAPS)',
    ],
    knowsAbout: [
      'FUE Hair Transplant',
      'FUT Hair Transplant',
      'Natural Hairline Design',
      'Temporal Peaks & Trichophytic Closure',
      'Facial, Beard & Eyebrow Hair Restoration',
      'Plastic & Aesthetic Surgery',
    ],
    awards: [
      'Best Technique Award for Natural Hairline & Temporal Peaks (San Diego, USA, 2006)',
      'Elected ISHRS Surgeon of the Month (March/April 2009)',
      'US Patent No. 9,814,479 — Sundal Adson Brown Surgical Forceps',
    ],
    credentials: [
      'MBBS — Ayub Medical College, Peshawar University (1988)',
      'FRCS (Ed) — Royal College of Surgeons of Edinburgh (1996)',
      'ABHRS Diplomate — American Board of Hair Restorative Surgeons (2010)',
      'FISHRS — Fellow of International Society of Hair Restoration Surgery (2013)',
      'Diploma in Aesthetic Medicine — AAAM USA (2015)',
      'GMC UK Full Registration (4466619) · PMDC (4300-N) · DHCA Dubai (MS1511-16)',
    ],
  },
  'dr-shahrukh': {
    fullName: 'Dr. Shahrukh Mohmand',
    title: 'Dr. Shahrukh Mohmand (FCPS) | Hair Transplant Surgeon HTI',
    description:
      'Dr. Shahrukh Mohmand, FCPS Plastic & Hair Restoration Surgeon at HTI Islamabad (ISHRS, PAPS, ICOPLAST). Precision FUE and natural hairline design.',
    memberOf: [
      'College of Physicians and Surgeons of Pakistan (FCPS)',
      'International Society of Hair Restoration Surgery (ISHRS)',
      'Pakistan Association of Plastic Surgeons (PAPS)',
      'ICOPLAST',
      'Hair Restoration Society of Pakistan (HRSP)',
    ],
    knowsAbout: [
      'FUE Hair Transplant',
      'Natural Hairline Design',
      'Crown & Midscalp Restoration',
      'Aesthetic & Reconstructive Plastic Surgery',
    ],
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
  '/doctors': {
    title: 'Hair Transplant Surgeons in Islamabad | Doctors | HTI',
    description:
      'Meet HTI Islamabad hair transplant doctors Dr. Mohammad Humayun Mohmand (FRCS, FISHRS) and Dr. Shahrukh Mohmand (FCPS). Surgeon-led FUE & FUT care.',
    crumb: 'Doctors',
  },
  '/about-us': {
    title: 'About Hair Transplant Institute Islamabad | Surgeon-Led Clinic',
    description:
      'Learn about Hair Transplant Institute in Islamabad, a surgeon-led hair restoration clinic founded by Dr. Humayun.',
    crumb: 'About Us',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Hair Transplant Institute Islamabad',
    description: 'Privacy policy and patient confidentiality standards of Hair Transplant Institute, Islamabad.',
    crumb: 'Privacy Policy',
    sitemap: true,
  },
  [COST_PAGE_PATH]: {
    title: 'Hair Transplant Cost in Pakistan 2026 | HTI Islamabad',
    description:
      'How much does a hair transplant cost in Pakistan? See what decides the price, FUE vs DHI vs FUT, and how to get your quote from Dr. Humayun in Islamabad.',
    crumb: 'Hair Transplant Cost',
  },
  '/blog': {
    title: 'Hair Transplant Blog & Patient Guides | HTI Islamabad',
    description:
      'Surgeon-reviewed hair transplant guides from HTI Islamabad & Peshawar covering FUE, FUT, recovery timelines, beard restoration, PRP, and cost factors.',
    crumb: 'Blog',
  },
  '/admin/blog': {
    title: 'Blog Admin Studio | Hair Transplant Institute',
    description: 'Authorized blog publishing and content studio for HTI.',
    crumb: 'Blog Admin',
    sitemap: false,
    canonical: null,
    robots: 'noindex, nofollow',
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

function toAbsoluteUrl(assetUrl) {
  if (!assetUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(assetUrl)) return assetUrl;
  return `${SITE_URL}${assetUrl.startsWith('/') ? assetUrl : `/${assetUrl}`}`;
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
  let p = (pathname || '/').split('?')[0].split('#')[0].toLowerCase();
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p || '/';
}

// ---------- route table ----------

export function listRoutes() {
  const routes = Object.keys(STATIC_PAGES).map((path) => ({
    path,
    inSitemap: STATIC_PAGES[path].sitemap !== false,
    priority:
      path === '/'
        ? '1.0'
        : path === COST_PAGE_PATH ||
            path === '/doctors' ||
            path === '/services' ||
            path === '/fellowship'
          ? '0.9'
          : path === '/blog' || path === '/videos' || path === '/gallery'
            ? '0.8'
            : path === '/privacy-policy'
              ? '0.3'
              : '0.7',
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
  blogPosts.forEach((post) =>
    routes.push({ path: `/blog/${post.slug}`, inSitemap: true, priority: '0.8' })
  );
  clinicVideos.forEach((video) =>
    routes.push({ path: `/videos/${video.slug}`, inSitemap: true, priority: '0.8' })
  );
  return routes;
}

export const NOT_FOUND_SEO = {
  title: 'Page Not Found | Hair Transplant Institute Islamabad',
  description: 'This page could not be found. Visit the Hair Transplant Institute homepage.',
  canonical: null,
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: SITE_NAME,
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
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: clinicVideos.map((vid, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${SITE_URL}/videos/${vid.slug}`,
              item: {
                '@type': 'VideoObject',
                name: vid.title,
                description: trim(vid.metaDescription || vid.desc, 160),
                thumbnailUrl: [getYoutubeThumbnail(vid.youtubeId)],
                uploadDate: vid.uploadDate,
                embedUrl: getYoutubeEmbedUrl(vid.youtubeId, false),
                contentUrl: getYoutubeWatchUrl(vid.youtubeId),
                ...(vid.isoDuration ? { duration: vid.isoDuration } : {}),
                publisher: {
                  '@type': 'MedicalClinic',
                  name: SITE_NAME,
                  url: SITE_URL + '/',
                },
              },
            })),
          },
        },
        '/contact': {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
        },
        '/doctors': {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/' },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: doctors.map((doc, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Physician',
                name: clean(doc.fullName || doc.name),
                honorificPrefix: 'Dr.',
                jobTitle: clean(doc.title),
                url: `${SITE_URL}/doctor/${doc.id}`,
                medicalSpecialty: ['PlasticSurgery', 'HairRestoration'],
                worksFor: { '@type': 'MedicalClinic', name: SITE_NAME, url: SITE_URL + '/' },
              },
            })),
          },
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
        '/blog': {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          publisher: { '@type': 'MedicalClinic', name: SITE_NAME, url: SITE_URL + '/' },
          blogPost: blogPosts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.h1,
            url: `${SITE_URL}/blog/${post.slug}`,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt || post.publishedAt,
          })),
        },
      };
      jsonLd = extraSchemas[path] ? [crumbs, extraSchemas[path]] : crumbs;
    }
  }

  let m;
  if (!page && (m = path.match(/^\/service\/([^/]+)$/))) {
    const s = servicesData.find((x) => x.id.toLowerCase() === m[1]);
    if (s) {
      const baseTitle = s.title.length < 22 ? `${s.title} Hair Treatment in Islamabad` : `${s.title} in Islamabad`;
      page = {
        title: withSuffix(baseTitle, ' | HTI'),
        description: trim(`${s.description} Surgeon-led care at Hair Transplant Institute, Islamabad.`, 158),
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
    const d = doctors.find((x) => x.id.toLowerCase() === m[1]);
    if (d) {
      const info = DOCTOR_SEO[d.id] || {
        fullName: clean(d.fullName || d.name),
        title: `${clean(d.fullName || d.name)} | Hair Transplant Surgeon in Islamabad`,
        description: clean(d.heroSummary || d.title),
        memberOf: [],
        knowsAbout: ['Hair Restoration Surgery', 'FUE Hair Transplant'],
      };
      page = {
        title: info.title || `${info.fullName} | Hair Transplant Surgeon in Islamabad`,
        description: info.description,
        ogType: 'profile',
      };
      jsonLd = [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Doctors', path: '/doctors' },
          { name: info.fullName, path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: info.fullName,
          honorificPrefix: 'Dr.',
          jobTitle: clean(d.title),
          description: info.description,
          url: SITE_URL + path,
          image: `${SITE_URL}/hti-preview.jpg`,
          medicalSpecialty: ['PlasticSurgery', 'HairRestoration'],
          knowsAbout: info.knowsAbout,
          ...(info.awards ? { award: info.awards } : {}),
          ...(info.credentials
            ? {
                hasCredential: info.credentials.map((cred) => ({
                  '@type': 'EducationalOccupationalCredential',
                  name: cred,
                })),
              }
            : {}),
          memberOf: info.memberOf.map((org) => ({
            '@type': 'MedicalOrganization',
            name: org,
          })),
          worksFor: {
            '@type': 'MedicalClinic',
            name: SITE_NAME,
            url: SITE_URL + '/',
            telephone: '+92-51-8441444',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Plot No. 10, Street 25-A, F-6/2',
              addressLocality: 'Islamabad',
              postalCode: '44000',
              addressCountry: 'PK',
            },
          },
        },
      ];
    }
  }

  if (!page && (m = path.match(/^\/patient-details\/([^/]+)$/))) {
    const matchedKey = Object.keys(patientDetailsData).find((k) => k.toLowerCase() === m[1]);
    const p = matchedKey ? patientDetailsData[matchedKey] : null;
    if (p) {
      const named = p.name && clean(p.name).toLowerCase() !== 'patient';
      const heading = named
        ? `${clean(p.name)} Hair Transplant Result`
        : clean(p.title || 'Hair Transplant Case Study');
      page = {
        title: withSuffix(heading, ' | HTI Islamabad'),
        description: trim(
          `${clean(p.description)} Verified clinical before and after photographs from Hair Transplant Institute, Islamabad.`,
          158
        ),
      };
      jsonLd = [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
          { name: named ? clean(p.name) : clean(p.title || 'Case Study'), path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          about: p.procedure || 'Hair Transplant Restoration',
          publisher: { '@type': 'MedicalClinic', name: SITE_NAME, url: SITE_URL + '/' },
        },
      ];
    }
  }

  if (!page && (m = path.match(/^\/blog\/([^/]+)$/))) {
    const post = blogPosts.find((b) => b.slug.toLowerCase() === m[1]);
    if (post) {
      const coverUrl = toAbsoluteUrl(
        post.coverImage || resolveBlogCoverImage(post.coverPreset, post.coverUrl)
      );
      page = {
        title: post.seoTitle || withSuffix(post.h1, ' | HTI Blog'),
        description: trim(post.metaDescription || post.excerpt, 158),
        ogType: 'article',
        ogImage: coverUrl,
        ogImageAlt: post.coverAlt || post.h1,
      };
      const blogSchemas = [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.categoryLabel, path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.h1,
          description: page.description,
          url: SITE_URL + path,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          articleSection: post.categoryLabel,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': SITE_URL + path,
          },
          image: coverUrl,
          author: {
            '@type': 'Physician',
            name: post.authorName,
            url: `${SITE_URL}/doctor/${post.authorId}`,
          },
          publisher: {
            '@type': 'MedicalClinic',
            name: SITE_NAME,
            url: SITE_URL + '/',
          },
        },
      ];
      if (Array.isArray(post.faq) && post.faq.length > 0) {
        blogSchemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        });
      }
      jsonLd = blogSchemas;
    }
  }

  if (!page && (m = path.match(/^\/videos\/([^/]+)$/))) {
    const video = clinicVideos.find((v) => v.slug.toLowerCase() === m[1]);
    if (video) {
      const catLabel =
        VIDEO_CATEGORIES.find((c) => c.id === video.category)?.label || 'Clinic Videos';
      const thumbUrl = getYoutubeThumbnail(video.youtubeId);
      page = {
        title: video.seoTitle || withSuffix(video.title, ' | HTI Video'),
        description: trim(video.metaDescription || video.desc, 158),
        ogType: 'video.other',
        ogImage: thumbUrl,
        ogImageAlt: video.title,
      };
      jsonLd = [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Videos', path: '/videos' },
          { name: catLabel, path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: video.title,
          description: page.description,
          thumbnailUrl: [thumbUrl],
          uploadDate: video.uploadDate,
          embedUrl: getYoutubeEmbedUrl(video.youtubeId, false),
          contentUrl: getYoutubeWatchUrl(video.youtubeId),
          ...(video.isoDuration ? { duration: video.isoDuration } : {}),
          ...(Array.isArray(video.topics) && video.topics.length > 0
            ? { keywords: video.topics.join(', ') }
            : {}),
          publisher: {
            '@type': 'MedicalClinic',
            name: SITE_NAME,
            url: SITE_URL + '/',
            logo: {
              '@type': 'ImageObject',
              url: DEFAULT_OG_IMAGE,
            },
          },
          potentialAction: {
            '@type': 'WatchAction',
            target: SITE_URL + path,
          },
        },
      ];
    }
  }

  if (!page) return NOT_FOUND_SEO;

  return {
    title: page.title,
    description: page.description,
    canonical: page.canonical === null ? null : SITE_URL + (path === '/' ? '/' : path),
    ogType: page.ogType || 'website',
    ogImage: page.ogImage || DEFAULT_OG_IMAGE,
    ogImageAlt: page.ogImageAlt || page.title,
    robots:
      page.robots ||
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    jsonLd,
  };
}
