// src/videosData.js
// Central repository for HTI clinic videos.
// Each video gets its own prerendered SEO watch page at /videos/:slug,
// VideoObject JSON-LD structured data, and an entry in /video-sitemap.xml.

export const VIDEO_LIBRARY_PUBLISHED_DATE = '2026-12-01T00:00:00+05:00';

export const VIDEO_CATEGORIES = [
  { id: 'all', label: 'All Videos' },
  { id: 'practice', label: 'Surgeon Talks & Practice' },
  { id: 'reviews', label: 'Patient Reviews' },
  { id: 'guides', label: 'Procedure Guides' },
];

export const clinicVideos = [
  {
    id: 'mT7svqX-yGg',
    youtubeId: 'mT7svqX-yGg',
    slug: 'dr-humayun-mohmand-hair-transplant-surgeon-islamabad',
    category: 'practice',
    doctorId: 'm-humayun-mohmand',
    title: 'Dr. Humayun Mohmand — Leading Hair Transplant Surgeon in Islamabad',
    seoTitle: 'Dr. Humayun Mohmand | Hair Transplant Surgeon Video | HTI',
    metaDescription:
      'Watch Dr. Mohammad Humayun Mohmand (FRCS, FISHRS) introduce Hair Transplant Institute Islamabad and surgeon-led FUE & FUT hair restoration care.',
    desc: 'An introduction to Hair Transplant Institute (HTI) Islamabad and Dr. Mohammad Humayun Mohmand’s surgeon-led approach to natural hair restoration.',
    duration: 'Intro',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Dr. Humayun Mohmand',
      'Hair Transplant Islamabad',
      'Surgeon-Led Care',
      'ISHRS Fellowship Clinic',
    ],
    keyHighlights: [
      'Overview of Hair Transplant Institute (HTI) clinical standards in Islamabad and Peshawar.',
      'Why direct surgeon leadership in hairline design and recipient site creation protects natural outcomes.',
      'How individualized donor assessment shapes long-term FUE, FUT, and hybrid planning.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'linear-strip-excision-fut', label: 'Linear Strip Excision (FUT)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods', 'recovery-cost'],
  },
  {
    id: '51ZVZybuNS8',
    youtubeId: '51ZVZybuNS8',
    slug: 'hair-transplant-surgery-procedure-dr-humayun-hti',
    category: 'practice',
    doctorId: 'm-humayun-mohmand',
    title: 'Dr. Humayun Performing Hair Transplant Surgery at HTI',
    seoTitle: 'Live Hair Transplant Surgery Overview by Dr. Humayun | HTI',
    metaDescription:
      'Step inside the operating room at HTI Islamabad as Dr. Humayun Mohmand demonstrates precision surgical planning and follicular graft placement.',
    desc: 'Inside the operating room with Dr. Humayun Mohmand demonstrating precision surgical planning and follicular graft placement.',
    duration: '01:28',
    isoDuration: 'PT1M28S',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Hair Transplant Surgery',
      'Graft Placement',
      'FUE & FUT Procedure',
      'Operating Room Standards',
    ],
    keyHighlights: [
      'Behind-the-scenes look at sterile operating room setup at HTI Islamabad.',
      'How follicular grafts are handled and placed to match natural exit angles and density.',
      'Emphasis on gentle tissue care and physician-performed surgical steps.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'hybrid-combo-fut-fue', label: 'Hybrid / Combo (FUT + FUE)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods', 'recovery-cost'],
  },
  {
    id: '3TJ9vgxv6Zs',
    youtubeId: '3TJ9vgxv6Zs',
    slug: 'dr-shahrukh-mohmand-hair-restoration-islamabad',
    category: 'practice',
    doctorId: 'dr-shahrukh',
    title: 'Meet Dr. Shahrukh Mohmand — Expert Hair Restoration in Islamabad',
    seoTitle: 'Dr. Shahrukh Mohmand (FCPS) Hair Restoration Video | HTI',
    metaDescription:
      'Meet Dr. Shahrukh Mohmand (FCPS Plastic Surgery) at HTI Islamabad as he explains individualized hair transplant planning and patient-centered care.',
    desc: 'Dr. Shahrukh Mohmand (FCPS Plastic Surgery) discusses individualized surgical care and natural hair transplant results at HTI.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Dr. Shahrukh Mohmand',
      'Plastic & Hair Surgeon',
      'Islamabad Hair Clinic',
      'Patient Consultation',
    ],
    keyHighlights: [
      'Dr. Shahrukh Mohmand’s background in FCPS plastic surgery and ISHRS hair restoration.',
      'How individualized surgical plans balance current hairline goals with future aging.',
      'Team-based surgeon supervision across Islamabad and Peshawar clinics.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'eyebrow-beard-moustache-transplants', label: 'Beard & Eyebrow Transplants' },
    ],
    relatedBlogSlugs: [
      'beard-eyebrow-hair-restoration-guide',
      'fue-hair-transplant-islamabad',
    ],
    blogCategories: ['facial-hair', 'methods'],
  },
  {
    id: 'iELz6UssnUc',
    youtubeId: 'iELz6UssnUc',
    slug: 'natural-hairline-design-dr-shahrukh-mohmand',
    category: 'practice',
    doctorId: 'dr-shahrukh',
    title: 'Hairline Design That Ages Naturally — Dr. Shahrukh Mohmand',
    seoTitle: 'Natural Hairline Design Explained by Dr. Shahrukh | HTI',
    metaDescription:
      'Learn how facial proportions and micro-irregular hairline geometry create a natural hair transplant hairline that ages gracefully over decades.',
    desc: 'How facial proportions and natural micro-irregular hairline geometry ensure your restored hair looks authentic for decades.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Natural Hairline Design',
      'Temporal Peaks',
      'Single-Hair Grafts',
      'Age-Appropriate Transplant',
    ],
    keyHighlights: [
      'Why flat straight hairlines look artificial compared to subtle macro- and micro-irregularities.',
      'Using fine single-hair grafts in the transition zone for undetectable framing.',
      'Designing hairline height to suit long-term facial proportions as you age.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'eyebrow-beard-moustache-transplants', label: 'Beard & Eyebrow Transplants' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'beard-eyebrow-hair-restoration-guide',
    ],
    blogCategories: ['methods', 'facial-hair'],
  },
  {
    id: 'DyumiFOgttM',
    youtubeId: 'DyumiFOgttM',
    slug: 'dr-zahra-aslam-hair-transplant-surgeon-islamabad',
    category: 'practice',
    title: 'Introducing Dr. Zahra Aslam — Hair Transplant Surgeon, Islamabad',
    seoTitle: 'Dr. Zahra Aslam | Hair Transplant Team Video | HTI Islamabad',
    metaDescription:
      'Meet Dr. Zahra Aslam at Hair Transplant Institute Islamabad and explore surgeon-led evaluation, supportive scalp care, and natural restoration.',
    desc: 'Meet Dr. Zahra Aslam and learn about surgeon-led evaluation and patient care at Hair Transplant Institute.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'HTI Surgical Team',
      'Female Hair Loss Care',
      'Scalp Evaluation',
      'Islamabad Hair Clinic',
    ],
    keyHighlights: [
      'Introduction to Dr. Zahra Aslam’s clinical focus within the HTI surgical team.',
      'Thoughtful evaluation for both surgical candidates and non-surgical hair thinning.',
      'Emphasis on patient comfort, clear expectations, and physician-guided follow-up.',
    ],
    relatedServices: [
      { id: 'prp-prf', label: 'PRP / PRF Hair Therapy' },
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
    ],
    relatedBlogSlugs: [
      'prp-exosomes-supportive-hair-care',
      'fue-hair-transplant-islamabad',
    ],
    blogCategories: ['supportive-care', 'methods'],
  },
  {
    id: 'PRQZJ2ptHhs',
    youtubeId: 'PRQZJ2ptHhs',
    slug: 'prof-dr-abaseen-yousafzai-review-dr-humayun-hti',
    category: 'reviews',
    doctorId: 'm-humayun-mohmand',
    title: 'Prof. Dr. Abaseen Yousafzai on Dr. Mohammad Humayun Mohmand',
    seoTitle: 'Prof. Dr. Abaseen Yousafzai Review | HTI Islamabad Video',
    metaDescription:
      'Watch Prof. Dr. Abaseen Yousafzai share his candid personal review and experience with Dr. Mohammad Humayun Mohmand at HTI Islamabad.',
    desc: 'Prof. Dr. Abaseen Yousafzai shares his personal review and experience with Dr. Humayun Mohmand at HTI Islamabad.',
    duration: '00:51',
    isoDuration: 'PT51S',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'HTI Patient Review',
      'Dr. Humayun Review',
      'Hair Transplant Testimonial',
      'Islamabad Clinic',
    ],
    keyHighlights: [
      'First-hand testimonial from Prof. Dr. Abaseen Yousafzai on care at HTI.',
      'Reflections on Dr. Mohammad Humayun Mohmand’s surgical professionalism and trust.',
      'Insight into the patient experience at Hair Transplant Institute Islamabad.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'linear-strip-excision-fut', label: 'Linear Strip Excision (FUT)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods', 'recovery-cost'],
  },
  {
    id: 'sZWa3CIa1fk',
    youtubeId: 'sZWa3CIa1fk',
    slug: 'joe-ricardo-hair-transplant-review-hti-islamabad',
    category: 'reviews',
    title: 'Joe Ricardo Talks About His Experience with HTI',
    seoTitle: 'Joe Ricardo Hair Transplant Experience | HTI Review Video',
    metaDescription:
      'Hear Joe Ricardo’s verified patient experience covering consultation, procedure comfort, and recovery care at Hair Transplant Institute Islamabad.',
    desc: 'Patient testimonial from Joe Ricardo covering consultation, procedure comfort, and recovery at Hair Transplant Institute.',
    duration: '01:15',
    isoDuration: 'PT1M15S',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Patient Testimonial',
      'Procedure Comfort',
      'International Patients',
      'HTI Recovery',
    ],
    keyHighlights: [
      'Honest feedback on initial consultation clarity and team communication.',
      'What the procedure day felt like from anesthesia comfort to post-op briefing.',
      'Practical takeaways for patients considering traveling to HTI Islamabad.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'long-hair-fue', label: 'Long Hair FUE' },
    ],
    relatedBlogSlugs: [
      'hair-transplant-recovery-timeline',
      'fue-hair-transplant-islamabad',
    ],
    blogCategories: ['recovery-cost', 'methods'],
  },
  {
    id: 'gM4rAOw9vY8',
    youtubeId: 'gM4rAOw9vY8',
    slug: 'haroon-rasheed-hair-transplant-experience-hti',
    category: 'reviews',
    title: 'Haroon Rasheed on His Hair Transplant Experience at HTI',
    seoTitle: 'Haroon Rasheed Hair Transplant Review | HTI Islamabad',
    metaDescription:
      'Haroon Rasheed shares his hair restoration journey, surgical care, and natural outcome with the HTI Islamabad surgical team.',
    desc: 'Haroon Rasheed discusses his treatment journey and natural restoration outcome with the surgical team in Islamabad.',
    duration: '01:08',
    isoDuration: 'PT1M8S',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Hair Transplant Review',
      'Pakistan Patient Story',
      'Natural Results',
      'HTI Islamabad',
    ],
    keyHighlights: [
      'Patient perspective on choosing a surgeon-led hair transplant center in Islamabad.',
      'Overview of the treatment experience and supportive post-procedure follow-up.',
      'Focus on subtle, natural density that blends smoothly with existing hair.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'linear-strip-excision-fut', label: 'Linear Strip Excision (FUT)' },
    ],
    relatedBlogSlugs: [
      'hair-transplant-recovery-timeline',
      'fue-hair-transplant-islamabad',
    ],
    blogCategories: ['recovery-cost', 'methods'],
  },
  {
    id: '8A-hv5NkByA',
    youtubeId: '8A-hv5NkByA',
    slug: 'zeeshan-hair-transplant-journey-transformation-hti',
    category: 'reviews',
    title: 'From Hair Loss to Confidence — Zeeshan’s Hair Transplant Journey',
    seoTitle: 'Zeeshan’s Hair Transplant Transformation Video | HTI',
    metaDescription:
      'Follow Zeeshan’s real hair loss to natural restoration transformation at Hair Transplant Institute Islamabad, documented from start to result.',
    desc: 'Follow Zeeshan’s real hair restoration journey and visible transformation at Hair Transplant Institute.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Hair Transplant Transformation',
      'Before and After Video',
      'Patient Journey',
      'Confidence Restoration',
    ],
    keyHighlights: [
      'Visual progress tracking a real HTI patient from thinning hair to natural fullness.',
      'How realistic hairline framing restores facial balance without looking artificial.',
      'Encouraging timeline context for patients navigating early shedding and growth phases.',
    ],
    relatedServices: [
      { id: 'linear-strip-excision-fut', label: 'Linear Strip Excision (FUT)' },
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
    ],
    relatedBlogSlugs: [
      'hair-transplant-recovery-timeline',
      'fue-hair-transplant-islamabad',
    ],
    blogCategories: ['recovery-cost', 'methods'],
  },
  {
    id: 'H2ORA7Eiuxw',
    youtubeId: 'H2ORA7Eiuxw',
    slug: '66-year-old-patient-hair-transplant-natural-hairline',
    category: 'reviews',
    title: '66-Year-Old Patient Hair Transplant Journey — Natural Hairline',
    seoTitle: 'Mature Patient (66) Hair Transplant Results Video | HTI',
    metaDescription:
      'See how age-appropriate hairline design delivers natural, dignified hair restoration results for a 66-year-old patient at HTI Islamabad.',
    desc: 'Age-appropriate hairline design and mature-patient restoration results documented at HTI Islamabad.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Hair Transplant Over 50',
      'Mature Hairline Design',
      'Donor Preservation',
      'Natural Results',
    ],
    keyHighlights: [
      'Why healthy mature patients can still be strong candidates after medical evaluation.',
      'Tailoring hairline shape and density to look dignified and age-appropriate.',
      'Smart donor conservation for balanced coverage across frontal and mid-scalp zones.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'hybrid-combo-fut-fue', label: 'Hybrid / Combo (FUT + FUE)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods', 'recovery-cost'],
  },
  {
    id: '6aUoi4wcx3A',
    youtubeId: '6aUoi4wcx3A',
    slug: 'real-hair-transplant-results-dr-humayun-mohmand',
    category: 'reviews',
    doctorId: 'm-humayun-mohmand',
    title: 'Real Hair Transplant Transformation Results — Dr. Humayun Mohmand',
    seoTitle: 'Real Hair Transplant Before & After Video | Dr. Humayun',
    metaDescription:
      'Watch real clinical hair transplant before-and-after transformation results and density planning outcomes from Dr. Humayun Mohmand at HTI.',
    desc: 'Before-and-after clinical results and density coverage overview from Hair Transplant Institute.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Before and After Results',
      'Hair Density Coverage',
      'Dr. Humayun Results',
      'Clinical Showcase',
    ],
    keyHighlights: [
      'Side-by-side clinical comparison showing natural hairline transition and fullness.',
      'How angulation and strategic density distribution create natural visual framing.',
      'Real outcomes achieved through disciplined graft survival protocols at HTI.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'hybrid-combo-fut-fue', label: 'Hybrid / Combo (FUT + FUE)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods', 'recovery-cost'],
  },
  {
    id: 'oqKU8XVFxqI',
    youtubeId: 'oqKU8XVFxqI',
    slug: 'long-hair-fue-unshaven-hair-transplant-explained',
    category: 'guides',
    doctorId: 'm-humayun-mohmand',
    title: 'Long Hair FUE Explained — Discreet Hair Transplant',
    seoTitle: 'Long Hair FUE (Unshaven Transplant) Explained | HTI Video',
    metaDescription:
      'Dr. Humayun Mohmand explains Long Hair / unshaven FUE hair transplants for professionals seeking discreet recovery and immediate hairline preview.',
    desc: 'Dr. Humayun Mohmand explains non-shaven / Long Hair FUE options for patients seeking immediate discreet recovery.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Long Hair FUE',
      'Unshaven Hair Transplant',
      'No-Shave FUE',
      'Discreet Recovery',
    ],
    keyHighlights: [
      'How Long Hair FUE extracts and places grafts without shaving the recipient area.',
      'Why professionals and public-facing patients prefer immediate visual length preview.',
      'Candidacy considerations comparing standard FUE and unshaven Long Hair FUE.',
    ],
    relatedServices: [
      { id: 'long-hair-fue', label: 'Long Hair FUE' },
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods'],
  },
  {
    id: 'JaI7C_a21S8',
    youtubeId: 'JaI7C_a21S8',
    slug: 'right-time-to-get-a-hair-transplant-dr-humayun',
    category: 'guides',
    doctorId: 'm-humayun-mohmand',
    title: 'What Is the Right Time to Get a Hair Transplant? — Dr. Humayun Mohmand',
    seoTitle: 'Best Age & Right Time for Hair Transplant | Dr. Humayun',
    metaDescription:
      'Clinical guidance from Dr. Humayun Mohmand on hair loss progression, safe donor preservation, and deciding the right time for a hair transplant.',
    desc: 'Clinical guidance on pattern hair loss progression, donor preservation, and ideal surgical timing.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Right Time for Transplant',
      'Best Age for FUE',
      'Hair Loss Progression',
      'Donor Preservation',
    ],
    keyHighlights: [
      'Why surgical timing depends on hair-loss stability rather than age alone.',
      'Role of early medical stabilization before committing limited donor grafts.',
      'Planning strategically so future receding native hair stays balanced.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'prp-prf', label: 'PRP / PRF Hair Therapy' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'prp-exosomes-supportive-hair-care',
    ],
    blogCategories: ['methods', 'supportive-care'],
  },
  {
    id: 'xAT0MQFkVYA',
    youtubeId: 'xAT0MQFkVYA',
    slug: 'hair-transplant-consultation-graft-estimation-explained',
    category: 'guides',
    title: 'Hair Transplant Consultation Explained — How Much Hair Can Be Restored?',
    seoTitle: 'Hair Transplant Consultation & Graft Count Guide | HTI',
    metaDescription:
      'Step-by-step look at HTI hair transplant consultations: donor capacity testing, realistic graft estimation, and coverage planning.',
    desc: 'A step-by-step look at donor capacity evaluation, graft estimation, and realistic coverage planning.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Hair Transplant Consultation',
      'Graft Estimation',
      'Donor Capacity',
      'Cost & Coverage Planning',
    ],
    keyHighlights: [
      'What a surgeon measures during evaluation: density, shaft caliber, and safe donor limits.',
      'How realistic graft estimates differ from aggressive inflated sales quotes.',
      'Connecting graft planning directly to overall hair transplant cost in Pakistan.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'hybrid-combo-fut-fue', label: 'Hybrid / Combo (FUT + FUE)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['methods', 'recovery-cost'],
  },
  {
    id: 'J6zlqh96LJ0',
    youtubeId: 'J6zlqh96LJ0',
    slug: 'celebrity-hair-transplant-mistakes-fue-vs-fut',
    category: 'guides',
    title: 'Celebrity Hair Transplant Mistakes — FUE vs FUT Explained',
    seoTitle: 'FUE vs FUT & Hair Transplant Mistakes Explained | HTI Video',
    metaDescription:
      'Understand common hairline mistakes seen in celebrity hair transplants and learn how to choose properly between FUE and FUT restoration.',
    desc: 'Key anatomical lessons on hairline placement, graft angle, and choosing properly between FUE and FUT.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'FUE vs FUT',
      'Hair Transplant Mistakes',
      'Hairline Anatomy',
      'Graft Angle',
    ],
    keyHighlights: [
      'Common anatomical errors: overly low hairlines, coarse front rows, and steep exit angles.',
      'Practical differences between FUE and FUT donor harvesting for long-term coverage.',
      'How proper physician planning avoids telltale “pluggy” outcomes.',
    ],
    relatedServices: [
      { id: 'linear-strip-excision-fut', label: 'Linear Strip Excision (FUT)' },
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'beard-eyebrow-hair-restoration-guide',
    ],
    blogCategories: ['methods', 'facial-hair'],
  },
  {
    id: 'mObrH0LvvW8',
    youtubeId: 'mObrH0LvvW8',
    slug: 'failed-hair-transplant-donor-damage-repair-options',
    category: 'guides',
    title: 'When Hair Transplants Go Wrong — Donor Damage & Repair Options',
    seoTitle: 'Failed Hair Transplant Repair & Donor Damage | HTI Video',
    metaDescription:
      'Learn how over-harvested donor zones and unnatural hairlines occur at unlicensed clinics—and how reconstructive corrective surgery repairs them.',
    desc: 'How over-harvested donor areas and unnatural hairlines happen—and how reconstructive surgery repairs them.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Corrective Hair Transplant',
      'Failed Transplant Repair',
      'Donor Over-Harvesting',
      'Scar Camouflage',
    ],
    keyHighlights: [
      'Warning signs of technician-run clinics and permanent donor over-harvesting.',
      'Reconstructive strategies: graft redistribution, hairline softening, and scar camouflage.',
      'When beard/body hair FUE helps augment depleted scalp donor supply.',
    ],
    relatedServices: [
      { id: 'corrective-hair-transplant', label: 'Corrective Hair Transplant' },
      { id: 'body-hair-fue', label: 'Body Hair FUE' },
    ],
    relatedBlogSlugs: [
      'fue-hair-transplant-islamabad',
      'beard-eyebrow-hair-restoration-guide',
    ],
    blogCategories: ['methods', 'facial-hair'],
  },
  {
    id: 'y5vVwuYFW4w',
    youtubeId: 'y5vVwuYFW4w',
    slug: 'early-hair-loss-steps-before-it-gets-worse',
    category: 'guides',
    title: 'Losing Hair? Do This Before It Gets Worse',
    seoTitle: 'Early Hair Loss Guide: What to Do First | HTI Islamabad',
    metaDescription:
      'Discover practical early medical evaluation steps to slow hair thinning and protect native follicles before hair loss advances further.',
    desc: 'Early medical evaluation steps to protect existing native follicles before hair loss advances.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Early Hair Loss',
      'Stop Hair Thinning',
      'PRP & Supportive Therapy',
      'Medical Evaluation',
    ],
    keyHighlights: [
      'Why diagnosing the exact pattern of hair loss early saves existing native hair.',
      'Role of non-surgical options such as PRP, PRF, exosomes, and Regenera Activa.',
      'Knowing when medical maintenance suffices versus when surgical restoration is warranted.',
    ],
    relatedServices: [
      { id: 'prp-prf', label: 'PRP / PRF Hair Therapy' },
      { id: 'exosomes', label: 'Exosome Hair Therapy' },
      { id: 'regenera-activa', label: 'Regenera Activa' },
    ],
    relatedBlogSlugs: [
      'prp-exosomes-supportive-hair-care',
      'hair-transplant-recovery-timeline',
    ],
    blogCategories: ['supportive-care', 'recovery-cost'],
  },
  {
    id: 'TbqLvJLCHkc',
    youtubeId: 'TbqLvJLCHkc',
    slug: 'hair-transplant-recovery-growth-timeline-myths',
    category: 'guides',
    title: 'What Takes Longer Than a Hair Transplant?',
    seoTitle: 'Hair Transplant Duration & Recovery Myths | HTI Video',
    metaDescription:
      'Clear up common misconceptions about how long hair transplant surgery takes, post-op healing recovery time, and realistic 12-month growth timelines.',
    desc: 'Clearing up common misconceptions about hair transplant surgery duration, healing timelines, and final growth.',
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      'Hair Transplant Timeline',
      'Recovery Myths',
      'Surgery Duration',
      '12-Month Growth',
    ],
    keyHighlights: [
      'Realistic breakdown of a single-day transplant procedure compared to everyday waits.',
      'Understanding initial healing vs. temporary shedding vs. full 12-month maturation.',
      'Helpful mindset for planning work leave, travel, and social events smoothly.',
    ],
    relatedServices: [
      { id: 'follicular-unit-extraction', label: 'Follicular Unit Extraction (FUE)' },
      { id: 'linear-strip-excision-fut', label: 'Linear Strip Excision (FUT)' },
    ],
    relatedBlogSlugs: [
      'hair-transplant-recovery-timeline',
      'prp-exosomes-supportive-hair-care',
    ],
    blogCategories: ['recovery-cost', 'supportive-care'],
  },
];

export const getYoutubeThumbnail = (youtubeId) =>
  `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

export const getYoutubeWatchUrl = (youtubeId) =>
  `https://www.youtube.com/watch?v=${youtubeId}`;

export const getYoutubeEmbedUrl = (youtubeId, autoplay = false) =>
  autoplay
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`
    : `https://www.youtube.com/embed/${youtubeId}?rel=0`;

export function getVideoBySlug(slug) {
  const normalized = String(slug || '').toLowerCase().trim();
  return clinicVideos.find((v) => v.slug.toLowerCase() === normalized);
}

export function getVideoByYoutubeId(youtubeId) {
  const normalized = String(youtubeId || '').trim();
  return clinicVideos.find((v) => v.youtubeId === normalized);
}

export function getRelatedVideos(currentSlug, limit = 3) {
  const current = getVideoBySlug(currentSlug);
  const others = clinicVideos.filter((v) => v.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((v) => v.category === current.category);
  const diffCategory = others.filter((v) => v.category !== current.category);
  return [...sameCategory, ...diffCategory].slice(0, limit);
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'into', 'after',
  'before', 'how', 'what', 'when', 'does', 'help', 'care', 'guide', 'islamabad',
  'pakistan', 'hair', 'transplant', 'hti', 'restoration',
]);

export function getRelatedVideosForPost(post, limit = 3) {
  if (!post) return clinicVideos.slice(0, limit);

  const postSlug = String(post.slug || '').toLowerCase().trim();
  const postCategory = String(post.categoryId || '').toLowerCase().trim();
  const textTokens = `${post.h1 || ''} ${post.excerpt || ''} ${post.categoryLabel || ''} ${postSlug}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  const tokenSet = new Set(textTokens);

  const scored = clinicVideos.map((vid, idx) => {
    let score = 0;
    if (Array.isArray(vid.relatedBlogSlugs) && vid.relatedBlogSlugs.includes(postSlug)) {
      score += 20;
    }
    if (Array.isArray(vid.blogCategories) && vid.blogCategories.includes(postCategory)) {
      score += 6;
    }
    const vidText = `${vid.title} ${vid.desc} ${(vid.topics || []).join(' ')}`.toLowerCase();
    for (const token of tokenSet) {
      if (vidText.includes(token)) score += 2;
    }
    // Prefer procedure guides slightly when tied so educational articles pair with educational videos
    if (vid.category === 'guides') score += 0.5;
    return { vid, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  return scored.slice(0, limit).map((item) => item.vid);
}
