// src/sampleBlogTemplate.js
// Authenticated Admin-only sample article template & downloadable MS Word (.doc) guide.

export const SAMPLE_ARTICLE_DATA = {
  slug: 'fue-graft-survival-natural-hairline-islamabad',
  status: 'draft',
  h1: 'How Surgeons Maximize FUE Graft Survival & Natural Hairline Density in Islamabad',
  seoTitle: 'FUE Graft Survival & Hairline Density Islamabad | HTI',
  metaDescription:
    'Learn how board-certified surgeons protect follicular graft survival, hydration, and natural hairline angulation during FUE hair transplant at HTI Islamabad.',
  categoryId: 'methods',
  publishedAt: new Date().toISOString().slice(0, 10),
  readTime: '6 min read',
  authorId: 'm-humayun-mohmand',
  reviewedBy: 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
  coverPreset: 'fue',
  coverUrl: '',
  coverAlt:
    'Surgeon reviewing microscopic FUE follicular graft sorting and hairline design at HTI Islamabad',
  excerpt:
    'A clinical breakdown of out-of-body graft hydration, safe donor extraction limits, and why surgical angle precision creates lifelong natural framing.',
  featured: false,
  keyTakeaways: [
    'Follicles survive best when extraction, chilled saline holding, and recipient placement remain coordinated by a surgeon.',
    'Single-hair grafts belong in the frontal hairline border while multi-hair units build natural density safely behind Zone 1.',
    'Protecting the permanent occipital donor reserve prevents patchy over-harvesting and preserves future coverage options.',
  ],
  sections: [
    {
      id: 'why-graft-survival-matters',
      heading: 'Why Graft Survival Matters More Than Inflated Graft Counts',
      paragraphs: [
        'Many patients compare clinics purely by total quoted graft numbers, yet 2,200 healthy, undamaged grafts placed at natural angles consistently outperform 4,000 dehydrated or transected follicles.',
        'At Hair Transplant Institute (HTI) Islamabad and Peshawar, every follicular unit is examined under stereo-microscopy so delicate dermal papilla structures stay intact from extraction through final placement.',
      ],
      bullets: [
        'Minimal out-of-body duration using chilled physiologic holding solutions.',
        'No-touch implantation handling to prevent crushing bulb roots with forceps.',
        'Customized micro-punch sizing matched to individual hair shaft thickness.',
      ],
    },
    {
      id: 'step-by-step-surgical-protocol',
      heading: 'Step-by-Step Clinical Protocol During Your Procedure',
      paragraphs: [
        'A predictable surgical workflow protects blood supply to both the donor zone and recipient channels throughout the day.',
      ],
      numbered: [
        'Step 1 — Microscopic Donor Mapping: Safe permanent density is measured before a single punch begins.',
        'Step 2 — Surgeon-Designed Hairline Blueprint: Natural irregular peaks and 15–25° forward angulation are marked while seated upright.',
        'Step 3 — Precision Extraction & Sorting: 1-hair, 2-hair, and 3-hair grafts are separated for zone-specific placement.',
      ],
      subsections: [
        {
          heading: 'Zone 1 vs. Zone 2 Hairline Architecture',
          paragraphs: [
            'The leading millimeter uses exclusively fine single-hair grafts placed in micro-irregular patterns so the border stays soft and undetectable even in bright daylight.',
          ],
        },
        {
          heading: 'Post-Op Hydration & First-Week Care',
          paragraphs: [
            'Following gentle saline misting and clinic-guided washing over days 1 to 10 allows tiny crusts to dissolve cleanly without disturbing newly vascularized follicles.',
          ],
        },
      ],
    },
    {
      id: 'candidacy-and-consultation',
      heading: 'Preparing for Your Islamabad or Peshawar Evaluation',
      paragraphs: [
        'Bring a list of past hair-loss medications and recent lab work if applicable. An honest surgeon will also advise non-surgical stabilization such as PRP or medical therapy if active shedding needs control before surgery.',
      ],
    },
  ],
  internalLinks: [
    { label: 'Follicular Unit Extraction (FUE)', to: '/service/follicular-unit-extraction' },
    { label: 'Verified Before & After Gallery', to: '/gallery' },
    { label: 'Hair Transplant Cost in Pakistan', to: '/hair-transplant-cost-pakistan' },
    { label: 'Book Islamabad Consultation', to: '/contact' },
  ],
  faq: [
    {
      q: 'What percentage of transplanted FUE grafts normally grow?',
      a: 'When performed under strict hydration, sterile handling, and surgeon-led site creation in healthy scalp tissue, typical follicular survival exceeds 90% to 95%.',
    },
    {
      q: 'When will my final transplanted density be visible?',
      a: 'Early new sprouts appear around months 3 to 4, noticeable framing develops by month 6, and full hair shaft maturation completes around month 12.',
    },
  ],
};

function buildWordSampleHtml() {
  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>HTI Blog Article Sample & Publishing Template</title>
<style>
  body { font-family: Calibri, Arial, sans-serif; color: #1e293b; line-height: 1.55; margin: 28px; }
  h1 { color: #0C4EA2; font-size: 22pt; border-bottom: 2px solid #0C4EA2; padding-bottom: 6px; }
  h2 { color: #0f172a; font-size: 15pt; margin-top: 22px; }
  h3 { color: #0C4EA2; font-size: 12.5pt; margin-top: 14px; }
  table { border-collapse: collapse; width: 100%; margin: 14px 0; }
  th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; vertical-align: top; font-size: 10.5pt; }
  th { background-color: #eaf1fd; color: #0f172a; }
  .box { background: #f8fafc; border-left: 4px solid #0C4EA2; padding: 10px 14px; margin: 14px 0; }
  .urdu { font-size: 11pt; color: #334155; }
</style>
</head>
<body>
  <h1>Hair Transplant Institute (hti.com.pk) — Complete Blog Sample &amp; SEO Guide</h1>
  <p><strong>Instructions for Admin Studio:</strong> Use this template whenever preparing a new clinical article for <code>hti.com.pk/blog</code>. Keep every article educational, medically accurate, and clearly structured.</p>

  <h2>Part 1: Field-by-Field Checklist (What Each Article Must Include)</h2>
  <table>
    <tr>
      <th style="width:24%">Blog Studio Field</th>
      <th style="width:38%">Rule &amp; Best Practice</th>
      <th style="width:38%">Example for hti.com.pk</th>
    </tr>
    <tr>
      <td><strong>1. Article Headline (H1)</strong></td>
      <td>Only ONE main H1 per article. State clearly what the patient will learn.</td>
      <td>How Surgeons Maximize FUE Graft Survival &amp; Natural Hairline Density in Islamabad</td>
    </tr>
    <tr>
      <td><strong>2. URL Slug</strong></td>
      <td>Lowercase English words separated by hyphens (<code>-</code>). No dates, spaces, or special symbols.</td>
      <td><code>fue-graft-survival-natural-hairline-islamabad</code></td>
    </tr>
    <tr>
      <td><strong>3. Category</strong></td>
      <td>Pick 1 core topic: <em>FUE &amp; FUT Methods</em>, <em>Facial Hair</em>, <em>Supportive Care</em>, or <em>Recovery &amp; Cost</em>.</td>
      <td>FUE &amp; FUT Methods</td>
    </tr>
    <tr>
      <td><strong>4. Cover Image &amp; Alt Text</strong></td>
      <td>Upload any photo in Admin Studio — it auto-crops to <strong>768 × 512 px WebP</strong>. Write clear Alt text describing the photo (no keyword stuffing).</td>
      <td>Surgeon reviewing microscopic FUE follicular graft sorting and hairline design at HTI Islamabad</td>
    </tr>
    <tr>
      <td><strong>5. SEO Title &amp; Meta Description</strong></td>
      <td>SEO Title: <strong>50–62 characters</strong>. Meta Description: <strong>135–158 characters</strong> summarizing value for the reader.</td>
      <td>Title: FUE Graft Survival &amp; Hairline Density Islamabad | HTI</td>
    </tr>
    <tr>
      <td><strong>6. Sections (H2 &amp; H3)</strong></td>
      <td>Use <strong>H2</strong> for main sections and <strong>H3</strong> for subtopics. Keep paragraphs 2–4 lines long with bullet points or numbered steps.</td>
      <td>H2: Why Graft Survival Matters → H3: Zone 1 vs. Zone 2 Architecture</td>
    </tr>
    <tr>
      <td><strong>7. Internal Clinic Links</strong></td>
      <td>Link 2–4 relevant HTI pages (FUE, FUT, Cost Guide, Gallery, Doctor Profile, Contact).</td>
      <td><code>/service/follicular-unit-extraction</code>, <code>/gallery</code>, <code>/contact</code></td>
    </tr>
    <tr>
      <td><strong>8. Patient FAQ + Disclaimer</strong></td>
      <td>Include 2–3 real patient Q&amp;As. The clinic Medical Disclaimer is automatically added at the bottom of every post.</td>
      <td>Q: What percentage of transplanted FUE grafts grow?</td>
    </tr>
  </table>

  <div class="box urdu" dir="rtl" lang="ur">
    <strong>آسان ہدایات:</strong> ایڈمن اسٹوڈیو میں لاگ ان کرنے کے بعد اوپر دیے گئے تمام خانے ترتیب سے پُر کریں۔ تصویر اپ لوڈ کرنے پر سسٹم خودکار طور پر اسے 768×512 WebP سائز میں تبدیل کر دے گا۔
  </div>

  <h2>Part 2: Complete Written Sample Article (Copy / Paste Ready)</h2>
  <p><strong>Headline (H1):</strong> How Surgeons Maximize FUE Graft Survival &amp; Natural Hairline Density in Islamabad</p>
  <p><strong>URL Slug:</strong> <code>fue-graft-survival-natural-hairline-islamabad</code></p>
  <p><strong>Category:</strong> FUE &amp; FUT Methods | <strong>Author:</strong> Dr. Mohammad Humayun Mohmand | <strong>Read Time:</strong> 6 min read</p>
  <p><strong>Excerpt:</strong> A clinical breakdown of out-of-body graft hydration, safe donor extraction limits, and why surgical angle precision creates lifelong natural framing.</p>

  <h3>Key Clinical Takeaways</h3>
  <ul>
    <li>Follicles survive best when extraction, chilled saline holding, and recipient placement remain coordinated by a surgeon.</li>
    <li>Single-hair grafts belong in the frontal hairline border while multi-hair units build natural density safely behind Zone 1.</li>
    <li>Protecting the permanent occipital donor reserve prevents patchy over-harvesting and preserves future coverage options.</li>
  </ul>

  <h2>H2: Why Graft Survival Matters More Than Inflated Graft Counts</h2>
  <p>Many patients compare clinics purely by total quoted graft numbers, yet 2,200 healthy, undamaged grafts placed at natural angles consistently outperform 4,000 dehydrated or transected follicles.</p>
  <p>At Hair Transplant Institute (HTI) Islamabad and Peshawar, every follicular unit is examined under stereo-microscopy so delicate dermal papilla structures stay intact from extraction through final placement.</p>
  <ul>
    <li>Minimal out-of-body duration using chilled physiologic holding solutions.</li>
    <li>No-touch implantation handling to prevent crushing bulb roots with forceps.</li>
    <li>Customized micro-punch sizing matched to individual hair shaft thickness.</li>
  </ul>

  <h2>H2: Step-by-Step Clinical Protocol During Your Procedure</h2>
  <p>A predictable surgical workflow protects blood supply to both the donor zone and recipient channels throughout the day.</p>
  <ol>
    <li>Step 1 — Microscopic Donor Mapping: Safe permanent density is measured before a single punch begins.</li>
    <li>Step 2 — Surgeon-Designed Hairline Blueprint: Natural irregular peaks and 15–25° forward angulation are marked while seated upright.</li>
    <li>Step 3 — Precision Extraction &amp; Sorting: 1-hair, 2-hair, and 3-hair grafts are separated for zone-specific placement.</li>
  </ol>

  <h3>H3: Zone 1 vs. Zone 2 Hairline Architecture</h3>
  <p>The leading millimeter uses exclusively fine single-hair grafts placed in micro-irregular patterns so the border stays soft and undetectable even in bright daylight.</p>

  <h3>H3: Post-Op Hydration &amp; First-Week Care</h3>
  <p>Following gentle saline misting and clinic-guided washing over days 1 to 10 allows tiny crusts to dissolve cleanly without disturbing newly vascularized follicles.</p>

  <h2>H2: Preparing for Your Islamabad or Peshawar Evaluation</h2>
  <p>Bring a list of past hair-loss medications and recent lab work if applicable. An honest surgeon will also advise non-surgical stabilization such as PRP or medical therapy if active shedding needs control before surgery.</p>

  <h2>Part 3: Common Patient Questions (FAQ)</h2>
  <p><strong>Q: What percentage of transplanted FUE grafts normally grow?</strong><br/>
  A: When performed under strict hydration, sterile handling, and surgeon-led site creation in healthy scalp tissue, typical follicular survival exceeds 90% to 95%.</p>
  <p><strong>Q: When will my final transplanted density be visible?</strong><br/>
  A: Early new sprouts appear around months 3 to 4, noticeable framing develops by month 6, and full hair shaft maturation completes around month 12.</p>

  <div class="box">
    <strong>Automatic Medical Disclaimer:</strong> Published for patient education only; does not replace an in-person surgical evaluation at HTI Islamabad or Peshawar.
  </div>
</body>
</html>`;
}

export function downloadSampleWordTemplate() {
  const html = buildWordSampleHtml();
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'HTI-Blog-Article-Sample-Template.doc';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
