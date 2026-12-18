// src/blogData.js
// Central repository for HTI Blog posts.
// HOW TO ADD A NEW BLOG POST:
// 1. Optimize your cover image to 768x512 WebP (< 80 KB) in src/Images/opt/blog/ and import it below.
// 2. Append a new post object to `blogPosts` following the exact field schema below.
// 3. Run `npm run build` — prerender + sitemap.xml + BlogPosting JSON-LD update automatically!

import fueGuideCover from './Images/opt/blog/fue-guide.webp';
import recoveryCover from './Images/opt/blog/recovery-timeline.webp';
import prpExosomesCover from './Images/opt/blog/prp-exosomes.webp';
import facialHairCover from './Images/opt/blog/facial-hair.webp';

export const BLOG_COVER_MAP = {
  fue: fueGuideCover,
  recovery: recoveryCover,
  prp: prpExosomesCover,
  facial: facialHairCover,
};

export function resolveBlogCoverImage(coverPreset, coverUrl) {
  if (coverPreset === 'custom' && coverUrl && /^https?:\/\/|^\/assets\//i.test(coverUrl)) {
    return coverUrl;
  }
  return BLOG_COVER_MAP[coverPreset] || fueGuideCover;
}

export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Articles' },
  { id: 'methods', label: 'FUE & FUT Methods' },
  { id: 'facial-hair', label: 'Facial Hair' },
  { id: 'supportive-care', label: 'Supportive Care' },
  { id: 'recovery-cost', label: 'Recovery & Cost' },
];

export const MEDICAL_DISCLAIMER =
  'Medical Disclaimer: This article is published for general patient education only. It does not constitute a formal medical diagnosis, substitute for an in-person clinical scalp examination, or guarantee identical individual graft survival, density, or healing speed. All surgical plans at Hair Transplant Institute Islamabad and Peshawar are individualized after direct surgeon evaluation.';

export const blogPosts = [
  {
    slug: 'fue-hair-transplant-islamabad',
    seoTitle: 'FUE Hair Transplant in Islamabad: Graft Planning & Design | HTI',
    metaDescription:
      'Learn how FUE hair transplant works in Islamabad: candidacy assessment, donor preservation, natural hairline design, and surgeon-led safety at HTI.',
    h1: 'FUE Hair Transplant in Islamabad: Procedure, Graft Planning & Natural Hairline Design',
    categoryId: 'methods',
    categoryLabel: 'FUE & FUT Methods',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-16',
    readTime: '6 min read',
    authorId: 'm-humayun-mohmand',
    authorName: 'Dr. Mohammad Humayun Mohmand',
    authorCredentials: 'MBBS, FRCS (Ed), ABHRS, FISHRS',
    reviewedBy: 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
    coverPreset: 'fue',
    coverUrl: '',
    coverImage: fueGuideCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt:
      'Clinical follicular unit extraction (FUE) hair restoration planning session at HTI Islamabad',
    excerpt:
      'Understanding micro-punch follicular extraction, safe donor zone boundaries, and why hairline angulation matters more than inflated graft numbers.',
    featured: true,
    keyTakeaways: [
      'True FUE extracts intact 1- to 4-hair follicular units individually from the safe permanent donor scalp without a linear scar.',
      'Over-harvesting the donor area for artificial mega-session targets permanently thins the back of the head and limits future options.',
      'Natural front-edge realism relies on single-hair grafts placed at irregular micro-angles rather than straight lines.',
    ],
    sections: [
      {
        id: 'what-is-fue',
        heading: 'What FUE Hair Restoration Actually Involves',
        paragraphs: [
          'Follicular Unit Extraction (FUE) is a minimally invasive surgical technique in which individual follicular groupings are harvested one by one from the occipital and parietal donor scalp using precision micro-punches typically measuring 0.75 mm to 0.9 mm in diameter.',
          'Because no linear strip of scalp is removed, healing leaves tiny pinpoint dots that fade into surrounding hair within days, making FUE popular among patients in Islamabad and Peshawar who prefer shorter hairstyles.',
        ],
        bullets: [
          'Local anesthesia keeps the patient comfortable and awake throughout the day.',
          'Extracted follicles are hydrated in chilled holding solution and sorted under stereo-microscopes by hair-per-graft count.',
          'Recipient sites are created first by the lead surgeon to dictate angle, depth, direction, and natural whorl geometry.',
        ],
      },
      {
        id: 'candidacy-and-planning',
        heading: 'Evaluating Candidacy, Donor Density & Future Hair Loss',
        paragraphs: [
          'A successful FUE procedure begins long before the first extraction. During consultation, a board-certified surgeon measures donor density (follicular units per square centimeter), hair shaft caliber, scalp laxity, and the stability of androgenetic alopecia.',
        ],
        subsections: [
          {
            heading: 'Why Donor Preservation Comes First',
            paragraphs: [
              'Every person has a finite permanent donor reserve. Harvesting too many grafts in a single aggressive session creates a moth-eaten appearance in the back of the scalp and compromises blood supply to newly implanted grafts.',
            ],
          },
          {
            heading: 'Preparing for Your Islamabad Consultation',
            paragraphs: [
              'Bring a brief list of current medications, past scalp treatments such as minoxidil or finasteride, and clear family hair-loss history so your surgeon can design a hairline that ages naturally over the next 20 years.',
            ],
          },
        ],
      },
      {
        id: 'natural-hairline-design',
        heading: 'How Surgeons Build an Age-Appropriate Hairline',
        paragraphs: [
          'Unnatural transplants almost always fail in three predictable ways: a flat ruler-straight front border, multi-hair grafts placed in the first millimeter, or steep vertical angulation that causes hairs to stick upright.',
        ],
        numbered: [
          'Zone 1 (Transition Line): Exclusively fine single-hair follicular units placed in subtle macro- and micro-irregularities.',
          'Zone 2 (Framing Density): Soft two-hair units angled gently forward (15 to 25 degrees) to create visual fullness.',
          'Mid-Scalp & Temporal Peaks: Blended three- and four-hair units supporting bridge coverage without starving the crown.',
        ],
      },
      {
        id: 'surgeon-vs-technician',
        heading: 'Why Surgeon-Led Care Matters in Pakistan',
        paragraphs: [
          'International societies including the ISHRS warn patients against unlicensed clinics where non-physician technicians harvest and design the hairline independently. At Hair Transplant Institute (HTI), diagnosis, hairline blueprint, donor distribution, and site creation remain directly in the hands of FRCS and FCPS surgeons.',
        ],
      },
    ],
    internalLinks: [
      { label: 'Explore Follicular Unit Extraction (FUE)', to: '/service/follicular-unit-extraction' },
      { label: 'Compare FUE & FUT Procedures', to: '/services' },
      { label: 'View Verified Before & After Results', to: '/gallery' },
      { label: 'Hair Transplant Cost in Pakistan', to: '/hair-transplant-cost-pakistan' },
    ],
    faq: [
      {
        q: 'How many grafts are typical for an FUE hairline in Islamabad?',
        a: 'Early hairline and frontal recession typically require 1,800 to 2,600 grafts, while broader frontal-to-midscalp coverage often ranges between 2,800 and 4,000+ grafts depending on safe donor density.',
      },
      {
        q: 'When can I return to office work after FUE surgery?',
        a: 'Most desk-based patients resume light work within 3 to 5 days once donor soreness settles and swelling subsides, though heavy gym workouts wait 14 days.',
      },
    ],
  },
  {
    slug: 'hair-transplant-recovery-timeline',
    seoTitle: 'Hair Transplant Recovery Timeline: Day 1 to 12 Months | HTI',
    metaDescription:
      'Complete week-by-week hair transplant recovery guide: first wash, crust shedding, shock loss phase, and realistic month 3 to month 12 growth.',
    h1: 'Hair Transplant Recovery Timeline: Day 1 to 12 Months After Surgery',
    categoryId: 'recovery-cost',
    categoryLabel: 'Recovery & Cost',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-16',
    readTime: '7 min read',
    authorId: 'dr-shahrukh',
    authorName: 'Dr. Shahrukh Mohmand',
    authorCredentials: 'MBBS, FCPS (Plastic Surgery), ISHRS',
    reviewedBy: 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
    coverPreset: 'recovery',
    coverUrl: '',
    coverImage: recoveryCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt:
      'Post-operative healing stages and scalp assessment during hair restoration recovery',
    excerpt:
      'Know what is normal at each stage of healing—from gentle saline care in week one to temporary shedding at week three and mature density at one year.',
    featured: false,
    keyTakeaways: [
      'Tiny crusts around newly placed grafts dissolve cleanly with gentle clinic-guided washing between days 7 and 10.',
      'Temporary shedding of transplanted hair shafts around weeks 2 to 6 is a normal resting phase, not graft failure.',
      'Visible new sprouts appear around months 3 to 4, thickening noticeably through months 8 to 12.',
    ],
    sections: [
      {
        id: 'days-1-to-10',
        heading: 'Days 1 to 10: Protecting Newly Placed Grafts',
        paragraphs: [
          'The first 72 hours after FUE or FUT are dedicated to letting fibrin naturally anchor every transplanted follicle into its recipient micro-channel. Sleeping elevated on two pillows reduces forehead swelling.',
        ],
        numbered: [
          'Days 1–2: Keep the recipient zone completely dry and untouched; mist only with sterile saline if instructed.',
          'Days 3–5: Begin gentle lather-patting washes using mild clinic-recommended shampoo—never direct high-pressure shower streams.',
          'Days 7–10: Crusts soften and shed smoothly during warm soaking washes without picking or scratching.',
        ],
      },
      {
        id: 'weeks-2-to-8',
        heading: 'Weeks 2 to 8: The Normal Shedding ("Shock Loss") Phase',
        paragraphs: [
          'Nearly every patient experiences anxiety around week three when transplanted hair shafts fall out during washing. This shedding happens because the follicle root briefly enters telogen rest before manufacturing a permanent hair shaft.',
        ],
        bullets: [
          'The living dermal papilla stays safely beneath the skin surface.',
          'Gentle exercise like brisk walking can resume at week two, with heavy weights clearing around week three.',
          'Protect the healing scalp from harsh direct midday sun using a loose breathable cap after day 10.',
        ],
      },
      {
        id: 'months-3-to-12',
        heading: 'Months 3 to 12: Emergence, Calibration & Full Maturation',
        paragraphs: [
          'Hair restoration rewards patience. Early growth looks fine and slightly wispy before thickening and softening into your natural curl and texture.',
        ],
        subsections: [
          {
            heading: 'Months 3 to 5 (Early Sprouts)',
            paragraphs: [
              'Fine new hairs pierce the skin steadily—often starting unevenly across left and right temples before catching up.',
            ],
          },
          {
            heading: 'Months 6 to 12 (Caliber & Final Framing)',
            paragraphs: [
              'Approximately 60% to 70% of visual framing arrives by month 6, while crown thickening and full shaft diameter maturity continue through month 12 to 14.',
            ],
          },
        ],
      },
      {
        id: 'factors-affecting-cost-and-planning',
        heading: 'Planning Post-Op Follow-Ups & Budgeting',
        paragraphs: [
          'Choose a clinic that builds scheduled follow-up checks into your surgical fee rather than disappearing after surgery day. Patients traveling to Islamabad from overseas or other cities also receive structured WhatsApp photo check-ins.',
        ],
      },
    ],
    internalLinks: [
      { label: 'See Hair Transplant Cost in Pakistan', to: '/hair-transplant-cost-pakistan' },
      { label: 'Explore Linear Strip (FUT)', to: '/service/linear-strip-excision-fut' },
      { label: 'Book a Follow-Up or Consultation', to: '/contact' },
    ],
    faq: [
      {
        q: 'When can I wear a helmet or tight cap after hair transplant?',
        a: 'Wear only loose caps that sit lightly over the forehead after day 7 to 10, and avoid tight motorbike helmets or compression headwear for at least 3 full weeks.',
      },
      {
        q: 'Can I wash my scalp normally after 14 days?',
        a: 'Yes. By day 14, grafts are securely vascularized and most patients return to normal gentle fingertip massaging during washing.',
      },
    ],
  },
  {
    slug: 'prp-exosomes-supportive-hair-care',
    seoTitle: 'PRP, PRF & Exosomes for Hair Loss in Islamabad | HTI',
    metaDescription:
      'Evidence-based guide to PRP, PRF, Regenera Activa, and Exosomes for hair thinning and post-transplant graft support at HTI Islamabad.',
    h1: 'PRP, PRF & Exosomes After Hair Transplant: Do Regenerative Treatments Help?',
    categoryId: 'supportive-care',
    categoryLabel: 'Supportive Care',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-16',
    readTime: '5 min read',
    authorId: 'm-humayun-mohmand',
    authorName: 'Dr. Mohammad Humayun Mohmand',
    authorCredentials: 'MBBS, FRCS (Ed), ABHRS, FISHRS',
    reviewedBy: 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
    coverPreset: 'prp',
    coverUrl: '',
    coverImage: prpExosomesCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt:
      'Regenerative PRP, PRF, and exosome supportive hair therapy preparation in clinic',
    excerpt:
      'Separating marketing hype from clinical science: when platelet-rich plasma, PRF, or exosomes help stabilize native thinning hair.',
    featured: false,
    keyTakeaways: [
      'Supportive regenerative therapies strengthen miniaturizing existing follicles; they cannot revive completely bald scarred skin.',
      'Combining targeted PRP or PRF around a hair transplant can support post-op scalp recovery and protect native non-transplanted hair.',
      'Consistent medical evaluation determines whether non-surgical maintenance alone or combined FUE surgery makes more sense.',
    ],
    sections: [
      {
        id: 'what-regenerative-treatments-do',
        heading: 'How Regenerative Scalp Therapies Work',
        paragraphs: [
          'Platelet-Rich Plasma (PRP), Platelet-Rich Fibrin (PRF), and exosome-based scalp protocols deliver concentrated autologous or bio-signaling growth factors around hair follicles experiencing early androgenetic miniaturization.',
          'Rather than creating brand-new follicles from empty skin, these treatments improve perifollicular microcirculation and prolong the active anagen growth phase of weakened native hairs.',
        ],
        bullets: [
          'PRP uses double-spin centrifugation of the patient’s own blood to concentrate platelet growth factors.',
          'PRF uses gentler spinning without anticoagulants for a sustained slower release matrix.',
          'Exosome formulations provide cell-free regenerative signaling messengers selected for appropriate non-surgical cases.',
        ],
      },
      {
        id: 'when-surgery-vs-non-surgical',
        heading: 'When Non-Surgical Care Helps vs. When Transplant Is Needed',
        paragraphs: [
          'A clear diagnosis prevents wasted sessions. If hair follicles are completely lost across a receding hairline or shiny crown, regenerative injections alone will not restore lost density—FUE or FUT transplantation is required.',
          'Conversely, younger patients with diffuse early thinning often stabilize existing volume through targeted medical therapy paired with spaced PRP/PRF or Regenera Activa.',
        ],
      },
      {
        id: 'protocol-safety-standards',
        heading: 'What to Verify Before Booking Any Scalp Treatment',
        paragraphs: [
          'Always ask whether sterile single-use kits are opened in front of you, which concentration system is used, and whether a qualified physician assesses your scalp pattern prior to starting a multi-session plan.',
        ],
      },
    ],
    internalLinks: [
      { label: 'Explore PRP & PRF Therapy', to: '/service/prp-prf' },
      { label: 'Explore Exosome Hair Therapy', to: '/service/exosomes' },
      { label: 'Explore Regenera Activa', to: '/service/regenera-activa' },
      { label: 'Consult Dr. Humayun Mohmand', to: '/doctor/m-humayun-mohmand' },
    ],
    faq: [
      {
        q: 'How many PRP sessions are usually recommended?',
        a: 'Initial stabilization protocols typically involve 3 monthly sessions followed by clinical reassessment every 4 to 6 months.',
      },
      {
        q: 'Does PRP replace daily hair-loss medication?',
        a: 'Not always. PRP works best as a complementary partner alongside evidence-based medical management tailored by your doctor.',
      },
    ],
  },
  {
    slug: 'beard-eyebrow-hair-restoration-guide',
    seoTitle: 'Beard & Eyebrow Hair Transplant Guide Islamabad | HTI',
    metaDescription:
      'How surgeons restore patchy beards, moustaches, and thin eyebrows using single-hair FUE grafts and ultra-flat facial angulation at HTI.',
    h1: 'Beard, Moustache & Eyebrow Hair Restoration: Candidacy, Angulation & Healing',
    categoryId: 'facial-hair',
    categoryLabel: 'Facial Hair',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-16',
    readTime: '5 min read',
    authorId: 'dr-shahrukh',
    authorName: 'Dr. Shahrukh Mohmand',
    authorCredentials: 'MBBS, FCPS (Plastic Surgery), ISHRS',
    reviewedBy: 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
    coverPreset: 'facial',
    coverUrl: '',
    coverImage: facialHairCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt:
      'Precision single-hair facial and eyebrow restoration design at HTI Islamabad',
    excerpt:
      'Why facial hair restoration requires ultra-flat site creation, strict single-hair graft sorting, and artistic symmetry.',
    featured: false,
    keyTakeaways: [
      'Eyebrow and cheek border transplants require nearly flat (5 to 15 degree) exit angles so hairs lie naturally against skin.',
      'Selecting fine single-hair donor follicles avoids coarse multi-hair tufts in delicate eyebrow arches.',
      'Minor facial redness and crusting resolve cleanly over the first 7 to 10 days.',
    ],
    sections: [
      {
        id: 'precision-facial-angulation',
        heading: 'Why Facial Hair Demands Different Angulation Than Scalp Hair',
        paragraphs: [
          'Scalp hairs exit at moderate angles, whereas cheek, jawline, moustache, and eyebrow hairs lie nearly flush against the skin surface. Placing grafts too upright in the face creates stiff, bristly growth that looks noticeably unnatural.',
          'At HTI, fine custom blades create ultra-shallow directional channels mirroring native whorl changes from the inner eyebrow head outward to the lateral arch, or down the cheek into the jawline.',
        ],
      },
      {
        id: 'donor-selection-and-symmetry',
        heading: 'Graft Caliber Selection & Scar Camouflage',
        paragraphs: [
          'Facial hair restoration addresses congenital patchiness as well as burn, trauma, or cleft-lip scars where normal hair follicles were lost. Careful test-graft density planning ensures even uptake even through thicker fibrous scar tissue.',
        ],
        bullets: [
          '1-hair grafts form feathered cheek boundaries and natural eyebrow arches.',
          '2-hair grafts add denser central beard body along the chin and jawline where indicated.',
          'Eyebrow transplant patients trim growing hairs periodically since scalp donor follicles retain scalp growth cycles.',
        ],
      },
      {
        id: 'recovery-and-grooming',
        heading: 'Healing & Grooming After Facial Hair Surgery',
        paragraphs: [
          'Patients avoid wet shaving over transplanted facial zones for approximately 3 to 4 weeks until recipient channels are completely healed and calm, relying on gentle saline sprays and light scissor trimming once advised.',
        ],
      },
    ],
    internalLinks: [
      {
        label: 'Beard, Eyebrow & Moustache Services',
        to: '/service/eyebrow-beard-moustache-transplants',
      },
      { label: 'Corrective & Scar Repair Transplants', to: '/service/corrective-hair-transplant' },
      { label: 'Meet Dr. Shahrukh Mohmand', to: '/doctor/dr-shahrukh' },
    ],
    faq: [
      {
        q: 'Can facial hair grow through old burn or accident scars?',
        a: 'In many cases, yes. A surgeon checks scar vascularity and thickness in person to design a conservative, well-spaced graft density with reliable blood supply.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug) {
  const normalized = String(slug || '').toLowerCase().trim();
  return blogPosts.find((p) => p.slug.toLowerCase() === normalized);
}

export function getRelatedPosts(currentSlug, limit = 3) {
  const current = getBlogPostBySlug(currentSlug);
  const others = blogPosts.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.categoryId === current.categoryId);
  const diffCategory = others.filter((p) => p.categoryId !== current.categoryId);
  return [...sameCategory, ...diffCategory].slice(0, limit);
}
