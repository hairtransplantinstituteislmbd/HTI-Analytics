import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { RefreshCw, Lock, CheckCircle2, ShieldAlert, EyeOff, Eye, KeyRound, ShieldCheck, MailCheck, LogOut, Plus, Sparkles, FileSpreadsheet, CloudUpload, ExternalLink, FileText, Trash2, Save, ImagePlus, Download, ArrowUp, ArrowDown } from "lucide-react";
import { I as FirebaseErrorBoundary, D as useAuth, y as blogPosts, J as resolveBlogCoverImage, E as BLOG_CATEGORIES, K as BLOG_COVER_MAP } from "../entry-server.js";
import { I as INTERNAL_LINK_PRESETS, m as mergeBuiltInAndCloudPosts, a as fetchAllAdminBlogPosts, s as slugifyTitle, A as AUTHOR_OPTIONS, C as COVER_PRESET_OPTIONS, i as importBuiltInArticlesToCloud, b as saveBlogPost, d as deleteBlogPost, o as optimizeCoverImageToWebP, u as uploadBlogCoverToStorage } from "./blogService-CHAjoPet.js";
import { FIREBASE_PROJECT_ID } from "./firebaseClient-DXWaF1wB.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
import "firebase/firestore";
import "firebase/app";
import "firebase/auth";
const SAMPLE_ARTICLE_DATA = {
  slug: "fue-graft-survival-natural-hairline-islamabad",
  status: "draft",
  h1: "How Surgeons Maximize FUE Graft Survival & Natural Hairline Density in Islamabad",
  seoTitle: "FUE Graft Survival & Hairline Density Islamabad | HTI",
  metaDescription: "Learn how board-certified surgeons protect follicular graft survival, hydration, and natural hairline angulation during FUE hair transplant at HTI Islamabad.",
  categoryId: "methods",
  publishedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
  readTime: "6 min read",
  authorId: "m-humayun-mohmand",
  reviewedBy: "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
  coverPreset: "fue",
  coverUrl: "",
  coverAlt: "Surgeon reviewing microscopic FUE follicular graft sorting and hairline design at HTI Islamabad",
  excerpt: "A clinical breakdown of out-of-body graft hydration, safe donor extraction limits, and why surgical angle precision creates lifelong natural framing.",
  featured: false,
  keyTakeaways: [
    "Follicles survive best when extraction, chilled saline holding, and recipient placement remain coordinated by a surgeon.",
    "Single-hair grafts belong in the frontal hairline border while multi-hair units build natural density safely behind Zone 1.",
    "Protecting the permanent occipital donor reserve prevents patchy over-harvesting and preserves future coverage options."
  ],
  sections: [
    {
      id: "why-graft-survival-matters",
      heading: "Why Graft Survival Matters More Than Inflated Graft Counts",
      paragraphs: [
        "Many patients compare clinics purely by total quoted graft numbers, yet 2,200 healthy, undamaged grafts placed at natural angles consistently outperform 4,000 dehydrated or transected follicles.",
        "At Hair Transplant Institute (HTI) Islamabad and Peshawar, every follicular unit is examined under stereo-microscopy so delicate dermal papilla structures stay intact from extraction through final placement."
      ],
      bullets: [
        "Minimal out-of-body duration using chilled physiologic holding solutions.",
        "No-touch implantation handling to prevent crushing bulb roots with forceps.",
        "Customized micro-punch sizing matched to individual hair shaft thickness."
      ]
    },
    {
      id: "step-by-step-surgical-protocol",
      heading: "Step-by-Step Clinical Protocol During Your Procedure",
      paragraphs: [
        "A predictable surgical workflow protects blood supply to both the donor zone and recipient channels throughout the day."
      ],
      numbered: [
        "Step 1 — Microscopic Donor Mapping: Safe permanent density is measured before a single punch begins.",
        "Step 2 — Surgeon-Designed Hairline Blueprint: Natural irregular peaks and 15–25° forward angulation are marked while seated upright.",
        "Step 3 — Precision Extraction & Sorting: 1-hair, 2-hair, and 3-hair grafts are separated for zone-specific placement."
      ],
      subsections: [
        {
          heading: "Zone 1 vs. Zone 2 Hairline Architecture",
          paragraphs: [
            "The leading millimeter uses exclusively fine single-hair grafts placed in micro-irregular patterns so the border stays soft and undetectable even in bright daylight."
          ]
        },
        {
          heading: "Post-Op Hydration & First-Week Care",
          paragraphs: [
            "Following gentle saline misting and clinic-guided washing over days 1 to 10 allows tiny crusts to dissolve cleanly without disturbing newly vascularized follicles."
          ]
        }
      ]
    },
    {
      id: "candidacy-and-consultation",
      heading: "Preparing for Your Islamabad or Peshawar Evaluation",
      paragraphs: [
        "Bring a list of past hair-loss medications and recent lab work if applicable. An honest surgeon will also advise non-surgical stabilization such as PRP or medical therapy if active shedding needs control before surgery."
      ]
    }
  ],
  internalLinks: [
    { label: "Follicular Unit Extraction (FUE)", to: "/service/follicular-unit-extraction" },
    { label: "Verified Before & After Gallery", to: "/gallery" },
    { label: "Hair Transplant Cost in Pakistan", to: "/hair-transplant-cost-pakistan" },
    { label: "Book Islamabad Consultation", to: "/contact" }
  ],
  faq: [
    {
      q: "What percentage of transplanted FUE grafts normally grow?",
      a: "When performed under strict hydration, sterile handling, and surgeon-led site creation in healthy scalp tissue, typical follicular survival exceeds 90% to 95%."
    },
    {
      q: "When will my final transplanted density be visible?",
      a: "Early new sprouts appear around months 3 to 4, noticeable framing develops by month 6, and full hair shaft maturation completes around month 12."
    }
  ]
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
function downloadSampleWordTemplate() {
  const html = buildWordSampleHtml();
  const blob = new Blob(["\uFEFF", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "HTI-Blog-Article-Sample-Template.doc";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function todayIso() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function createEmptySection(index = 1) {
  return {
    id: `section-${index}`,
    heading: "",
    paragraphsText: "",
    bulletsText: "",
    numberedText: "",
    subsections: []
  };
}
function createEmptyForm() {
  return {
    slug: "",
    status: "published",
    h1: "",
    seoTitle: "",
    metaDescription: "",
    categoryId: "methods",
    publishedAt: todayIso(),
    readTime: "5 min read",
    authorId: AUTHOR_OPTIONS[0].id,
    reviewedBy: "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
    coverPreset: "fue",
    coverUrl: "",
    coverAlt: "",
    excerpt: "",
    featured: false,
    keyTakeaways: [""],
    sections: [createEmptySection(1)],
    internalLinks: [
      { label: "Explore Follicular Unit Extraction (FUE)", to: "/service/follicular-unit-extraction" },
      { label: "Book Islamabad Consultation", to: "/contact" }
    ],
    faq: [{ q: "", a: "" }]
  };
}
function postToForm(post) {
  return {
    slug: post.slug || "",
    status: post.status === "draft" ? "draft" : "published",
    h1: post.h1 || "",
    seoTitle: post.seoTitle || "",
    metaDescription: post.metaDescription || "",
    categoryId: post.categoryId || "methods",
    publishedAt: post.publishedAt || todayIso(),
    readTime: post.readTime || "5 min read",
    authorId: post.authorId || AUTHOR_OPTIONS[0].id,
    reviewedBy: post.reviewedBy || "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
    coverPreset: post.coverPreset || "fue",
    coverUrl: post.coverUrl || "",
    coverAlt: post.coverAlt || "",
    excerpt: post.excerpt || "",
    featured: Boolean(post.featured),
    keyTakeaways: Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0 ? [...post.keyTakeaways] : [""],
    sections: Array.isArray(post.sections) && post.sections.length > 0 ? post.sections.map((sec, idx) => ({
      id: sec.id || `section-${idx + 1}`,
      heading: sec.heading || "",
      paragraphsText: Array.isArray(sec.paragraphs) ? sec.paragraphs.join("\n\n") : "",
      bulletsText: Array.isArray(sec.bullets) ? sec.bullets.join("\n") : "",
      numberedText: Array.isArray(sec.numbered) ? sec.numbered.join("\n") : "",
      subsections: Array.isArray(sec.subsections) ? sec.subsections.map((sub) => ({
        heading: sub.heading || "",
        paragraphsText: Array.isArray(sub.paragraphs) ? sub.paragraphs.join("\n\n") : ""
      })) : []
    })) : [createEmptySection(1)],
    internalLinks: Array.isArray(post.internalLinks) && post.internalLinks.length > 0 ? post.internalLinks.map((l) => ({ label: l.label || "", to: l.to || "" })) : [],
    faq: Array.isArray(post.faq) && post.faq.length > 0 ? post.faq.map((f) => ({ q: f.q || "", a: f.a || "" })) : [{ q: "", a: "" }]
  };
}
function formToPayload(form, overrideStatus) {
  return {
    slug: form.slug,
    status: overrideStatus || form.status,
    h1: form.h1,
    seoTitle: form.seoTitle,
    metaDescription: form.metaDescription,
    categoryId: form.categoryId,
    publishedAt: form.publishedAt,
    readTime: form.readTime,
    authorId: form.authorId,
    reviewedBy: form.reviewedBy,
    coverPreset: form.coverPreset,
    coverUrl: form.coverUrl,
    coverAlt: form.coverAlt,
    excerpt: form.excerpt,
    featured: form.featured,
    keyTakeaways: form.keyTakeaways.map((t) => t.trim()).filter(Boolean),
    sections: form.sections.map((sec, idx) => ({
      id: slugifyTitle(sec.heading) || sec.id || `section-${idx + 1}`,
      heading: sec.heading.trim(),
      paragraphs: sec.paragraphsText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
      bullets: sec.bulletsText.split("\n").map((b) => b.trim()).filter(Boolean),
      numbered: sec.numberedText.split("\n").map((n) => n.trim()).filter(Boolean),
      subsections: (sec.subsections || []).map((sub) => ({
        heading: sub.heading.trim(),
        paragraphs: sub.paragraphsText.split(/\n\s*\n/).map((sp) => sp.trim()).filter(Boolean)
      })).filter((sub) => sub.heading && sub.paragraphs.length > 0)
    })),
    internalLinks: form.internalLinks.map((l) => ({ label: l.label.trim(), to: l.to.trim() })).filter((l) => l.label && l.to),
    faq: form.faq.map((f) => ({ q: f.q.trim(), a: f.a.trim() })).filter((f) => f.q && f.a)
  };
}
function formatReadableError(err) {
  const raw = err?.message || String(err || "Action failed.");
  if (raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      return parsed.error || "Permission or validation error while saving.";
    } catch {
      return raw;
    }
  }
  return raw;
}
const BlogStudioWorkspace = () => {
  const {
    user,
    authReady,
    isAdmin,
    gateRequired,
    gateCustomConfigured,
    gateUnlocked,
    hasActiveGatePasscode,
    authError,
    authNotice,
    needsConsoleSetup,
    verifyGatePasscode,
    loginWithCredentials,
    setupInitialPassword,
    sendQuietPasswordReset,
    sendStudioPasswordVerificationToGmail,
    changeAdminPasswordDirect,
    saveSecurityGateConfig,
    resendVerificationEmail,
    refreshEmailVerifiedStatus,
    logout,
    clearAuthMessages
  } = useAuth();
  const [gateInput, setGateInput] = useState("");
  const [showGateInput, setShowGateInput] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [identifierInput, setIdentifierInput] = useState("");
  const [setupEmailInput, setSetupEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [securityPanelOpen, setSecurityPanelOpen] = useState(false);
  const [newGatePasscode, setNewGatePasscode] = useState("");
  const [confirmGatePasscode, setConfirmGatePasscode] = useState("");
  const [previousGateInput, setPreviousGateInput] = useState("");
  const [newUsernameInput, setNewUsernameInput] = useState("");
  const [showGateSetupPasscode, setShowGateSetupPasscode] = useState(false);
  const [currentPwdInput, setCurrentPwdInput] = useState("");
  const [newPwdInput, setNewPwdInput] = useState("");
  const [confirmNewPwdInput, setConfirmNewPwdInput] = useState("");
  const [securityBusy, setSecurityBusy] = useState(false);
  const [cloudPosts, setCloudPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [form, setForm] = useState(() => createEmptyForm());
  const [slugLocked, setSlugLocked] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [editingSource, setEditingSource] = useState("new");
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState(null);
  const [selectedPresetLink, setSelectedPresetLink] = useState(INTERNAL_LINK_PRESETS[0].to);
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [optimizedCover, setOptimizedCover] = useState(null);
  const [coverBusy, setCoverBusy] = useState(false);
  useEffect(() => {
    return () => {
      if (optimizedCover?.previewUrl) {
        URL.revokeObjectURL(optimizedCover.previewUrl);
      }
    };
  }, [optimizedCover]);
  const visibleCloudPosts = useMemo(
    () => isAdmin ? cloudPosts : [],
    [isAdmin, cloudPosts]
  );
  const existingCloudSlugs = useMemo(
    () => new Set(visibleCloudPosts.map((p) => p.slug)),
    [visibleCloudPosts]
  );
  const allMergedPosts = useMemo(
    () => mergeBuiltInAndCloudPosts(visibleCloudPosts),
    [visibleCloudPosts]
  );
  const unimportedCount = useMemo(
    () => blogPosts.filter((p) => !existingCloudSlugs.has(p.slug)).length,
    [existingCloudSlugs]
  );
  const loadPosts = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingPosts(true);
    try {
      const posts = await fetchAllAdminBlogPosts();
      setCloudPosts(posts);
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setLoadingPosts(false);
    }
  }, [isAdmin]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (!isAdmin) return void 0;
    let active = true;
    fetchAllAdminBlogPosts().then((posts) => {
      if (active && Array.isArray(posts)) setCloudPosts(posts);
    }).catch((err) => {
      if (active) setNotice({ type: "error", text: formatReadableError(err) });
    });
    return () => {
      active = false;
    };
  }, [isAdmin]);
  const switchAuthMode = (nextMode) => {
    setAuthMode(nextMode);
    setPasswordInput("");
    setConfirmPasswordInput("");
    setNotice({ type: "", text: "" });
    clearAuthMessages();
  };
  const handleGateSubmit = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      const ok = await verifyGatePasscode(gateInput);
      if (ok) {
        setGateInput("");
      }
    } finally {
      setAuthBusy(false);
    }
  };
  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setNotice({ type: "", text: "" });
    setAuthBusy(true);
    try {
      const ok = await loginWithCredentials(identifierInput, passwordInput);
      if (ok) {
        setPasswordInput("");
      }
    } finally {
      setAuthBusy(false);
    }
  };
  const handleSetupPasswordSubmit = async (e) => {
    e.preventDefault();
    clearAuthMessages();
    if (passwordInput !== confirmPasswordInput) {
      setNotice({ type: "error", text: "Passwords do not match." });
      return;
    }
    setNotice({ type: "", text: "" });
    setAuthBusy(true);
    try {
      const ok = await setupInitialPassword(setupEmailInput, passwordInput);
      if (ok) {
        setPasswordInput("");
        setConfirmPasswordInput("");
      }
    } finally {
      setAuthBusy(false);
    }
  };
  const handleQuietResetSubmit = async (e) => {
    e.preventDefault();
    setNotice({ type: "", text: "" });
    setAuthBusy(true);
    try {
      await sendQuietPasswordReset(identifierInput);
    } finally {
      setAuthBusy(false);
    }
  };
  const handleSaveSecurityGate = async (e) => {
    e.preventDefault();
    clearAuthMessages();
    setNotice({ type: "", text: "" });
    if (newGatePasscode !== confirmGatePasscode) {
      setNotice({ type: "error", text: "Passcodes do not match." });
      return;
    }
    setSecurityBusy(true);
    try {
      const ok = await saveSecurityGateConfig({
        newPasscode: newGatePasscode,
        newUsername: newUsernameInput,
        previousPasscode: previousGateInput
      });
      if (ok) {
        setNewGatePasscode("");
        setConfirmGatePasscode("");
        setPreviousGateInput("");
        setNewUsernameInput("");
      }
    } finally {
      setSecurityBusy(false);
    }
  };
  const handleDirectPasswordChange = async (e) => {
    e.preventDefault();
    clearAuthMessages();
    setNotice({ type: "", text: "" });
    if (newPwdInput !== confirmNewPwdInput) {
      setNotice({ type: "error", text: "New passwords do not match." });
      return;
    }
    setSecurityBusy(true);
    try {
      const ok = await changeAdminPasswordDirect(currentPwdInput, newPwdInput);
      if (ok) {
        setCurrentPwdInput("");
        setNewPwdInput("");
        setConfirmNewPwdInput("");
      }
    } finally {
      setSecurityBusy(false);
    }
  };
  const handleSendStudioResetToGmail = async () => {
    setNotice({ type: "", text: "" });
    setSecurityBusy(true);
    try {
      await sendStudioPasswordVerificationToGmail();
    } finally {
      setSecurityBusy(false);
    }
  };
  const handleStartNew = () => {
    setForm(createEmptyForm());
    setSlugLocked(false);
    setSlugTouched(false);
    setEditingSource("new");
    setConfirmDeleteSlug(null);
    setOptimizedCover(null);
    setNotice({ type: "", text: "" });
  };
  const handleLoadSampleTemplate = () => {
    setForm(postToForm(SAMPLE_ARTICLE_DATA));
    setSlugLocked(existingCloudSlugs.has(SAMPLE_ARTICLE_DATA.slug));
    setSlugTouched(true);
    setEditingSource("new");
    setOptimizedCover(null);
    setNotice({
      type: "success",
      text: "Sample article template loaded! Review each field (H1, URL Slug, H2/H3 Sections, FAQ), edit your topic, and click Publish or Save as Draft."
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleDownloadWordSample = () => {
    downloadSampleWordTemplate();
    setNotice({
      type: "success",
      text: "Downloaded HTI-Blog-Article-Sample-Template.doc (MS Word sample article & SEO checklist)."
    });
  };
  const handleLoadPost = (post) => {
    setForm(postToForm(post));
    const isCloud = existingCloudSlugs.has(post.slug);
    setSlugLocked(isCloud);
    setSlugTouched(true);
    setEditingSource(isCloud ? "cloud" : "built-in");
    setConfirmDeleteSlug(null);
    setOptimizedCover(null);
    setNotice({ type: "", text: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleHeadlineChange = (val) => {
    setForm((prev) => ({
      ...prev,
      h1: val,
      slug: !slugLocked && !slugTouched ? slugifyTitle(val) : prev.slug,
      seoTitle: prev.seoTitle === "" || prev.seoTitle === `${prev.h1.slice(0, 52)} | HTI` ? val ? `${val.slice(0, 52)} | HTI` : "" : prev.seoTitle
    }));
  };
  const handleCustomImageSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverBusy(true);
    setNotice({ type: "", text: "" });
    try {
      const result = await optimizeCoverImageToWebP(file);
      setOptimizedCover(result);
      setNotice({
        type: "success",
        text: `Image auto-cropped & compressed to ${result.width}×${result.height} WebP (${result.sizeKB} KB). Click "Upload Cover to Cloud" or "Download WebP".`
      });
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setCoverBusy(false);
    }
  };
  const handleUploadOptimizedCover = async () => {
    if (!optimizedCover?.blob) return;
    setCoverBusy(true);
    setNotice({ type: "", text: "" });
    try {
      const url = await uploadBlogCoverToStorage(
        optimizedCover.blob,
        form.slug || form.h1 || "hti-blog"
      );
      setForm((prev) => ({ ...prev, coverPreset: "custom", coverUrl: url }));
      setNotice({
        type: "success",
        text: "Custom 768×512 WebP cover uploaded to Cloud Storage and linked to this article!"
      });
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setCoverBusy(false);
    }
  };
  const handleDownloadOptimizedCover = () => {
    if (!optimizedCover?.blob) return;
    const fileSlug = slugifyTitle(form.slug || form.h1) || "hti-blog-cover";
    const url = URL.createObjectURL(optimizedCover.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileSlug}-768x512.webp`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  };
  const handleSave = async (overrideStatus) => {
    setSaving(true);
    setNotice({ type: "", text: "" });
    try {
      const targetStatus = overrideStatus || form.status;
      const payload = formToPayload(form, targetStatus);
      const savedSlug = await saveBlogPost(payload, existingCloudSlugs);
      await loadPosts();
      setForm((prev) => ({ ...prev, slug: savedSlug, status: targetStatus }));
      setSlugLocked(true);
      setSlugTouched(true);
      setEditingSource("cloud");
      setNotice({
        type: "success",
        text: targetStatus === "published" ? `Published! Your article is now live at /blog/${savedSlug}` : `Draft saved securely at /blog/${savedSlug} (hidden from public visitors).`
      });
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setSaving(false);
    }
  };
  const handleQuickToggleStatus = async (post) => {
    setSaving(true);
    setNotice({ type: "", text: "" });
    try {
      const nextStatus = post.status === "draft" ? "published" : "draft";
      await saveBlogPost({ ...post, status: nextStatus }, existingCloudSlugs);
      await loadPosts();
      if (form.slug === post.slug) {
        setForm((prev) => ({ ...prev, status: nextStatus }));
      }
      setNotice({
        type: "success",
        text: nextStatus === "published" ? `"${post.h1}" is now Published live.` : `"${post.h1}" moved to Draft.`
      });
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setSaving(false);
    }
  };
  const handleDeleteCloudPost = async (slug) => {
    setSaving(true);
    setNotice({ type: "", text: "" });
    try {
      await deleteBlogPost(slug);
      setConfirmDeleteSlug(null);
      await loadPosts();
      if (form.slug === slug) {
        handleStartNew();
      }
      setNotice({
        type: "success",
        text: `Deleted cloud article "/blog/${slug}".`
      });
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setSaving(false);
    }
  };
  const handleImportBuiltIn = async () => {
    setImporting(true);
    setNotice({ type: "", text: "" });
    try {
      const count = await importBuiltInArticlesToCloud(existingCloudSlugs);
      await loadPosts();
      setNotice({
        type: "success",
        text: count > 0 ? `Imported ${count} starter articles to Cloud Studio. You can now edit or unpublish them anytime.` : "All starter articles are already synced in Cloud Studio."
      });
    } catch (err) {
      setNotice({ type: "error", text: formatReadableError(err) });
    } finally {
      setImporting(false);
    }
  };
  const updateSection = (idx, patch) => {
    setForm((prev) => {
      const next = [...prev.sections];
      next[idx] = { ...next[idx], ...patch };
      return { ...prev, sections: next };
    });
  };
  const moveSection = (idx, dir) => {
    setForm((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.sections.length) return prev;
      const next = [...prev.sections];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, sections: next };
    });
  };
  const removeSection = (idx) => {
    setForm((prev) => {
      if (prev.sections.length <= 1) return prev;
      return { ...prev, sections: prev.sections.filter((_, i) => i !== idx) };
    });
  };
  const addSubsection = (secIdx) => {
    setForm((prev) => {
      const next = [...prev.sections];
      const subs = next[secIdx].subsections || [];
      next[secIdx] = {
        ...next[secIdx],
        subsections: [...subs, { heading: "", paragraphsText: "" }]
      };
      return { ...prev, sections: next };
    });
  };
  const updateSubsection = (secIdx, subIdx, patch) => {
    setForm((prev) => {
      const next = [...prev.sections];
      const subs = [...next[secIdx].subsections || []];
      subs[subIdx] = { ...subs[subIdx], ...patch };
      next[secIdx] = { ...next[secIdx], subsections: subs };
      return { ...prev, sections: next };
    });
  };
  const removeSubsection = (secIdx, subIdx) => {
    setForm((prev) => {
      const next = [...prev.sections];
      next[secIdx] = {
        ...next[secIdx],
        subsections: (next[secIdx].subsections || []).filter((_, i) => i !== subIdx)
      };
      return { ...prev, sections: next };
    });
  };
  const addPresetInternalLink = () => {
    const preset = INTERNAL_LINK_PRESETS.find((p) => p.to === selectedPresetLink);
    if (!preset) return;
    setForm((prev) => {
      if (prev.internalLinks.some((l) => l.to === preset.to)) return prev;
      return {
        ...prev,
        internalLinks: [...prev.internalLinks, { label: preset.label, to: preset.to }]
      };
    });
  };
  const previewImageSrc = optimizedCover?.previewUrl || resolveBlogCoverImage(form.coverPreset, form.coverUrl);
  const consoleAuthUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/providers`;
  if (!authReady) {
    return /* @__PURE__ */ jsxDEV("div", { className: "admin-page", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-shell", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-card compact", children: [
      /* @__PURE__ */ jsxDEV(RefreshCw, { size: 22, className: "admin-spin", "aria-hidden": "true" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 734,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { children: "Loading…" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 735,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 733,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 732,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 731,
      columnNumber: 7
    }, void 0);
  }
  if (!user && !gateUnlocked) {
    return /* @__PURE__ */ jsxDEV("div", { className: "admin-page", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-shell", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-card compact", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "admin-lock-badge", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(Lock, { size: 21 }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 749,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 748,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { children: "Enter Password" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 751,
        columnNumber: 13
      }, void 0),
      authNotice && /* @__PURE__ */ jsxDEV("div", { className: "admin-alert success left", role: "status", children: [
        /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 17, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 755,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: authNotice }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 756,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 754,
        columnNumber: 15
      }, void 0),
      authError && /* @__PURE__ */ jsxDEV("div", { className: "admin-alert error left", role: "alert", children: [
        /* @__PURE__ */ jsxDEV(ShieldAlert, { size: 17, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 762,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: authError }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 763,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 761,
        columnNumber: 15
      }, void 0),
      /* @__PURE__ */ jsxDEV("form", { className: "admin-auth-form", onSubmit: handleGateSubmit, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-gate-passcode", children: "PIN / Password" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 769,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "admin-pwd-wrap", children: [
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                id: "admin-gate-passcode",
                type: showGateInput ? "text" : "password",
                required: true,
                autoFocus: true,
                value: gateInput,
                onChange: (e) => setGateInput(e.target.value),
                placeholder: "Enter PIN or password",
                autoComplete: "off"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 771,
                columnNumber: 19
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: "admin-pwd-eye",
                onClick: () => setShowGateInput((v) => !v),
                "aria-label": showGateInput ? "Hide password" : "Show password",
                children: showGateInput ? /* @__PURE__ */ jsxDEV(EyeOff, { size: 16 }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 787,
                  columnNumber: 38
                }, void 0) : /* @__PURE__ */ jsxDEV(Eye, { size: 16 }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 787,
                  columnNumber: 61
                }, void 0)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 781,
                columnNumber: 19
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 770,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 768,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "submit",
            className: "admin-btn primary large full",
            disabled: authBusy,
            children: [
              /* @__PURE__ */ jsxDEV(KeyRound, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 797,
                columnNumber: 17
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: authBusy ? "Checking…" : "Continue" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 798,
                columnNumber: 17
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 792,
            columnNumber: 15
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 767,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-footer", children: /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "admin-text-link", children: "Back" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 803,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 802,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 747,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 746,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 745,
      columnNumber: 7
    }, void 0);
  }
  if (!user) {
    return /* @__PURE__ */ jsxDEV("div", { className: "admin-page", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-shell", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-card compact", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "admin-lock-badge", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(Lock, { size: 21 }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 820,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 819,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { children: authMode === "setup" ? "First-Time Setup" : authMode === "reset" ? "Password Recovery" : "Admin Sign In" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 822,
        columnNumber: 13
      }, void 0),
      authNotice && /* @__PURE__ */ jsxDEV("div", { className: "admin-alert success left", role: "status", children: [
        /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 17, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 832,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: authNotice }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 833,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 831,
        columnNumber: 15
      }, void 0),
      (authError || notice.text) && /* @__PURE__ */ jsxDEV("div", { className: "admin-alert error left", role: "alert", children: [
        /* @__PURE__ */ jsxDEV(ShieldAlert, { size: 17, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 839,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: authError || notice.text }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 840,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 838,
        columnNumber: 15
      }, void 0),
      needsConsoleSetup && /* @__PURE__ */ jsxDEV("div", { className: "admin-console-guide", children: [
        /* @__PURE__ */ jsxDEV("strong", { children: "One-time Firebase Console step:" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 846,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("ol", { children: [
          /* @__PURE__ */ jsxDEV("li", { children: [
            "Open",
            " ",
            /* @__PURE__ */ jsxDEV("a", { href: consoleAuthUrl, target: "_blank", rel: "noopener noreferrer", children: "Firebase Authentication → Sign-in method" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 850,
              columnNumber: 21
            }, void 0),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 848,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("li", { children: [
            "Click ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Email/Password" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 856,
              columnNumber: 27
            }, void 0),
            ", turn ON ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Enable" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 856,
              columnNumber: 68
            }, void 0),
            ", and click ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Save" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 856,
              columnNumber: 103
            }, void 0),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 855,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("li", { children: [
            "Return here and click ",
            /* @__PURE__ */ jsxDEV("strong", { children: "First-time setup" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 859,
              columnNumber: 43
            }, void 0),
            " (or ",
            /* @__PURE__ */ jsxDEV("strong", { children: "Sign In" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 859,
              columnNumber: 81
            }, void 0),
            " if already created)."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 858,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 847,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 845,
        columnNumber: 15
      }, void 0),
      authMode === "signin" && /* @__PURE__ */ jsxDEV("form", { className: "admin-auth-form", onSubmit: handleSignInSubmit, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-login-id", children: "Username or Email" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 868,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              id: "admin-login-id",
              type: "text",
              required: true,
              value: identifierInput,
              onChange: (e) => setIdentifierInput(e.target.value),
              placeholder: "Username or email",
              autoComplete: "username"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 869,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 867,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-login-password", children: "Password" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 880,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "admin-pwd-wrap", children: [
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                id: "admin-login-password",
                type: showAuthPassword ? "text" : "password",
                required: true,
                value: passwordInput,
                onChange: (e) => setPasswordInput(e.target.value),
                placeholder: "Enter password",
                autoComplete: "current-password"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 882,
                columnNumber: 21
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: "admin-pwd-eye",
                onClick: () => setShowAuthPassword((v) => !v),
                "aria-label": showAuthPassword ? "Hide password" : "Show password",
                children: showAuthPassword ? /* @__PURE__ */ jsxDEV(EyeOff, { size: 16 }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 897,
                  columnNumber: 43
                }, void 0) : /* @__PURE__ */ jsxDEV(Eye, { size: 16 }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 897,
                  columnNumber: 66
                }, void 0)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 891,
                columnNumber: 21
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 881,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 879,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "submit",
            className: "admin-btn primary large full",
            disabled: authBusy,
            children: [
              /* @__PURE__ */ jsxDEV(KeyRound, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 906,
                columnNumber: 19
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: authBusy ? "Signing In…" : "Sign In" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 907,
                columnNumber: 19
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 901,
            columnNumber: 17
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 866,
        columnNumber: 15
      }, void 0),
      authMode === "setup" && /* @__PURE__ */ jsxDEV("form", { className: "admin-auth-form", onSubmit: handleSetupPasswordSubmit, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-setup-email", children: "Admin Email" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 915,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              id: "admin-setup-email",
              type: "email",
              required: true,
              value: setupEmailInput,
              onChange: (e) => setSetupEmailInput(e.target.value),
              placeholder: "Enter admin email",
              autoComplete: "email"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 916,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 914,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-setup-pwd", children: "New Password (min 8 chars)" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 927,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              id: "admin-setup-pwd",
              type: "password",
              required: true,
              minLength: 8,
              value: passwordInput,
              onChange: (e) => setPasswordInput(e.target.value),
              placeholder: "Create password",
              autoComplete: "new-password"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 928,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 926,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-setup-confirm", children: "Confirm Password" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 940,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              id: "admin-setup-confirm",
              type: "password",
              required: true,
              minLength: 8,
              value: confirmPasswordInput,
              onChange: (e) => setConfirmPasswordInput(e.target.value),
              placeholder: "Re-enter password",
              autoComplete: "new-password"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 941,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 939,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "submit",
            className: "admin-btn primary large full",
            disabled: authBusy,
            children: [
              /* @__PURE__ */ jsxDEV(ShieldCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 957,
                columnNumber: 19
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: authBusy ? "Creating…" : "Set Password" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 958,
                columnNumber: 19
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 952,
            columnNumber: 17
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 913,
        columnNumber: 15
      }, void 0),
      authMode === "reset" && /* @__PURE__ */ jsxDEV("form", { className: "admin-auth-form", onSubmit: handleQuietResetSubmit, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "admin-reset-id", children: gateRequired && gateUnlocked ? "Username or Email (Optional)" : "Admin Email" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 966,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              id: "admin-reset-id",
              type: "text",
              required: !(gateRequired && gateUnlocked),
              value: identifierInput,
              onChange: (e) => setIdentifierInput(e.target.value),
              placeholder: gateRequired && gateUnlocked ? "Enter username or leave blank" : "Enter admin email",
              autoComplete: "username"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 969,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 965,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "submit",
            className: "admin-btn primary large full",
            disabled: authBusy,
            children: [
              /* @__PURE__ */ jsxDEV(MailCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 988,
                columnNumber: 19
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: authBusy ? "Sending…" : "Send Verification to Gmail" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 989,
                columnNumber: 19
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 983,
            columnNumber: 17
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 964,
        columnNumber: 15
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-links-row", children: authMode !== "signin" ? /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "admin-link-btn",
          onClick: () => switchAuthMode("signin"),
          children: "Back to Sign In"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 996,
          columnNumber: 17
        },
        void 0
      ) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-link-btn",
            onClick: () => switchAuthMode("reset"),
            children: "Forgot password?"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1005,
            columnNumber: 19
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "admin-link-sep", "aria-hidden": "true", children: "·" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1012,
          columnNumber: 19
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-link-btn",
            onClick: () => switchAuthMode("setup"),
            children: "First-time setup"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1013,
            columnNumber: 19
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1004,
        columnNumber: 17
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 994,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-footer", children: /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "admin-text-link", children: "Back" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1025,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1024,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 818,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 817,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 816,
      columnNumber: 7
    }, void 0);
  }
  if (!user.emailVerified) {
    return /* @__PURE__ */ jsxDEV("div", { className: "admin-page", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-shell", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-card compact", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "admin-lock-badge", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(MailCheck, { size: 21 }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1042,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1041,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { children: "Verify Email" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1044,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "admin-auth-sub", children: "Open your registered Gmail inbox, click the verification link, and then press Continue." }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1045,
        columnNumber: 13
      }, void 0),
      authNotice && /* @__PURE__ */ jsxDEV("div", { className: "admin-alert success left", role: "status", children: [
        /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 17, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1051,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: authNotice }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1052,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1050,
        columnNumber: 15
      }, void 0),
      authError && /* @__PURE__ */ jsxDEV("div", { className: "admin-alert error left", role: "alert", children: [
        /* @__PURE__ */ jsxDEV(ShieldAlert, { size: 17, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1057,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: authError }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1058,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1056,
        columnNumber: 15
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-actions", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-btn primary large full",
            onClick: refreshEmailVerifiedStatus,
            children: [
              /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1068,
                columnNumber: 17
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Continue" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1069,
                columnNumber: 17
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1063,
            columnNumber: 15
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "admin-btn secondary", onClick: resendVerificationEmail, children: "Resend" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1071,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "admin-btn ghost", onClick: logout, children: "Sign Out" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1074,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1062,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1040,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1039,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1038,
      columnNumber: 7
    }, void 0);
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxDEV("div", { className: "admin-page", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-shell", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-card compact", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "admin-lock-badge warn", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(ShieldAlert, { size: 21 }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1091,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1090,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { children: "Access Denied" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1093,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-auth-actions", children: [
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "admin-btn primary", onClick: logout, children: [
          /* @__PURE__ */ jsxDEV(LogOut, { size: 16, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1096,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Sign Out" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1097,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1095,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "admin-btn secondary", children: "Back" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1099,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1094,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1089,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1088,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1087,
      columnNumber: 7
    }, void 0);
  }
  const showSecurityDrawer = securityPanelOpen;
  return /* @__PURE__ */ jsxDEV("div", { className: "admin-page", children: /* @__PURE__ */ jsxDEV("div", { className: "admin-shell", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "admin-topbar", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("p", { className: "admin-eyebrow", children: "HTI No-Code Blog Studio" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1117,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("h1", { children: "Manage & Publish Clinical Articles" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1118,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "admin-session-line", children: [
          "Verified Admin Session · Auto-locks after 2m inactivity · ",
          visibleCloudPosts.length,
          " Cloud Articles"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1119,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1116,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-topbar-actions", children: [
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "admin-btn secondary", onClick: handleStartNew, children: [
          /* @__PURE__ */ jsxDEV(Plus, { size: 16, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1126,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "New Article" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1127,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1125,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-btn secondary",
            onClick: handleLoadSampleTemplate,
            children: [
              /* @__PURE__ */ jsxDEV(Sparkles, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1135,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Load Sample Article" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1136,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1130,
            columnNumber: 13
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-btn secondary",
            onClick: handleDownloadWordSample,
            children: [
              /* @__PURE__ */ jsxDEV(FileSpreadsheet, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1144,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Download Word Sample (.doc)" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1145,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1139,
            columnNumber: 13
          },
          void 0
        ),
        unimportedCount > 0 && /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-btn secondary",
            onClick: handleImportBuiltIn,
            disabled: importing,
            children: [
              /* @__PURE__ */ jsxDEV(CloudUpload, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1155,
                columnNumber: 17
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: importing ? "Syncing…" : `Sync ${unimportedCount} Starter Articles` }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1156,
                columnNumber: 17
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1149,
            columnNumber: 15
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: `admin-btn ${securityPanelOpen ? "primary" : "secondary"}`,
            onClick: () => {
              setSecurityPanelOpen((v) => !v);
              clearAuthMessages();
            },
            children: [
              /* @__PURE__ */ jsxDEV(KeyRound, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1172,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Security & Password" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1173,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1164,
            columnNumber: 13
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "admin-btn secondary", children: [
          /* @__PURE__ */ jsxDEV(ExternalLink, { size: 16, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1177,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "View Live Blog" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1178,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1176,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("button", { type: "button", className: "admin-btn ghost", onClick: logout, children: [
          /* @__PURE__ */ jsxDEV(LogOut, { size: 16, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1182,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Sign Out" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1183,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1181,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1124,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1115,
      columnNumber: 9
    }, void 0),
    (notice.text || authNotice || authError) && /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: `admin-alert ${notice.type === "error" || authError ? "error" : "success"}`,
        role: "status",
        children: [
          notice.type === "error" || authError ? /* @__PURE__ */ jsxDEV(ShieldAlert, { size: 18, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1194,
            columnNumber: 15
          }, void 0) : /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 18, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1196,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: authError || notice.text || authNotice }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1198,
            columnNumber: 13
          }, void 0)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1189,
        columnNumber: 11
      },
      void 0
    ),
    showSecurityDrawer && /* @__PURE__ */ jsxDEV("section", { className: "admin-security-panel", "aria-label": "Security Gate and Password Settings", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "admin-security-head", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("span", { className: "admin-editor-mode", children: "Private Account Protection" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1206,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { children: "Security Gate, Username & Password Settings" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1207,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1205,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-mini-btn",
            onClick: () => setSecurityPanelOpen(false),
            children: "Close Panel"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1209,
            columnNumber: 15
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1204,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "admin-security-grid", children: [
        /* @__PURE__ */ jsxDEV("form", { className: "admin-security-card", onSubmit: handleSaveSecurityGate, children: [
          /* @__PURE__ */ jsxDEV("h3", { children: "1. Step-1 Access Passcode & Login Username" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1221,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "admin-help-note", children: "Update the Step 1 Access Passcode or set an optional Username so your Gmail never needs to be typed or shown." }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1222,
            columnNumber: 17
          }, void 0),
          gateCustomConfigured && !hasActiveGatePasscode && /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
            /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-prev-gate", children: "Previous Access Passcode (if replacing old one)" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1228,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                id: "sec-prev-gate",
                type: "password",
                value: previousGateInput,
                onChange: (e) => setPreviousGateInput(e.target.value),
                placeholder: "Current passcode",
                autoComplete: "off"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1229,
                columnNumber: 21
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1227,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
            /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-new-gate", children: "Access Passcode (min 6 chars) *" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1241,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "admin-pwd-wrap", children: [
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  id: "sec-new-gate",
                  type: showGateSetupPasscode ? "text" : "password",
                  required: true,
                  minLength: 6,
                  value: newGatePasscode,
                  onChange: (e) => setNewGatePasscode(e.target.value),
                  placeholder: "Enter Step 1 passcode",
                  autoComplete: "new-password"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1243,
                  columnNumber: 21
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  className: "admin-pwd-eye",
                  onClick: () => setShowGateSetupPasscode((v) => !v),
                  "aria-label": showGateSetupPasscode ? "Hide passcode" : "Show passcode",
                  children: showGateSetupPasscode ? /* @__PURE__ */ jsxDEV(EyeOff, { size: 16 }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1259,
                    columnNumber: 48
                  }, void 0) : /* @__PURE__ */ jsxDEV(Eye, { size: 16 }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1259,
                    columnNumber: 71
                  }, void 0)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1253,
                  columnNumber: 21
                },
                void 0
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1242,
              columnNumber: 19
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1240,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
            /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-confirm-gate", children: "Confirm Access Passcode *" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1265,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                id: "sec-confirm-gate",
                type: showGateSetupPasscode ? "text" : "password",
                required: true,
                minLength: 6,
                value: confirmGatePasscode,
                onChange: (e) => setConfirmGatePasscode(e.target.value),
                placeholder: "Re-enter Step 1 passcode",
                autoComplete: "new-password"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1266,
                columnNumber: 19
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1264,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
            /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-username", children: "Login Username (Optional Alias)" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1279,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                id: "sec-username",
                type: "text",
                value: newUsernameInput,
                onChange: (e) => setNewUsernameInput(e.target.value),
                placeholder: "e.g., htiadmin",
                autoComplete: "off"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1280,
                columnNumber: 19
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1278,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "submit",
              className: "admin-btn primary",
              disabled: securityBusy,
              children: [
                /* @__PURE__ */ jsxDEV(ShieldCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1295,
                  columnNumber: 19
                }, void 0),
                /* @__PURE__ */ jsxDEV("span", { children: securityBusy ? "Saving…" : "Save Access Passcode & Username" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1296,
                  columnNumber: 19
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1290,
              columnNumber: 17
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1220,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "admin-security-card", children: [
          /* @__PURE__ */ jsxDEV("h3", { children: "2. Change Password (Gmail Verification)" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1302,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "admin-help-note", children: "Send a verified password-change link directly to your Gmail inbox, or update your password immediately using your current password." }, void 0, false, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1303,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "admin-btn secondary full",
              onClick: handleSendStudioResetToGmail,
              disabled: securityBusy,
              children: [
                /* @__PURE__ */ jsxDEV(MailCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1313,
                  columnNumber: 19
                }, void 0),
                /* @__PURE__ */ jsxDEV("span", { children: "Send Password Verification Link to Gmail" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1314,
                  columnNumber: 19
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1307,
              columnNumber: 17
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("form", { className: "admin-security-subform", onSubmit: handleDirectPasswordChange, children: [
            /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
              /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-curr-pwd", children: "Current Password" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1319,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  id: "sec-curr-pwd",
                  type: "password",
                  required: true,
                  value: currentPwdInput,
                  onChange: (e) => setCurrentPwdInput(e.target.value),
                  placeholder: "Current password",
                  autoComplete: "current-password"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1320,
                  columnNumber: 21
                },
                void 0
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1318,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "admin-grid-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-new-pwd", children: "New Password" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1332,
                  columnNumber: 23
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    id: "sec-new-pwd",
                    type: "password",
                    required: true,
                    minLength: 8,
                    value: newPwdInput,
                    onChange: (e) => setNewPwdInput(e.target.value),
                    placeholder: "Min 8 chars",
                    autoComplete: "new-password"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1333,
                    columnNumber: 23
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1331,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                /* @__PURE__ */ jsxDEV("label", { htmlFor: "sec-confirm-new-pwd", children: "Confirm New" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1345,
                  columnNumber: 23
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    id: "sec-confirm-new-pwd",
                    type: "password",
                    required: true,
                    minLength: 8,
                    value: confirmNewPwdInput,
                    onChange: (e) => setConfirmNewPwdInput(e.target.value),
                    placeholder: "Re-enter",
                    autoComplete: "new-password"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1346,
                    columnNumber: 23
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1344,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1330,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "submit",
                className: "admin-btn primary",
                disabled: securityBusy,
                children: [
                  /* @__PURE__ */ jsxDEV(KeyRound, { size: 15, "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1363,
                    columnNumber: 21
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: securityBusy ? "Updating…" : "Update Password" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1364,
                    columnNumber: 21
                  }, void 0)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1358,
                columnNumber: 19
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1317,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1301,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1218,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1203,
      columnNumber: 11
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "admin-workspace", children: [
      /* @__PURE__ */ jsxDEV("aside", { className: "admin-sidebar", "aria-label": "Blog articles list", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "admin-panel-head", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: [
            "All Articles (",
            allMergedPosts.length,
            ")"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1376,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "admin-icon-btn",
              onClick: loadPosts,
              "aria-label": "Refresh cloud articles",
              title: "Refresh cloud articles",
              children: /* @__PURE__ */ jsxDEV(RefreshCw, { size: 15, className: loadingPosts ? "admin-spin" : "", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1384,
                columnNumber: 17
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1377,
              columnNumber: 15
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1375,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "admin-post-list", children: allMergedPosts.map((post) => {
          const isCloud = existingCloudSlugs.has(post.slug);
          const isSelected = form.slug === post.slug;
          const isDraft = post.status === "draft";
          return /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: `admin-post-item ${isSelected ? "selected" : ""}`,
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: "admin-post-item-meta", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: `admin-status-text ${isDraft ? "draft" : "live"}`, children: isCloud ? isDraft ? "Draft (Cloud)" : "Published (Cloud)" : "Starter Template" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1400,
                    columnNumber: 23
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: post.categoryLabel }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1403,
                    columnNumber: 23
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1399,
                  columnNumber: 21
                }, void 0),
                /* @__PURE__ */ jsxDEV("h3", { children: post.h1 }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1406,
                  columnNumber: 21
                }, void 0),
                /* @__PURE__ */ jsxDEV("p", { className: "admin-post-slug", children: [
                  "/blog/",
                  post.slug
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1407,
                  columnNumber: 21
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-post-actions", children: [
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-mini-btn primary",
                      onClick: () => handleLoadPost(post),
                      children: [
                        /* @__PURE__ */ jsxDEV(FileText, { size: 13, "aria-hidden": "true" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1415,
                          columnNumber: 25
                        }, void 0),
                        /* @__PURE__ */ jsxDEV("span", { children: "Edit" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1416,
                          columnNumber: 25
                        }, void 0)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1410,
                      columnNumber: 23
                    },
                    void 0
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-mini-btn",
                      onClick: () => handleQuickToggleStatus(post),
                      disabled: saving,
                      children: /* @__PURE__ */ jsxDEV("span", { children: !isCloud ? "Save to Cloud" : isDraft ? "Publish" : "Set Draft" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1425,
                        columnNumber: 25
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1419,
                      columnNumber: 23
                    },
                    void 0
                  ),
                  /* @__PURE__ */ jsxDEV(
                    Link,
                    {
                      to: `/blog/${post.slug}`,
                      className: "admin-mini-btn",
                      "aria-label": `Open ${post.h1}`,
                      children: /* @__PURE__ */ jsxDEV(ExternalLink, { size: 13, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1439,
                        columnNumber: 25
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1434,
                      columnNumber: 23
                    },
                    void 0
                  ),
                  isCloud && confirmDeleteSlug !== post.slug && /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-mini-btn danger",
                      onClick: () => setConfirmDeleteSlug(post.slug),
                      "aria-label": `Delete ${post.h1}`,
                      children: /* @__PURE__ */ jsxDEV(Trash2, { size: 13, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1449,
                        columnNumber: 27
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1443,
                      columnNumber: 25
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1409,
                  columnNumber: 21
                }, void 0),
                isCloud && confirmDeleteSlug === post.slug && /* @__PURE__ */ jsxDEV("div", { className: "admin-delete-confirm", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Delete from cloud?" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1456,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        type: "button",
                        className: "admin-mini-btn danger solid",
                        onClick: () => handleDeleteCloudPost(post.slug),
                        disabled: saving,
                        children: "Yes, Delete"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1458,
                        columnNumber: 27
                      },
                      void 0
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        type: "button",
                        className: "admin-mini-btn",
                        onClick: () => setConfirmDeleteSlug(null),
                        children: "Cancel"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1466,
                        columnNumber: 27
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1457,
                    columnNumber: 25
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1455,
                  columnNumber: 23
                }, void 0)
              ]
            },
            post.slug,
            true,
            {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1395,
              columnNumber: 19
            },
            void 0
          );
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1388,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1374,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("section", { className: "admin-editor-panel", "aria-label": "No-code blog editor", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "admin-editor-header", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("span", { className: "admin-editor-mode", children: editingSource === "cloud" ? "Editing Live Cloud Article" : editingSource === "built-in" ? "Editing Starter Template (Saves to Cloud)" : "Create New Blog Article" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1486,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("h2", { children: form.h1 || "Untitled Clinical Article" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
              lineNumber: 1493,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1485,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "admin-editor-top-btns", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: "admin-btn secondary",
                onClick: () => handleSave("draft"),
                disabled: saving,
                children: [
                  /* @__PURE__ */ jsxDEV(Save, { size: 15, "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1503,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: saving ? "Saving…" : "Save Draft" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1504,
                    columnNumber: 19
                  }, void 0)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1497,
                columnNumber: 17
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: "admin-btn primary",
                onClick: () => handleSave("published"),
                disabled: saving,
                children: [
                  /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 15, "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1512,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: saving ? "Publishing…" : "Publish Live" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1513,
                    columnNumber: 19
                  }, void 0)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1506,
                columnNumber: 17
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1496,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
          lineNumber: 1484,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "form",
          {
            className: "admin-form",
            onSubmit: (e) => {
              e.preventDefault();
              handleSave(form.status);
            },
            children: [
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "1. Headline, URL & Surgeon Byline" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1527,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                  /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-h1", children: "Article Headline (H1) *" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1530,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      id: "blog-h1",
                      type: "text",
                      required: true,
                      value: form.h1,
                      onChange: (e) => handleHeadlineChange(e.target.value),
                      placeholder: "e.g., How Many Grafts Do You Need for a Natural Hairline?"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1531,
                      columnNumber: 19
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1529,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-grid-2", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-slug", children: [
                      "URL Slug * ",
                      slugLocked ? "(Locked for existing SEO URL)" : "(Auto-generated)"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1543,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        id: "blog-slug",
                        type: "text",
                        required: true,
                        readOnly: slugLocked,
                        value: form.slug,
                        onChange: (e) => {
                          setSlugTouched(true);
                          setForm((prev) => ({ ...prev, slug: slugifyTitle(e.target.value) }));
                        },
                        placeholder: "how-many-grafts-natural-hairline"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1546,
                        columnNumber: 21
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1542,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-category", children: "Category *" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1561,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "select",
                      {
                        id: "blog-category",
                        value: form.categoryId,
                        onChange: (e) => setForm((prev) => ({ ...prev, categoryId: e.target.value })),
                        children: BLOG_CATEGORIES.filter((c) => c.id !== "all").map((cat) => /* @__PURE__ */ jsxDEV("option", { value: cat.id, children: cat.label }, cat.id, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1568,
                          columnNumber: 25
                        }, void 0))
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1562,
                        columnNumber: 21
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1560,
                    columnNumber: 19
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1541,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-grid-3", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-author", children: "Author *" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1578,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "select",
                      {
                        id: "blog-author",
                        value: form.authorId,
                        onChange: (e) => setForm((prev) => ({ ...prev, authorId: e.target.value })),
                        children: AUTHOR_OPTIONS.map((authOpt) => /* @__PURE__ */ jsxDEV("option", { value: authOpt.id, children: authOpt.name }, authOpt.id, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1585,
                          columnNumber: 25
                        }, void 0))
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1579,
                        columnNumber: 21
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1577,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-date", children: "Publish Date" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1593,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        id: "blog-date",
                        type: "date",
                        value: form.publishedAt,
                        onChange: (e) => setForm((prev) => ({ ...prev, publishedAt: e.target.value }))
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1594,
                        columnNumber: 21
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1592,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-readtime", children: "Read Time" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1603,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        id: "blog-readtime",
                        type: "text",
                        value: form.readTime,
                        onChange: (e) => setForm((prev) => ({ ...prev, readTime: e.target.value })),
                        placeholder: "5 min read"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1604,
                        columnNumber: 21
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1602,
                    columnNumber: 19
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1576,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-grid-2 admin-align-center", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-status", children: "Visibility Status" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1616,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "select",
                      {
                        id: "blog-status",
                        value: form.status,
                        onChange: (e) => setForm((prev) => ({ ...prev, status: e.target.value })),
                        children: [
                          /* @__PURE__ */ jsxDEV("option", { value: "published", children: "Published (Visible on /blog)" }, void 0, false, {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1622,
                            columnNumber: 23
                          }, void 0),
                          /* @__PURE__ */ jsxDEV("option", { value: "draft", children: "Draft (Admin Preview Only)" }, void 0, false, {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1623,
                            columnNumber: 23
                          }, void 0)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1617,
                        columnNumber: 21
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1615,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("label", { className: "admin-checkbox-row", children: [
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        type: "checkbox",
                        checked: form.featured,
                        onChange: (e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1628,
                        columnNumber: 21
                      },
                      void 0
                    ),
                    /* @__PURE__ */ jsxDEV("span", { children: "Feature this article at the top of the Blog Hub" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1633,
                      columnNumber: 21
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1627,
                    columnNumber: 19
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1614,
                  columnNumber: 17
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1526,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "2. Cover Image (768×512 WebP Studio) & Card Excerpt" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1640,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-preset-grid", role: "group", "aria-label": "Built-in clinical cover presets", children: COVER_PRESET_OPTIONS.map((opt) => {
                  const selected = form.coverPreset === opt.id && !optimizedCover;
                  return /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: `admin-preset-tile ${selected ? "selected" : ""}`,
                      onClick: () => {
                        setOptimizedCover(null);
                        setForm((prev) => ({ ...prev, coverPreset: opt.id, coverUrl: "" }));
                      },
                      children: [
                        /* @__PURE__ */ jsxDEV(
                          "img",
                          {
                            src: BLOG_COVER_MAP[opt.id],
                            alt: opt.label,
                            width: 768,
                            height: 512
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1655,
                            columnNumber: 25
                          },
                          void 0
                        ),
                        /* @__PURE__ */ jsxDEV("span", { children: opt.label }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1661,
                          columnNumber: 25
                        }, void 0)
                      ]
                    },
                    opt.id,
                    true,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1646,
                      columnNumber: 23
                    },
                    void 0
                  );
                }) }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1642,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-cover-row", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-cover-controls", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-upload-box", children: [
                      /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-cover-upload", className: "admin-upload-label", children: [
                        /* @__PURE__ */ jsxDEV(ImagePlus, { size: 17, "aria-hidden": "true" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1671,
                          columnNumber: 25
                        }, void 0),
                        /* @__PURE__ */ jsxDEV("span", { children: coverBusy ? "Optimizing to 768×512 WebP…" : "Upload Your Own Photo (Auto-Resized to 768×512 WebP)" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1672,
                          columnNumber: 25
                        }, void 0)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1670,
                        columnNumber: 23
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(
                        "input",
                        {
                          id: "blog-cover-upload",
                          type: "file",
                          accept: "image/*",
                          onChange: handleCustomImageSelect,
                          disabled: coverBusy,
                          className: "admin-file-input"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1678,
                          columnNumber: 23
                        },
                        void 0
                      ),
                      optimizedCover && /* @__PURE__ */ jsxDEV("div", { className: "admin-upload-actions", children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "admin-upload-meta", children: [
                          "Ready: ",
                          optimizedCover.width,
                          "×",
                          optimizedCover.height,
                          " px ·",
                          " ",
                          optimizedCover.sizeKB,
                          " KB WebP"
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1689,
                          columnNumber: 27
                        }, void 0),
                        /* @__PURE__ */ jsxDEV("div", { className: "admin-upload-btn-row", children: [
                          /* @__PURE__ */ jsxDEV(
                            "button",
                            {
                              type: "button",
                              className: "admin-mini-btn primary",
                              onClick: handleUploadOptimizedCover,
                              disabled: coverBusy,
                              children: [
                                /* @__PURE__ */ jsxDEV(CloudUpload, { size: 13, "aria-hidden": "true" }, void 0, false, {
                                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                                  lineNumber: 1700,
                                  columnNumber: 31
                                }, void 0),
                                /* @__PURE__ */ jsxDEV("span", { children: coverBusy ? "Uploading…" : "Upload Cover to Cloud" }, void 0, false, {
                                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                                  lineNumber: 1701,
                                  columnNumber: 31
                                }, void 0)
                              ]
                            },
                            void 0,
                            true,
                            {
                              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                              lineNumber: 1694,
                              columnNumber: 29
                            },
                            void 0
                          ),
                          /* @__PURE__ */ jsxDEV(
                            "button",
                            {
                              type: "button",
                              className: "admin-mini-btn",
                              onClick: handleDownloadOptimizedCover,
                              children: [
                                /* @__PURE__ */ jsxDEV(Download, { size: 13, "aria-hidden": "true" }, void 0, false, {
                                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                                  lineNumber: 1708,
                                  columnNumber: 31
                                }, void 0),
                                /* @__PURE__ */ jsxDEV("span", { children: "Download 768×512 WebP" }, void 0, false, {
                                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                                  lineNumber: 1709,
                                  columnNumber: 31
                                }, void 0)
                              ]
                            },
                            void 0,
                            true,
                            {
                              fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                              lineNumber: 1703,
                              columnNumber: 29
                            },
                            void 0
                          )
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1693,
                          columnNumber: 27
                        }, void 0)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1688,
                        columnNumber: 25
                      }, void 0)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1669,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                      /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-cover-url", children: [
                        "Or Paste Custom Image URL (",
                        /* @__PURE__ */ jsxDEV("code", { children: "https://..." }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1718,
                          columnNumber: 52
                        }, void 0),
                        " or ",
                        /* @__PURE__ */ jsxDEV("code", { children: "/assets/..." }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1718,
                          columnNumber: 80
                        }, void 0),
                        ")"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1717,
                        columnNumber: 23
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(
                        "input",
                        {
                          id: "blog-cover-url",
                          type: "text",
                          value: form.coverUrl,
                          onChange: (e) => {
                            const val = e.target.value;
                            setOptimizedCover(null);
                            setForm((prev) => ({
                              ...prev,
                              coverPreset: val.trim() ? "custom" : prev.coverPreset,
                              coverUrl: val
                            }));
                          },
                          placeholder: "https://hti.com.pk/assets/blog/your-image.webp"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1720,
                          columnNumber: 23
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1716,
                      columnNumber: 21
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                      /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-cover-alt", children: "Image Alt Text (SEO & Accessibility) *" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1738,
                        columnNumber: 23
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(
                        "input",
                        {
                          id: "blog-cover-alt",
                          type: "text",
                          required: true,
                          value: form.coverAlt,
                          onChange: (e) => setForm((prev) => ({ ...prev, coverAlt: e.target.value })),
                          placeholder: "Surgeon planning a natural FUE hairline at HTI Islamabad"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1739,
                          columnNumber: 23
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1737,
                      columnNumber: 21
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1668,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-cover-preview", children: /* @__PURE__ */ jsxDEV(
                    "img",
                    {
                      src: previewImageSrc,
                      alt: form.coverAlt || "Selected blog cover preview",
                      width: 768,
                      height: 512
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1751,
                      columnNumber: 21
                    },
                    void 0
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1750,
                    columnNumber: 19
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1667,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                  /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-excerpt", children: "Article Excerpt Summary *" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1761,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(
                    "textarea",
                    {
                      id: "blog-excerpt",
                      rows: 2,
                      required: true,
                      value: form.excerpt,
                      onChange: (e) => setForm((prev) => ({ ...prev, excerpt: e.target.value })),
                      placeholder: "2-line summary describing what patients will learn in this article..."
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1762,
                      columnNumber: 19
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1760,
                  columnNumber: 17
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1639,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "3. Google SEO Title & Meta Description" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1775,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                  /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-seotitle", children: [
                    "SEO Title (",
                    form.seoTitle.length,
                    "/62 recommended chars) *"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1778,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      id: "blog-seotitle",
                      type: "text",
                      required: true,
                      value: form.seoTitle,
                      onChange: (e) => setForm((prev) => ({ ...prev, seoTitle: e.target.value })),
                      placeholder: "FUE Graft Planning in Islamabad | HTI"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1781,
                      columnNumber: 19
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1777,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                  /* @__PURE__ */ jsxDEV("label", { htmlFor: "blog-metadesc", children: [
                    "Meta Description (",
                    form.metaDescription.length,
                    "/158 recommended chars) *"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1792,
                    columnNumber: 19
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(
                    "textarea",
                    {
                      id: "blog-metadesc",
                      rows: 2,
                      required: true,
                      value: form.metaDescription,
                      onChange: (e) => setForm((prev) => ({ ...prev, metaDescription: e.target.value })),
                      placeholder: "Clear summary shown on Google search results..."
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1795,
                      columnNumber: 19
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1791,
                  columnNumber: 17
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1774,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "4. Key Clinical Takeaways" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1810,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-repeat-list", children: form.keyTakeaways.map((item, idx) => /* @__PURE__ */ jsxDEV("div", { className: "admin-inline-row", children: [
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      type: "text",
                      value: item,
                      onChange: (e) => {
                        const next = [...form.keyTakeaways];
                        next[idx] = e.target.value;
                        setForm((prev) => ({ ...prev, keyTakeaways: next }));
                      },
                      placeholder: `Key takeaway #${idx + 1}`
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1814,
                      columnNumber: 23
                    },
                    void 0
                  ),
                  form.keyTakeaways.length > 1 && /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-mini-btn danger",
                      onClick: () => setForm((prev) => ({
                        ...prev,
                        keyTakeaways: prev.keyTakeaways.filter((_, i) => i !== idx)
                      })),
                      "aria-label": "Remove takeaway",
                      children: /* @__PURE__ */ jsxDEV(Trash2, { size: 14, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1836,
                        columnNumber: 27
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1825,
                      columnNumber: 25
                    },
                    void 0
                  )
                ] }, idx, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1813,
                  columnNumber: 21
                }, void 0)) }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1811,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    className: "admin-mini-btn",
                    onClick: () => setForm((prev) => ({
                      ...prev,
                      keyTakeaways: [...prev.keyTakeaways, ""]
                    })),
                    children: [
                      /* @__PURE__ */ jsxDEV(Plus, { size: 14, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1852,
                        columnNumber: 19
                      }, void 0),
                      /* @__PURE__ */ jsxDEV("span", { children: "Add Takeaway" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1853,
                        columnNumber: 19
                      }, void 0)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1842,
                    columnNumber: 17
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1809,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "5. Article Content Sections (H2, Paragraphs, Bullets, H3)" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1859,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("p", { className: "admin-help-note", children: "Leave a blank line between paragraphs. Put one item per line for bullets or numbered steps." }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1860,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-sections-stack", children: form.sections.map((sec, idx) => /* @__PURE__ */ jsxDEV("div", { className: "admin-section-box", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-section-box-head", children: [
                    /* @__PURE__ */ jsxDEV("strong", { children: [
                      "Section ",
                      idx + 1
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1868,
                      columnNumber: 25
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-section-controls", children: [
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          type: "button",
                          className: "admin-mini-btn",
                          onClick: () => moveSection(idx, -1),
                          disabled: idx === 0,
                          "aria-label": "Move section up",
                          children: /* @__PURE__ */ jsxDEV(ArrowUp, { size: 13, "aria-hidden": "true" }, void 0, false, {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1877,
                            columnNumber: 29
                          }, void 0)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1870,
                          columnNumber: 27
                        },
                        void 0
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          type: "button",
                          className: "admin-mini-btn",
                          onClick: () => moveSection(idx, 1),
                          disabled: idx === form.sections.length - 1,
                          "aria-label": "Move section down",
                          children: /* @__PURE__ */ jsxDEV(ArrowDown, { size: 13, "aria-hidden": "true" }, void 0, false, {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1886,
                            columnNumber: 29
                          }, void 0)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1879,
                          columnNumber: 27
                        },
                        void 0
                      ),
                      form.sections.length > 1 && /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          type: "button",
                          className: "admin-mini-btn danger",
                          onClick: () => removeSection(idx),
                          "aria-label": "Delete section",
                          children: /* @__PURE__ */ jsxDEV(Trash2, { size: 13, "aria-hidden": "true" }, void 0, false, {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1895,
                            columnNumber: 31
                          }, void 0)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1889,
                          columnNumber: 29
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1869,
                      columnNumber: 25
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1867,
                    columnNumber: 23
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { children: "Section Heading (H2) *" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1902,
                      columnNumber: 25
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        type: "text",
                        required: true,
                        value: sec.heading,
                        onChange: (e) => updateSection(idx, { heading: e.target.value }),
                        placeholder: "e.g., How Surgeons Assess Safe Donor Reserve"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1903,
                        columnNumber: 25
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1901,
                    columnNumber: 23
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                    /* @__PURE__ */ jsxDEV("label", { children: "Paragraphs (Blank line = new paragraph) *" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1913,
                      columnNumber: 25
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "textarea",
                      {
                        rows: 4,
                        value: sec.paragraphsText,
                        onChange: (e) => updateSection(idx, { paragraphsText: e.target.value }),
                        placeholder: "Write clear patient-friendly explanation here..."
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1914,
                        columnNumber: 25
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1912,
                    columnNumber: 23
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-grid-2", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                      /* @__PURE__ */ jsxDEV("label", { children: "Bullet Points (Optional — one per line)" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1924,
                        columnNumber: 27
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(
                        "textarea",
                        {
                          rows: 3,
                          value: sec.bulletsText,
                          onChange: (e) => updateSection(idx, { bulletsText: e.target.value }),
                          placeholder: "Optional bullet point 1\nOptional bullet point 2"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1925,
                          columnNumber: 27
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1923,
                      columnNumber: 25
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-field", children: [
                      /* @__PURE__ */ jsxDEV("label", { children: "Numbered Steps (Optional — one per line)" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1934,
                        columnNumber: 27
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(
                        "textarea",
                        {
                          rows: 3,
                          value: sec.numberedText,
                          onChange: (e) => updateSection(idx, { numberedText: e.target.value }),
                          placeholder: "Step 1: ...\nStep 2: ..."
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1935,
                          columnNumber: 27
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1933,
                      columnNumber: 25
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1922,
                    columnNumber: 23
                  }, void 0),
                  (sec.subsections || []).length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "admin-sub-stack", children: sec.subsections.map((sub, subIdx) => /* @__PURE__ */ jsxDEV("div", { className: "admin-sub-box", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "admin-inline-row", children: [
                      /* @__PURE__ */ jsxDEV(
                        "input",
                        {
                          type: "text",
                          value: sub.heading,
                          onChange: (e) => updateSubsection(idx, subIdx, { heading: e.target.value }),
                          placeholder: "Subheading (H3)"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1949,
                          columnNumber: 33
                        },
                        void 0
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          type: "button",
                          className: "admin-mini-btn danger",
                          onClick: () => removeSubsection(idx, subIdx),
                          "aria-label": "Remove subheading",
                          children: /* @__PURE__ */ jsxDEV(Trash2, { size: 13, "aria-hidden": "true" }, void 0, false, {
                            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                            lineNumber: 1963,
                            columnNumber: 35
                          }, void 0)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1957,
                          columnNumber: 33
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1948,
                      columnNumber: 31
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(
                      "textarea",
                      {
                        rows: 2,
                        value: sub.paragraphsText,
                        onChange: (e) => updateSubsection(idx, subIdx, { paragraphsText: e.target.value }),
                        placeholder: "Subheading details..."
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 1966,
                        columnNumber: 31
                      },
                      void 0
                    )
                  ] }, subIdx, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1947,
                    columnNumber: 29
                  }, void 0)) }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1945,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-mini-btn",
                      onClick: () => addSubsection(idx),
                      children: [
                        /* @__PURE__ */ jsxDEV(Plus, { size: 13, "aria-hidden": "true" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1984,
                          columnNumber: 25
                        }, void 0),
                        /* @__PURE__ */ jsxDEV("span", { children: "Add Subheading (H3)" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 1985,
                          columnNumber: 25
                        }, void 0)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 1979,
                      columnNumber: 23
                    },
                    void 0
                  )
                ] }, idx, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1866,
                  columnNumber: 21
                }, void 0)) }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 1864,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    className: "admin-btn secondary",
                    onClick: () => setForm((prev) => ({
                      ...prev,
                      sections: [...prev.sections, createEmptySection(prev.sections.length + 1)]
                    })),
                    children: [
                      /* @__PURE__ */ jsxDEV(Plus, { size: 15, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2001,
                        columnNumber: 19
                      }, void 0),
                      /* @__PURE__ */ jsxDEV("span", { children: "Add New Section" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2002,
                        columnNumber: 19
                      }, void 0)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 1991,
                    columnNumber: 17
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 1858,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "6. Internal Clinic Links (SEO Sidebar)" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2008,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-inline-row", children: [
                  /* @__PURE__ */ jsxDEV(
                    "select",
                    {
                      "aria-label": "Choose a clinic page to link",
                      value: selectedPresetLink,
                      onChange: (e) => setSelectedPresetLink(e.target.value),
                      children: INTERNAL_LINK_PRESETS.map((p) => /* @__PURE__ */ jsxDEV("option", { value: p.to, children: [
                        p.label,
                        " (",
                        p.to,
                        ")"
                      ] }, p.to, true, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2016,
                        columnNumber: 23
                      }, void 0))
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 2010,
                      columnNumber: 19
                    },
                    void 0
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-btn secondary",
                      onClick: addPresetInternalLink,
                      children: [
                        /* @__PURE__ */ jsxDEV(Plus, { size: 14, "aria-hidden": "true" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 2026,
                          columnNumber: 21
                        }, void 0),
                        /* @__PURE__ */ jsxDEV("span", { children: "Add Link" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 2027,
                          columnNumber: 21
                        }, void 0)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 2021,
                      columnNumber: 19
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2009,
                  columnNumber: 17
                }, void 0),
                form.internalLinks.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "admin-repeat-list", children: form.internalLinks.map((lnk, idx) => /* @__PURE__ */ jsxDEV("div", { className: "admin-inline-row", children: [
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      type: "text",
                      value: lnk.label,
                      onChange: (e) => {
                        const next = [...form.internalLinks];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setForm((prev) => ({ ...prev, internalLinks: next }));
                      },
                      placeholder: "Link Title"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 2035,
                      columnNumber: 25
                    },
                    void 0
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "input",
                    {
                      type: "text",
                      value: lnk.to,
                      onChange: (e) => {
                        const next = [...form.internalLinks];
                        next[idx] = { ...next[idx], to: e.target.value };
                        setForm((prev) => ({ ...prev, internalLinks: next }));
                      },
                      placeholder: "/service/..."
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 2045,
                      columnNumber: 25
                    },
                    void 0
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "admin-mini-btn danger",
                      onClick: () => setForm((prev) => ({
                        ...prev,
                        internalLinks: prev.internalLinks.filter((_, i) => i !== idx)
                      })),
                      "aria-label": "Remove internal link",
                      children: /* @__PURE__ */ jsxDEV(Trash2, { size: 14, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2066,
                        columnNumber: 27
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 2055,
                      columnNumber: 25
                    },
                    void 0
                  )
                ] }, idx, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2034,
                  columnNumber: 23
                }, void 0)) }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2032,
                  columnNumber: 19
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 2007,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("fieldset", { className: "admin-fieldset", children: [
                /* @__PURE__ */ jsxDEV("legend", { children: "7. Common Patient Questions (FAQ)" }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2076,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "admin-repeat-list", children: form.faq.map((f, idx) => /* @__PURE__ */ jsxDEV("div", { className: "admin-sub-box", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "admin-inline-row", children: [
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        type: "text",
                        value: f.q,
                        onChange: (e) => {
                          const next = [...form.faq];
                          next[idx] = { ...next[idx], q: e.target.value };
                          setForm((prev) => ({ ...prev, faq: next }));
                        },
                        placeholder: `Patient Question #${idx + 1}`
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2081,
                        columnNumber: 25
                      },
                      void 0
                    ),
                    form.faq.length > 1 && /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        type: "button",
                        className: "admin-mini-btn danger",
                        onClick: () => setForm((prev) => ({
                          ...prev,
                          faq: prev.faq.filter((_, i) => i !== idx)
                        })),
                        "aria-label": "Remove FAQ item",
                        children: /* @__PURE__ */ jsxDEV(Trash2, { size: 14, "aria-hidden": "true" }, void 0, false, {
                          fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                          lineNumber: 2103,
                          columnNumber: 29
                        }, void 0)
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2092,
                        columnNumber: 27
                      },
                      void 0
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 2080,
                    columnNumber: 23
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(
                    "textarea",
                    {
                      rows: 2,
                      value: f.a,
                      onChange: (e) => {
                        const next = [...form.faq];
                        next[idx] = { ...next[idx], a: e.target.value };
                        setForm((prev) => ({ ...prev, faq: next }));
                      },
                      placeholder: "Clear clinical answer..."
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                      lineNumber: 2107,
                      columnNumber: 23
                    },
                    void 0
                  )
                ] }, idx, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2079,
                  columnNumber: 21
                }, void 0)) }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2077,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    className: "admin-mini-btn",
                    onClick: () => setForm((prev) => ({ ...prev, faq: [...prev.faq, { q: "", a: "" }] })),
                    children: [
                      /* @__PURE__ */ jsxDEV(Plus, { size: 14, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2128,
                        columnNumber: 19
                      }, void 0),
                      /* @__PURE__ */ jsxDEV("span", { children: "Add FAQ Question" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2129,
                        columnNumber: 19
                      }, void 0)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 2121,
                    columnNumber: 17
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 2075,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "admin-form-footer", children: [
                form.slug && existingCloudSlugs.has(form.slug) && /* @__PURE__ */ jsxDEV(Link, { to: `/blog/${form.slug}`, className: "admin-btn secondary", children: [
                  /* @__PURE__ */ jsxDEV(ExternalLink, { size: 15, "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 2137,
                    columnNumber: 21
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: "Open Article" }, void 0, false, {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 2138,
                    columnNumber: 21
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                  lineNumber: 2136,
                  columnNumber: 19
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "button",
                    className: "admin-btn secondary",
                    onClick: () => handleSave("draft"),
                    disabled: saving,
                    children: [
                      /* @__PURE__ */ jsxDEV(Save, { size: 15, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2148,
                        columnNumber: 19
                      }, void 0),
                      /* @__PURE__ */ jsxDEV("span", { children: saving ? "Saving…" : "Save as Draft" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2149,
                        columnNumber: 19
                      }, void 0)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 2142,
                    columnNumber: 17
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    type: "submit",
                    className: "admin-btn primary large",
                    onClick: () => handleSave("published"),
                    disabled: saving,
                    children: [
                      /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 16, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2158,
                        columnNumber: 19
                      }, void 0),
                      /* @__PURE__ */ jsxDEV("span", { children: saving ? "Publishing…" : editingSource === "cloud" ? "Update & Publish Live" : "Publish Blog Live" }, void 0, false, {
                        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                        lineNumber: 2159,
                        columnNumber: 19
                      }, void 0)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                    lineNumber: 2152,
                    columnNumber: 17
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogAdminPage.jsx",
                lineNumber: 2134,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogAdminPage.jsx",
            lineNumber: 1518,
            columnNumber: 13
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogAdminPage.jsx",
        lineNumber: 1483,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogAdminPage.jsx",
      lineNumber: 1372,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
    lineNumber: 1114,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/BlogAdminPage.jsx",
    lineNumber: 1113,
    columnNumber: 5
  }, void 0);
};
const BlogAdminPage = () => /* @__PURE__ */ jsxDEV(FirebaseErrorBoundary, { children: /* @__PURE__ */ jsxDEV(BlogStudioWorkspace, {}, void 0, false, {
  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
  lineNumber: 2178,
  columnNumber: 5
}, void 0) }, void 0, false, {
  fileName: "/app/applet/src/components/BlogAdminPage.jsx",
  lineNumber: 2177,
  columnNumber: 3
}, void 0);
export {
  BlogAdminPage as default
};
