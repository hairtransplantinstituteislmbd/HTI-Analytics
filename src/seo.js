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
  title: 'Hair Transplant in Islamabad | Best Clinic & FUE, FUT, DHI',
  description:
    'Looking for the best hair transplant clinic in Islamabad? HTI offers surgeon-led FUE, DHI, FUT & Sapphire FUE hair transplants in Islamabad. Book today.',
  keywords:
    'hair transplant in Islamabad, hair transplant cost in Islamabad, best hair transplant clinic in Islamabad, best hair transplant doctor in Islamabad, FUE hair transplant Islamabad, DHI hair transplant Islamabad, FUT hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, beard transplant Islamabad, hair transplant near me Islamabad',
};

export const FELLOWSHIP_FAQS = [
  {
    q: 'What is the ISHRS Fellowship Training Program?',
    a: 'The ISHRS Fellowship Training Program is a formal, structured hair restoration surgery fellowship overseen by the International Society of Hair Restoration Surgery. Programs generally run 9 to 12 months with a minimum of 70 supervised surgical cases per fellow.',
  },
  {
    q: 'How do you become a hair transplant surgeon?',
    a: 'Physicians typically complete their medical degree and surgical or clinical training, then pursue dedicated hair transplant training for doctors through an accredited program such as an ISHRS fellowship. Mentored hands-on cases, ethics, and surgical evaluation prepare doctors for independent practice.',
  },
  {
    q: 'Are there ISHRS-approved fellowship training directors in Pakistan?',
    a: 'Yes. Dr. Mohammad Humayun Mohmand (FRCS, FISHRS, ABHRS) is an ISHRS-approved Fellowship Training Director in Islamabad, Pakistan, supervising hands-on hair transplant fellowship education at Hair Transplant Institute (HTI).',
  },
  {
    q: 'What does FISHRS (Fellow of ISHRS) mean?',
    a: 'FISHRS stands for Fellow of the International Society of Hair Restoration Surgery, an elite credential awarded to experienced physicians who meet strict educational, surgical, and ethical standards in hair restoration surgery.',
  },
];

const SERVICE_SEO_OVERRIDES = {
  'follicular-unit-extraction': {
    title: 'FUE Hair Transplant Islamabad | Sapphire FUE & DHI | HTI',
    description:
      'Surgeon-led FUE hair transplant in Islamabad, including Sapphire FUE & DHI options. Natural hairlines with no linear scar at HTI Islamabad, Pakistan.',
    keywords:
      'FUE hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, DHI hair transplant Islamabad, hair transplant in Islamabad, best hair transplant clinic in Islamabad',
  },
  'linear-strip-excision-fut': {
    title: 'FUT Hair Transplant Islamabad | Linear Strip Surgery | HTI',
    description:
      'High-yield FUT hair transplant in Islamabad with trichophytic closure for fine donor healing. Performed by ISHRS-trained surgeons at HTI Pakistan.',
    keywords:
      'FUT hair transplant Islamabad, hair transplant in Islamabad, linear strip excision Islamabad, best hair transplant clinic in Islamabad',
  },
  'hybrid-combo-fut-fue': {
    title: 'Hybrid FUT + FUE Hair Transplant Islamabad | HTI Clinic',
    description:
      'Maximize graft yield with Hybrid FUT + FUE hair transplant in Islamabad. Surgeon-led giga-sessions tailored for advanced hair loss at HTI Pakistan.',
    keywords:
      'FUE hair transplant Islamabad, FUT hair transplant Islamabad, Hybrid hair transplant Islamabad, hair transplant in Islamabad',
  },
  'eyebrow-beard-moustache-transplants': {
    title: 'Beard & Eyebrow Transplant Islamabad | Facial Hair | HTI',
    description:
      'Natural beard transplant and eyebrow transplant in Islamabad by board-certified surgeons. Precision angle placement for lasting facial hair density.',
    keywords:
      'beard transplant Islamabad, eyebrow transplant Islamabad, moustache transplant Islamabad, facial hair transplant Pakistan, hair transplant in Islamabad',
  },
};

const DOCTOR_SEO = {
  'm-humayun-mohmand': {
    fullName: 'Dr. Mohammad Humayun Mohmand',
    title: 'Dr. Humayun Mohmand | Best Hair Transplant Doctor Islamabad',
    description:
      'Dr. Mohammad Humayun Mohmand (FRCS, FISHRS Fellow of ISHRS, ABHRS) is an ISHRS-approved fellowship training director & top surgeon in Islamabad.',
    keywords:
      'best hair transplant doctor in Islamabad, FISHRS fellow of ISHRS, ISHRS approved fellowship training directors, ISHRS fellowship Pakistan, hair transplant fellowship Islamabad',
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
      'FUE Hair Transplant Islamabad',
      'FUT Hair Transplant Islamabad',
      'DHI Hair Transplant Islamabad',
      'Sapphire FUE Hair Transplant Pakistan',
      'Beard & Eyebrow Transplant Islamabad',
      'ISHRS Fellowship Training Program',
      'Natural Hairline Design & Trichophytic Closure',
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
    title: 'Dr. Shahrukh Mohmand (FCPS) | Hair Transplant Doctor HTI',
    description:
      'Dr. Shahrukh Mohmand (FCPS) is a plastic & hair restoration surgeon at HTI Islamabad, specializing in FUE hair transplant Islamabad and natural hairlines.',
    keywords:
      'best hair transplant doctor in Islamabad, FUE hair transplant Islamabad, hair restoration surgeon Islamabad, best hair transplant clinic in Islamabad',
    memberOf: [
      'College of Physicians and Surgeons of Pakistan (FCPS)',
      'International Society of Hair Restoration Surgery (ISHRS)',
      'Pakistan Association of Plastic Surgeons (PAPS)',
      'ICOPLAST',
      'Hair Restoration Society of Pakistan (HRSP)',
    ],
    knowsAbout: [
      'FUE Hair Transplant Islamabad',
      'Natural Hairline Design',
      'Crown & Midscalp Restoration',
      'Aesthetic & Reconstructive Plastic Surgery',
    ],
  },
};

const STATIC_PAGES = {
  '/': HOME,
  '/services': {
    title: 'Hair Transplant in Islamabad | FUE, FUT, DHI & Beard | HTI',
    description:
      'Explore hair transplant services in Islamabad: FUE, FUT, DHI, Sapphire FUE, Hybrid, beard & eyebrow transplants, and regenerative PRP care at HTI.',
    keywords:
      'hair transplant in Islamabad, FUE hair transplant Islamabad, DHI hair transplant Islamabad, FUT hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, beard transplant Islamabad, eyebrow transplant Islamabad, best hair transplant clinic in Islamabad',
    crumb: 'Services (FUT & FUE)',
  },
  '/fellowship': {
    title: 'ISHRS Fellowship Training Program | Hair Transplant | HTI',
    description:
      'Apply to an ISHRS-approved hair restoration surgery fellowship in Islamabad, Pakistan. Hair transplant training for doctors led by a FISHRS director.',
    keywords:
      'ISHRS fellowship, ISHRS fellowship training program, hair transplant fellowship, hair restoration surgery fellowship, hair transplant training for doctors, ISHRS approved fellowship training directors, ISHRS fellowship Pakistan, hair transplant fellowship Islamabad, how to become a hair transplant surgeon, FISHRS fellow of ISHRS',
    crumb: 'ISHRS Fellowship',
  },
  '/gallery': {
    title: 'Hair Transplant Before & After Results Islamabad | HTI',
    description:
      'View verified FUE, FUT & Hybrid hair transplant before and after results from the best hair transplant clinic in Islamabad, performed by surgeons.',
    keywords:
      'hair transplant in Islamabad, best hair transplant clinic in Islamabad, FUE hair transplant Islamabad, FUT hair transplant Islamabad',
    crumb: 'Gallery',
  },
  '/videos': {
    title: 'Hair Transplant Videos Islamabad | HTI Surgeon Insights',
    description:
      'Watch hair transplant videos from HTI Islamabad: FUE, FUT, DHI & Sapphire FUE insights, patient reviews, recovery advice and surgeon Q&A.',
    keywords:
      'hair transplant in Islamabad, FUE hair transplant Islamabad, FUT hair transplant Islamabad, hair transplant training for doctors, best hair transplant doctor in Islamabad',
    crumb: 'Videos',
  },
  '/contact': {
    title: 'Book Hair Transplant Consultation in Islamabad | Contact HTI',
    description:
      'Book your hair transplant consultation near you in Islamabad. Call 051-8441444 or WhatsApp HTI for FUE, DHI, FUT, cost quotes & fellowship inquiries.',
    keywords:
      'hair transplant near me Islamabad, hair transplant cost in Islamabad, hair transplant in Islamabad, ISHRS fellowship Pakistan',
    crumb: 'Contact',
  },
  '/location': {
    title: 'Hair Transplant Near Me Islamabad & Peshawar | HTI Clinic',
    description:
      'Visit Hair Transplant Institute in Sector F-6/2, Islamabad or our Peshawar branch. Directions, hours, phone & WhatsApp for hair transplant near you.',
    keywords:
      'hair transplant near me Islamabad, best hair transplant clinic in Islamabad, hair transplant in Islamabad, hair transplant clinic Peshawar',
    crumb: 'Location',
  },
  '/doctors': {
    title: 'Best Hair Transplant Doctors in Islamabad | Surgeons | HTI',
    description:
      'Meet the best hair transplant doctors in Islamabad: Dr. Mohammad Humayun Mohmand (FRCS, FISHRS Fellow of ISHRS) and Dr. Shahrukh Mohmand (FCPS).',
    keywords:
      'best hair transplant doctor in Islamabad, FISHRS fellow of ISHRS, ISHRS approved fellowship training directors, best hair transplant clinic in Islamabad',
    crumb: 'Doctors',
  },
  '/about-us': {
    title: 'Best Hair Transplant Clinic in Islamabad | About HTI',
    description:
      'Discover why patients choose HTI as the best hair transplant clinic in Islamabad. 25+ years of surgeon-led restoration led by Dr. Humayun, FISHRS.',
    keywords:
      'best hair transplant clinic in Islamabad, best hair transplant doctor in Islamabad, hair transplant in Islamabad, FISHRS fellow of ISHRS',
    crumb: 'About Us',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Hair Transplant Institute Islamabad',
    description: 'Privacy policy and patient confidentiality standards of Hair Transplant Institute, Islamabad.',
    keywords: 'Hair Transplant Institute Islamabad privacy policy',
    crumb: 'Privacy Policy',
    sitemap: true,
  },
  [COST_PAGE_PATH]: {
    title: 'Hair Transplant Cost in Islamabad & Pakistan 2026 | HTI',
    description:
      'Check hair transplant cost in Islamabad & Pakistan for 2026. Compare FUE, DHI, FUT & Sapphire FUE graft pricing factors and request a surgeon quote.',
    keywords:
      'hair transplant cost in Islamabad, hair transplant cost in Pakistan, FUE hair transplant Islamabad, DHI hair transplant Islamabad, FUT hair transplant Islamabad, Sapphire FUE hair transplant Pakistan',
    crumb: 'Hair Transplant Cost',
  },
  '/blog': {
    title: 'Hair Transplant Blog & Guides Islamabad | HTI Pakistan',
    description:
      'Surgeon-reviewed guides from HTI Islamabad covering FUE, DHI, FUT, Sapphire FUE, hair transplant cost, recovery timelines, beard & eyebrow care.',
    keywords:
      'hair transplant in Islamabad, FUE hair transplant Islamabad, DHI hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, hair transplant cost in Islamabad, beard transplant Islamabad, eyebrow transplant Islamabad',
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
  keywords: '',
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
          name: 'ISHRS Hair Restoration Surgery Fellowship Training Program',
          alternateName: 'Hair Transplant Fellowship Islamabad, Pakistan',
          description: page.description,
          url: SITE_URL + path,
          timeToComplete: 'P12M',
          educationalProgramMode: 'OnSite',
          occupationalCategory: 'Hair Restoration Surgeon / Physician',
          areaServed: [
            { '@type': 'Place', name: 'Worldwide' },
            { '@type': 'Country', name: 'Pakistan' },
            { '@type': 'City', name: 'Islamabad' },
          ],
          provider: {
            '@type': 'MedicalClinic',
            name: SITE_NAME,
            url: SITE_URL + '/',
          },
          recognizedBy: {
            '@type': 'MedicalOrganization',
            name: 'International Society of Hair Restoration Surgery (ISHRS)',
            url: 'https://ishrs.org/physicians/fellowship-training-programs/',
          },
          educationalCredentialAwarded: 'ISHRS Fellowship Training Completion',
          keywords: STATIC_PAGES['/fellowship'].keywords,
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
      const fellowshipFaq =
        path === '/fellowship'
          ? {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: FELLOWSHIP_FAQS.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.a,
                },
              })),
            }
          : null;
      jsonLd = extraSchemas[path]
        ? [crumbs, extraSchemas[path], ...(fellowshipFaq ? [fellowshipFaq] : [])]
        : crumbs;
    }
  }

  let m;
  if (!page && (m = path.match(/^\/service\/([^/]+)$/))) {
    const s = servicesData.find((x) => x.id.toLowerCase() === m[1]);
    if (s) {
      const override = SERVICE_SEO_OVERRIDES[s.id];
      const baseTitle = s.title.length < 22 ? `${s.title} Hair Treatment in Islamabad` : `${s.title} in Islamabad`;
      page = {
        title: override?.title || withSuffix(baseTitle, ' | HTI'),
        description:
          override?.description ||
          trim(`${s.description} Surgeon-led care at Hair Transplant Institute, Islamabad.`, 158),
        keywords:
          override?.keywords ||
          `${s.title} Islamabad, hair transplant in Islamabad, best hair transplant clinic in Islamabad`,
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
          keywords: page.keywords,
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
        title: `${clean(d.fullName || d.name)} | Best Hair Transplant Doctor Islamabad`,
        description: clean(d.heroSummary || d.title),
        keywords: 'best hair transplant doctor in Islamabad, hair transplant in Islamabad',
        memberOf: [],
        knowsAbout: ['Hair Restoration Surgery', 'FUE Hair Transplant Islamabad'],
      };
      page = {
        title: info.title || `${info.fullName} | Hair Transplant Surgeon in Islamabad`,
        description: info.description,
        keywords: info.keywords,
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
    keywords: page.keywords || '',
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
