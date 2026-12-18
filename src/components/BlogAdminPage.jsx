import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  CloudUpload,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  MailCheck,
  Plus,
  RefreshCw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_COVER_MAP,
  blogPosts as builtInPosts,
  resolveBlogCoverImage,
} from '../blogData';
import {
  AUTHOR_OPTIONS,
  COVER_PRESET_OPTIONS,
  INTERNAL_LINK_PRESETS,
  deleteBlogPost,
  fetchAllAdminBlogPosts,
  importBuiltInArticlesToCloud,
  mergeBuiltInAndCloudPosts,
  optimizeCoverImageToWebP,
  saveBlogPost,
  slugifyTitle,
  uploadBlogCoverToStorage,
} from '../blogService';
import { FIREBASE_PROJECT_ID } from '../firebaseClient';
import { SAMPLE_ARTICLE_DATA, downloadSampleWordTemplate } from '../sampleBlogTemplate';
import { FirebaseErrorBoundary, useAuth } from './AuthContext';
import './BlogAdminPage.css';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function createEmptySection(index = 1) {
  return {
    id: `section-${index}`,
    heading: '',
    paragraphsText: '',
    bulletsText: '',
    numberedText: '',
    subsections: [],
  };
}

function createEmptyForm() {
  return {
    slug: '',
    status: 'published',
    h1: '',
    seoTitle: '',
    metaDescription: '',
    categoryId: 'methods',
    publishedAt: todayIso(),
    readTime: '5 min read',
    authorId: AUTHOR_OPTIONS[0].id,
    reviewedBy: 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
    coverPreset: 'fue',
    coverUrl: '',
    coverAlt: '',
    excerpt: '',
    featured: false,
    keyTakeaways: [''],
    sections: [createEmptySection(1)],
    internalLinks: [
      { label: 'Explore Follicular Unit Extraction (FUE)', to: '/service/follicular-unit-extraction' },
      { label: 'Book Islamabad Consultation', to: '/contact' },
    ],
    faq: [{ q: '', a: '' }],
  };
}

function postToForm(post) {
  return {
    slug: post.slug || '',
    status: post.status === 'draft' ? 'draft' : 'published',
    h1: post.h1 || '',
    seoTitle: post.seoTitle || '',
    metaDescription: post.metaDescription || '',
    categoryId: post.categoryId || 'methods',
    publishedAt: post.publishedAt || todayIso(),
    readTime: post.readTime || '5 min read',
    authorId: post.authorId || AUTHOR_OPTIONS[0].id,
    reviewedBy: post.reviewedBy || 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
    coverPreset: post.coverPreset || 'fue',
    coverUrl: post.coverUrl || '',
    coverAlt: post.coverAlt || '',
    excerpt: post.excerpt || '',
    featured: Boolean(post.featured),
    keyTakeaways:
      Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0
        ? [...post.keyTakeaways]
        : [''],
    sections:
      Array.isArray(post.sections) && post.sections.length > 0
        ? post.sections.map((sec, idx) => ({
            id: sec.id || `section-${idx + 1}`,
            heading: sec.heading || '',
            paragraphsText: Array.isArray(sec.paragraphs) ? sec.paragraphs.join('\n\n') : '',
            bulletsText: Array.isArray(sec.bullets) ? sec.bullets.join('\n') : '',
            numberedText: Array.isArray(sec.numbered) ? sec.numbered.join('\n') : '',
            subsections: Array.isArray(sec.subsections)
              ? sec.subsections.map((sub) => ({
                  heading: sub.heading || '',
                  paragraphsText: Array.isArray(sub.paragraphs) ? sub.paragraphs.join('\n\n') : '',
                }))
              : [],
          }))
        : [createEmptySection(1)],
    internalLinks:
      Array.isArray(post.internalLinks) && post.internalLinks.length > 0
        ? post.internalLinks.map((l) => ({ label: l.label || '', to: l.to || '' }))
        : [],
    faq:
      Array.isArray(post.faq) && post.faq.length > 0
        ? post.faq.map((f) => ({ q: f.q || '', a: f.a || '' }))
        : [{ q: '', a: '' }],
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
      paragraphs: sec.paragraphsText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      bullets: sec.bulletsText
        .split('\n')
        .map((b) => b.trim())
        .filter(Boolean),
      numbered: sec.numberedText
        .split('\n')
        .map((n) => n.trim())
        .filter(Boolean),
      subsections: (sec.subsections || [])
        .map((sub) => ({
          heading: sub.heading.trim(),
          paragraphs: sub.paragraphsText
            .split(/\n\s*\n/)
            .map((sp) => sp.trim())
            .filter(Boolean),
        }))
        .filter((sub) => sub.heading && sub.paragraphs.length > 0),
    })),
    internalLinks: form.internalLinks
      .map((l) => ({ label: l.label.trim(), to: l.to.trim() }))
      .filter((l) => l.label && l.to),
    faq: form.faq
      .map((f) => ({ q: f.q.trim(), a: f.a.trim() }))
      .filter((f) => f.q && f.a),
  };
}

function formatReadableError(err) {
  const raw = err?.message || String(err || 'Action failed.');
  if (raw.startsWith('{')) {
    try {
      const parsed = JSON.parse(raw);
      return parsed.error || 'Permission or validation error while saving.';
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
    clearAuthMessages,
  } = useAuth();

  // Two-step Auth UI state
  const [gateInput, setGateInput] = useState('');
  const [showGateInput, setShowGateInput] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'setup' | 'reset'
  const [identifierInput, setIdentifierInput] = useState('');
  const [setupEmailInput, setSetupEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  // Security & Password Settings Drawer inside Studio
  const [securityPanelOpen, setSecurityPanelOpen] = useState(false);
  const [newGatePasscode, setNewGatePasscode] = useState('');
  const [confirmGatePasscode, setConfirmGatePasscode] = useState('');
  const [previousGateInput, setPreviousGateInput] = useState('');
  const [newUsernameInput, setNewUsernameInput] = useState('');
  const [showGateSetupPasscode, setShowGateSetupPasscode] = useState(false);
  const [currentPwdInput, setCurrentPwdInput] = useState('');
  const [newPwdInput, setNewPwdInput] = useState('');
  const [confirmNewPwdInput, setConfirmNewPwdInput] = useState('');
  const [securityBusy, setSecurityBusy] = useState(false);

  // Studio state
  const [cloudPosts, setCloudPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [form, setForm] = useState(() => createEmptyForm());
  const [slugLocked, setSlugLocked] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [editingSource, setEditingSource] = useState('new');
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState(null);
  const [selectedPresetLink, setSelectedPresetLink] = useState(INTERNAL_LINK_PRESETS[0].to);
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Custom Cover Image state (768x512 WebP resizer + upload)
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
    () => (isAdmin ? cloudPosts : []),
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
    () => builtInPosts.filter((p) => !existingCloudSlugs.has(p.slug)).length,
    [existingCloudSlugs]
  );

  const loadPosts = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingPosts(true);
    try {
      const posts = await fetchAllAdminBlogPosts();
      setCloudPosts(posts);
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
    } finally {
      setLoadingPosts(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!isAdmin) return undefined;
    let active = true;
    fetchAllAdminBlogPosts()
      .then((posts) => {
        if (active && Array.isArray(posts)) setCloudPosts(posts);
      })
      .catch((err) => {
        if (active) setNotice({ type: 'error', text: formatReadableError(err) });
      });
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const switchAuthMode = (nextMode) => {
    setAuthMode(nextMode);
    setPasswordInput('');
    setConfirmPasswordInput('');
    setNotice({ type: '', text: '' });
    clearAuthMessages();
  };

  const handleGateSubmit = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      const ok = await verifyGatePasscode(gateInput);
      if (ok) {
        setGateInput('');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setNotice({ type: '', text: '' });
    setAuthBusy(true);
    try {
      const ok = await loginWithCredentials(identifierInput, passwordInput);
      if (ok) {
        setPasswordInput('');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSetupPasswordSubmit = async (e) => {
    e.preventDefault();
    clearAuthMessages();
    if (passwordInput !== confirmPasswordInput) {
      setNotice({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    setNotice({ type: '', text: '' });
    setAuthBusy(true);
    try {
      const ok = await setupInitialPassword(setupEmailInput, passwordInput);
      if (ok) {
        setPasswordInput('');
        setConfirmPasswordInput('');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleQuietResetSubmit = async (e) => {
    e.preventDefault();
    setNotice({ type: '', text: '' });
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
    setNotice({ type: '', text: '' });
    if (newGatePasscode !== confirmGatePasscode) {
      setNotice({ type: 'error', text: 'Passcodes do not match.' });
      return;
    }
    setSecurityBusy(true);
    try {
      const ok = await saveSecurityGateConfig({
        newPasscode: newGatePasscode,
        newUsername: newUsernameInput,
        previousPasscode: previousGateInput,
      });
      if (ok) {
        setNewGatePasscode('');
        setConfirmGatePasscode('');
        setPreviousGateInput('');
        setNewUsernameInput('');
      }
    } finally {
      setSecurityBusy(false);
    }
  };

  const handleDirectPasswordChange = async (e) => {
    e.preventDefault();
    clearAuthMessages();
    setNotice({ type: '', text: '' });
    if (newPwdInput !== confirmNewPwdInput) {
      setNotice({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    setSecurityBusy(true);
    try {
      const ok = await changeAdminPasswordDirect(currentPwdInput, newPwdInput);
      if (ok) {
        setCurrentPwdInput('');
        setNewPwdInput('');
        setConfirmNewPwdInput('');
      }
    } finally {
      setSecurityBusy(false);
    }
  };

  const handleSendStudioResetToGmail = async () => {
    setNotice({ type: '', text: '' });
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
    setEditingSource('new');
    setConfirmDeleteSlug(null);
    setOptimizedCover(null);
    setNotice({ type: '', text: '' });
  };

  const handleLoadSampleTemplate = () => {
    setForm(postToForm(SAMPLE_ARTICLE_DATA));
    setSlugLocked(existingCloudSlugs.has(SAMPLE_ARTICLE_DATA.slug));
    setSlugTouched(true);
    setEditingSource('new');
    setOptimizedCover(null);
    setNotice({
      type: 'success',
      text: 'Sample article template loaded! Review each field (H1, URL Slug, H2/H3 Sections, FAQ), edit your topic, and click Publish or Save as Draft.',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadWordSample = () => {
    downloadSampleWordTemplate();
    setNotice({
      type: 'success',
      text: 'Downloaded HTI-Blog-Article-Sample-Template.doc (MS Word sample article & SEO checklist).',
    });
  };

  const handleLoadPost = (post) => {
    setForm(postToForm(post));
    const isCloud = existingCloudSlugs.has(post.slug);
    setSlugLocked(isCloud);
    setSlugTouched(true);
    setEditingSource(isCloud ? 'cloud' : 'built-in');
    setConfirmDeleteSlug(null);
    setOptimizedCover(null);
    setNotice({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeadlineChange = (val) => {
    setForm((prev) => ({
      ...prev,
      h1: val,
      slug: !slugLocked && !slugTouched ? slugifyTitle(val) : prev.slug,
      seoTitle:
        prev.seoTitle === '' || prev.seoTitle === `${prev.h1.slice(0, 52)} | HTI`
          ? val
            ? `${val.slice(0, 52)} | HTI`
            : ''
          : prev.seoTitle,
    }));
  };

  const handleCustomImageSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverBusy(true);
    setNotice({ type: '', text: '' });
    try {
      const result = await optimizeCoverImageToWebP(file);
      setOptimizedCover(result);
      setNotice({
        type: 'success',
        text: `Image auto-cropped & compressed to ${result.width}×${result.height} WebP (${result.sizeKB} KB). Click "Upload Cover to Cloud" or "Download WebP".`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
    } finally {
      setCoverBusy(false);
    }
  };

  const handleUploadOptimizedCover = async () => {
    if (!optimizedCover?.blob) return;
    setCoverBusy(true);
    setNotice({ type: '', text: '' });
    try {
      const url = await uploadBlogCoverToStorage(
        optimizedCover.blob,
        form.slug || form.h1 || 'hti-blog'
      );
      setForm((prev) => ({ ...prev, coverPreset: 'custom', coverUrl: url }));
      setNotice({
        type: 'success',
        text: 'Custom 768×512 WebP cover uploaded to Cloud Storage and linked to this article!',
      });
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
    } finally {
      setCoverBusy(false);
    }
  };

  const handleDownloadOptimizedCover = () => {
    if (!optimizedCover?.blob) return;
    const fileSlug = slugifyTitle(form.slug || form.h1) || 'hti-blog-cover';
    const url = URL.createObjectURL(optimizedCover.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileSlug}-768x512.webp`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleSave = async (overrideStatus) => {
    setSaving(true);
    setNotice({ type: '', text: '' });
    try {
      const targetStatus = overrideStatus || form.status;
      const payload = formToPayload(form, targetStatus);
      const savedSlug = await saveBlogPost(payload, existingCloudSlugs);
      await loadPosts();
      setForm((prev) => ({ ...prev, slug: savedSlug, status: targetStatus }));
      setSlugLocked(true);
      setSlugTouched(true);
      setEditingSource('cloud');
      setNotice({
        type: 'success',
        text:
          targetStatus === 'published'
            ? `Published! Your article is now live at /blog/${savedSlug}`
            : `Draft saved securely at /blog/${savedSlug} (hidden from public visitors).`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleStatus = async (post) => {
    setSaving(true);
    setNotice({ type: '', text: '' });
    try {
      const nextStatus = post.status === 'draft' ? 'published' : 'draft';
      await saveBlogPost({ ...post, status: nextStatus }, existingCloudSlugs);
      await loadPosts();
      if (form.slug === post.slug) {
        setForm((prev) => ({ ...prev, status: nextStatus }));
      }
      setNotice({
        type: 'success',
        text:
          nextStatus === 'published'
            ? `"${post.h1}" is now Published live.`
            : `"${post.h1}" moved to Draft.`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCloudPost = async (slug) => {
    setSaving(true);
    setNotice({ type: '', text: '' });
    try {
      await deleteBlogPost(slug);
      setConfirmDeleteSlug(null);
      await loadPosts();
      if (form.slug === slug) {
        handleStartNew();
      }
      setNotice({
        type: 'success',
        text: `Deleted cloud article "/blog/${slug}".`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
    } finally {
      setSaving(false);
    }
  };

  const handleImportBuiltIn = async () => {
    setImporting(true);
    setNotice({ type: '', text: '' });
    try {
      const count = await importBuiltInArticlesToCloud(existingCloudSlugs);
      await loadPosts();
      setNotice({
        type: 'success',
        text:
          count > 0
            ? `Imported ${count} starter articles to Cloud Studio. You can now edit or unpublish them anytime.`
            : 'All starter articles are already synced in Cloud Studio.',
      });
    } catch (err) {
      setNotice({ type: 'error', text: formatReadableError(err) });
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
        subsections: [...subs, { heading: '', paragraphsText: '' }],
      };
      return { ...prev, sections: next };
    });
  };

  const updateSubsection = (secIdx, subIdx, patch) => {
    setForm((prev) => {
      const next = [...prev.sections];
      const subs = [...(next[secIdx].subsections || [])];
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
        subsections: (next[secIdx].subsections || []).filter((_, i) => i !== subIdx),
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
        internalLinks: [...prev.internalLinks, { label: preset.label, to: preset.to }],
      };
    });
  };

  const previewImageSrc =
    optimizedCover?.previewUrl || resolveBlogCoverImage(form.coverPreset, form.coverUrl);
  const consoleAuthUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/providers`;

  if (!authReady) {
    return (
      <div className="admin-page">
        <div className="admin-shell">
          <div className="admin-auth-card compact">
            <RefreshCw size={22} className="admin-spin" aria-hidden="true" />
            <h1>Loading…</h1>
          </div>
        </div>
      </div>
    );
  }

  // LAYER 1 LOCK: ENTER PIN / PASSWORD ONLY (ZERO CLUTTER, ZERO EMAIL REVEALED)
  if (!user && !gateUnlocked) {
    return (
      <div className="admin-page">
        <div className="admin-shell">
          <div className="admin-auth-card compact">
            <div className="admin-lock-badge" aria-hidden="true">
              <Lock size={21} />
            </div>
            <h1>Enter Password</h1>

            {authNotice && (
              <div className="admin-alert success left" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{authNotice}</span>
              </div>
            )}

            {authError && (
              <div className="admin-alert error left" role="alert">
                <ShieldAlert size={17} aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form className="admin-auth-form" onSubmit={handleGateSubmit}>
              <div className="admin-field">
                <label htmlFor="admin-gate-passcode">PIN / Password</label>
                <div className="admin-pwd-wrap">
                  <input
                    id="admin-gate-passcode"
                    type={showGateInput ? 'text' : 'password'}
                    required
                    autoFocus
                    value={gateInput}
                    onChange={(e) => setGateInput(e.target.value)}
                    placeholder="Enter PIN or password"
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    className="admin-pwd-eye"
                    onClick={() => setShowGateInput((v) => !v)}
                    aria-label={showGateInput ? 'Hide password' : 'Show password'}
                  >
                    {showGateInput ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="admin-btn primary large full"
                disabled={authBusy}
              >
                <KeyRound size={16} aria-hidden="true" />
                <span>{authBusy ? 'Checking…' : 'Continue'}</span>
              </button>
            </form>

            <div className="admin-auth-footer">
              <Link to="/blog" className="admin-text-link">
                Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LAYER 2 LOCK: CLEAN MINIMAL LOGIN (USERNAME/EMAIL + PASSWORD + QUIET RESET)
  if (!user) {
    return (
      <div className="admin-page">
        <div className="admin-shell">
          <div className="admin-auth-card compact">
            <div className="admin-lock-badge" aria-hidden="true">
              <Lock size={21} />
            </div>
            <h1>
              {authMode === 'setup'
                ? 'First-Time Setup'
                : authMode === 'reset'
                  ? 'Password Recovery'
                  : 'Admin Sign In'}
            </h1>

            {authNotice && (
              <div className="admin-alert success left" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{authNotice}</span>
              </div>
            )}

            {(authError || notice.text) && (
              <div className="admin-alert error left" role="alert">
                <ShieldAlert size={17} aria-hidden="true" />
                <span>{authError || notice.text}</span>
              </div>
            )}

            {needsConsoleSetup && (
              <div className="admin-console-guide">
                <strong>One-time Firebase Console step:</strong>
                <ol>
                  <li>
                    Open{' '}
                    <a href={consoleAuthUrl} target="_blank" rel="noopener noreferrer">
                      Firebase Authentication → Sign-in method
                    </a>
                    .
                  </li>
                  <li>
                    Click <strong>Email/Password</strong>, turn ON <strong>Enable</strong>, and click <strong>Save</strong>.
                  </li>
                  <li>
                    Return here and click <strong>First-time setup</strong> (or <strong>Sign In</strong> if already created).
                  </li>
                </ol>
              </div>
            )}

            {authMode === 'signin' && (
              <form className="admin-auth-form" onSubmit={handleSignInSubmit}>
                <div className="admin-field">
                  <label htmlFor="admin-login-id">Username or Email</label>
                  <input
                    id="admin-login-id"
                    type="text"
                    required
                    value={identifierInput}
                    onChange={(e) => setIdentifierInput(e.target.value)}
                    placeholder="Username or email"
                    autoComplete="username"
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="admin-login-password">Password</label>
                  <div className="admin-pwd-wrap">
                    <input
                      id="admin-login-password"
                      type={showAuthPassword ? 'text' : 'password'}
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter password"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="admin-pwd-eye"
                      onClick={() => setShowAuthPassword((v) => !v)}
                      aria-label={showAuthPassword ? 'Hide password' : 'Show password'}
                    >
                      {showAuthPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  className="admin-btn primary large full"
                  disabled={authBusy}
                >
                  <KeyRound size={16} aria-hidden="true" />
                  <span>{authBusy ? 'Signing In…' : 'Sign In'}</span>
                </button>
              </form>
            )}

            {authMode === 'setup' && (
              <form className="admin-auth-form" onSubmit={handleSetupPasswordSubmit}>
                <div className="admin-field">
                  <label htmlFor="admin-setup-email">Admin Email</label>
                  <input
                    id="admin-setup-email"
                    type="email"
                    required
                    value={setupEmailInput}
                    onChange={(e) => setSetupEmailInput(e.target.value)}
                    placeholder="Enter admin email"
                    autoComplete="email"
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="admin-setup-pwd">New Password (min 8 chars)</label>
                  <input
                    id="admin-setup-pwd"
                    type="password"
                    required
                    minLength={8}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Create password"
                    autoComplete="new-password"
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="admin-setup-confirm">Confirm Password</label>
                  <input
                    id="admin-setup-confirm"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                  />
                </div>
                <button
                  type="submit"
                  className="admin-btn primary large full"
                  disabled={authBusy}
                >
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>{authBusy ? 'Creating…' : 'Set Password'}</span>
                </button>
              </form>
            )}

            {authMode === 'reset' && (
              <form className="admin-auth-form" onSubmit={handleQuietResetSubmit}>
                <div className="admin-field">
                  <label htmlFor="admin-reset-id">
                    {gateRequired && gateUnlocked ? 'Username or Email (Optional)' : 'Admin Email'}
                  </label>
                  <input
                    id="admin-reset-id"
                    type="text"
                    required={!(gateRequired && gateUnlocked)}
                    value={identifierInput}
                    onChange={(e) => setIdentifierInput(e.target.value)}
                    placeholder={
                      gateRequired && gateUnlocked
                        ? 'Enter username or leave blank'
                        : 'Enter admin email'
                    }
                    autoComplete="username"
                  />
                </div>
                <button
                  type="submit"
                  className="admin-btn primary large full"
                  disabled={authBusy}
                >
                  <MailCheck size={16} aria-hidden="true" />
                  <span>{authBusy ? 'Sending…' : 'Send Verification to Gmail'}</span>
                </button>
              </form>
            )}

            <div className="admin-auth-links-row">
              {authMode !== 'signin' ? (
                <button
                  type="button"
                  className="admin-link-btn"
                  onClick={() => switchAuthMode('signin')}
                >
                  Back to Sign In
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="admin-link-btn"
                    onClick={() => switchAuthMode('reset')}
                  >
                    Forgot password?
                  </button>
                  <span className="admin-link-sep" aria-hidden="true">·</span>
                  <button
                    type="button"
                    className="admin-link-btn"
                    onClick={() => switchAuthMode('setup')}
                  >
                    First-time setup
                  </button>
                </>
              )}
            </div>

            <div className="admin-auth-footer">
              <Link to="/blog" className="admin-text-link">
                Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // FIRST-TIME GMAIL ADDRESS VERIFICATION (ZERO EMAIL SHOWN ON SCREEN)
  if (!user.emailVerified) {
    return (
      <div className="admin-page">
        <div className="admin-shell">
          <div className="admin-auth-card compact">
            <div className="admin-lock-badge" aria-hidden="true">
              <MailCheck size={21} />
            </div>
            <h1>Verify Email</h1>
            <p className="admin-auth-sub">
              Open your registered Gmail inbox, click the verification link, and then press Continue.
            </p>

            {authNotice && (
              <div className="admin-alert success left" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{authNotice}</span>
              </div>
            )}
            {authError && (
              <div className="admin-alert error left" role="alert">
                <ShieldAlert size={17} aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <div className="admin-auth-actions">
              <button
                type="button"
                className="admin-btn primary large full"
                onClick={refreshEmailVerifiedStatus}
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Continue</span>
              </button>
              <button type="button" className="admin-btn secondary" onClick={resendVerificationEmail}>
                Resend
              </button>
              <button type="button" className="admin-btn ghost" onClick={logout}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // UNAUTHORIZED ACCOUNT CHECK (SERVER-VERIFIED)
  if (!isAdmin) {
    return (
      <div className="admin-page">
        <div className="admin-shell">
          <div className="admin-auth-card compact">
            <div className="admin-lock-badge warn" aria-hidden="true">
              <ShieldAlert size={21} />
            </div>
            <h1>Access Denied</h1>
            <div className="admin-auth-actions">
              <button type="button" className="admin-btn primary" onClick={logout}>
                <LogOut size={16} aria-hidden="true" />
                <span>Sign Out</span>
              </button>
              <Link to="/blog" className="admin-btn secondary">
                Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const showSecurityDrawer = securityPanelOpen;

  // AUTHENTICATED ADMIN BLOG STUDIO
  return (
    <div className="admin-page">
      <div className="admin-shell">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">HTI No-Code Blog Studio</p>
            <h1>Manage &amp; Publish Clinical Articles</h1>
            <p className="admin-session-line">
              Verified Admin Session · Auto-locks after 2m inactivity · {visibleCloudPosts.length} Cloud Articles
            </p>
          </div>

          <div className="admin-topbar-actions">
            <button type="button" className="admin-btn secondary" onClick={handleStartNew}>
              <Plus size={16} aria-hidden="true" />
              <span>New Article</span>
            </button>

            <button
              type="button"
              className="admin-btn secondary"
              onClick={handleLoadSampleTemplate}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>Load Sample Article</span>
            </button>

            <button
              type="button"
              className="admin-btn secondary"
              onClick={handleDownloadWordSample}
            >
              <FileSpreadsheet size={16} aria-hidden="true" />
              <span>Download Word Sample (.doc)</span>
            </button>

            {unimportedCount > 0 && (
              <button
                type="button"
                className="admin-btn secondary"
                onClick={handleImportBuiltIn}
                disabled={importing}
              >
                <CloudUpload size={16} aria-hidden="true" />
                <span>
                  {importing
                    ? 'Syncing…'
                    : `Sync ${unimportedCount} Starter Articles`}
                </span>
              </button>
            )}

            <button
              type="button"
              className={`admin-btn ${securityPanelOpen ? 'primary' : 'secondary'}`}
              onClick={() => {
                setSecurityPanelOpen((v) => !v);
                clearAuthMessages();
              }}
            >
              <KeyRound size={16} aria-hidden="true" />
              <span>Security &amp; Password</span>
            </button>

            <Link to="/blog" className="admin-btn secondary">
              <ExternalLink size={16} aria-hidden="true" />
              <span>View Live Blog</span>
            </Link>

            <button type="button" className="admin-btn ghost" onClick={logout}>
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {(notice.text || authNotice || authError) && (
          <div
            className={`admin-alert ${notice.type === 'error' || authError ? 'error' : 'success'}`}
            role="status"
          >
            {notice.type === 'error' || authError ? (
              <ShieldAlert size={18} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={18} aria-hidden="true" />
            )}
            <span>{authError || notice.text || authNotice}</span>
          </div>
        )}

        {showSecurityDrawer && (
          <section className="admin-security-panel" aria-label="Security Gate and Password Settings">
            <div className="admin-security-head">
              <div>
                <span className="admin-editor-mode">Private Account Protection</span>
                <h2>Security Gate, Username &amp; Password Settings</h2>
              </div>
              <button
                type="button"
                className="admin-mini-btn"
                onClick={() => setSecurityPanelOpen(false)}
              >
                Close Panel
              </button>
            </div>

            <div className="admin-security-grid">
              {/* PANEL A: SET/UPDATE STEP 1 GATE PASSCODE + ENCRYPTED USERNAME */}
              <form className="admin-security-card" onSubmit={handleSaveSecurityGate}>
                <h3>1. Step-1 Access Passcode &amp; Login Username</h3>
                <p className="admin-help-note">
                  Update the Step 1 Access Passcode or set an optional Username so your Gmail never needs to be typed or shown.
                </p>

                {gateCustomConfigured && !hasActiveGatePasscode && (
                  <div className="admin-field">
                    <label htmlFor="sec-prev-gate">Previous Access Passcode (if replacing old one)</label>
                    <input
                      id="sec-prev-gate"
                      type="password"
                      value={previousGateInput}
                      onChange={(e) => setPreviousGateInput(e.target.value)}
                      placeholder="Current passcode"
                      autoComplete="off"
                    />
                  </div>
                )}

                <div className="admin-field">
                  <label htmlFor="sec-new-gate">Access Passcode (min 6 chars) *</label>
                  <div className="admin-pwd-wrap">
                    <input
                      id="sec-new-gate"
                      type={showGateSetupPasscode ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={newGatePasscode}
                      onChange={(e) => setNewGatePasscode(e.target.value)}
                      placeholder="Enter Step 1 passcode"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="admin-pwd-eye"
                      onClick={() => setShowGateSetupPasscode((v) => !v)}
                      aria-label={showGateSetupPasscode ? 'Hide passcode' : 'Show passcode'}
                    >
                      {showGateSetupPasscode ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="admin-field">
                  <label htmlFor="sec-confirm-gate">Confirm Access Passcode *</label>
                  <input
                    id="sec-confirm-gate"
                    type={showGateSetupPasscode ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={confirmGatePasscode}
                    onChange={(e) => setConfirmGatePasscode(e.target.value)}
                    placeholder="Re-enter Step 1 passcode"
                    autoComplete="new-password"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="sec-username">Login Username (Optional Alias)</label>
                  <input
                    id="sec-username"
                    type="text"
                    value={newUsernameInput}
                    onChange={(e) => setNewUsernameInput(e.target.value)}
                    placeholder="e.g., htiadmin"
                    autoComplete="off"
                  />
                </div>

                <button
                  type="submit"
                  className="admin-btn primary"
                  disabled={securityBusy}
                >
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>{securityBusy ? 'Saving…' : 'Save Access Passcode & Username'}</span>
                </button>
              </form>

              {/* PANEL B: PASSWORD CHANGE + GMAIL VERIFICATION */}
              <div className="admin-security-card">
                <h3>2. Change Password (Gmail Verification)</h3>
                <p className="admin-help-note">
                  Send a verified password-change link directly to your Gmail inbox, or update your password immediately using your current password.
                </p>

                <button
                  type="button"
                  className="admin-btn secondary full"
                  onClick={handleSendStudioResetToGmail}
                  disabled={securityBusy}
                >
                  <MailCheck size={16} aria-hidden="true" />
                  <span>Send Password Verification Link to Gmail</span>
                </button>

                <form className="admin-security-subform" onSubmit={handleDirectPasswordChange}>
                  <div className="admin-field">
                    <label htmlFor="sec-curr-pwd">Current Password</label>
                    <input
                      id="sec-curr-pwd"
                      type="password"
                      required
                      value={currentPwdInput}
                      onChange={(e) => setCurrentPwdInput(e.target.value)}
                      placeholder="Current password"
                      autoComplete="current-password"
                    />
                  </div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label htmlFor="sec-new-pwd">New Password</label>
                      <input
                        id="sec-new-pwd"
                        type="password"
                        required
                        minLength={8}
                        value={newPwdInput}
                        onChange={(e) => setNewPwdInput(e.target.value)}
                        placeholder="Min 8 chars"
                        autoComplete="new-password"
                      />
                    </div>
                    <div className="admin-field">
                      <label htmlFor="sec-confirm-new-pwd">Confirm New</label>
                      <input
                        id="sec-confirm-new-pwd"
                        type="password"
                        required
                        minLength={8}
                        value={confirmNewPwdInput}
                        onChange={(e) => setConfirmNewPwdInput(e.target.value)}
                        placeholder="Re-enter"
                        autoComplete="new-password"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="admin-btn primary"
                    disabled={securityBusy}
                  >
                    <KeyRound size={15} aria-hidden="true" />
                    <span>{securityBusy ? 'Updating…' : 'Update Password'}</span>
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

        <div className="admin-workspace">
          {/* LEFT: ARTICLE LIST */}
          <aside className="admin-sidebar" aria-label="Blog articles list">
            <div className="admin-panel-head">
              <h2>All Articles ({allMergedPosts.length})</h2>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={loadPosts}
                aria-label="Refresh cloud articles"
                title="Refresh cloud articles"
              >
                <RefreshCw size={15} className={loadingPosts ? 'admin-spin' : ''} aria-hidden="true" />
              </button>
            </div>

            <div className="admin-post-list">
              {allMergedPosts.map((post) => {
                const isCloud = existingCloudSlugs.has(post.slug);
                const isSelected = form.slug === post.slug;
                const isDraft = post.status === 'draft';

                return (
                  <div
                    key={post.slug}
                    className={`admin-post-item ${isSelected ? 'selected' : ''}`}
                  >
                    <div className="admin-post-item-meta">
                      <span className={`admin-status-text ${isDraft ? 'draft' : 'live'}`}>
                        {isCloud ? (isDraft ? 'Draft (Cloud)' : 'Published (Cloud)') : 'Starter Template'}
                      </span>
                      <span>{post.categoryLabel}</span>
                    </div>

                    <h3>{post.h1}</h3>
                    <p className="admin-post-slug">/blog/{post.slug}</p>

                    <div className="admin-post-actions">
                      <button
                        type="button"
                        className="admin-mini-btn primary"
                        onClick={() => handleLoadPost(post)}
                      >
                        <FileText size={13} aria-hidden="true" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        className="admin-mini-btn"
                        onClick={() => handleQuickToggleStatus(post)}
                        disabled={saving}
                      >
                        <span>
                          {!isCloud
                            ? 'Save to Cloud'
                            : isDraft
                              ? 'Publish'
                              : 'Set Draft'}
                        </span>
                      </button>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="admin-mini-btn"
                        aria-label={`Open ${post.h1}`}
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                      </Link>

                      {isCloud && confirmDeleteSlug !== post.slug && (
                        <button
                          type="button"
                          className="admin-mini-btn danger"
                          onClick={() => setConfirmDeleteSlug(post.slug)}
                          aria-label={`Delete ${post.h1}`}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    {isCloud && confirmDeleteSlug === post.slug && (
                      <div className="admin-delete-confirm">
                        <span>Delete from cloud?</span>
                        <div>
                          <button
                            type="button"
                            className="admin-mini-btn danger solid"
                            onClick={() => handleDeleteCloudPost(post.slug)}
                            disabled={saving}
                          >
                            Yes, Delete
                          </button>
                          <button
                            type="button"
                            className="admin-mini-btn"
                            onClick={() => setConfirmDeleteSlug(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          {/* RIGHT: VISUAL NO-CODE EDITOR */}
          <section className="admin-editor-panel" aria-label="No-code blog editor">
            <div className="admin-editor-header">
              <div>
                <span className="admin-editor-mode">
                  {editingSource === 'cloud'
                    ? 'Editing Live Cloud Article'
                    : editingSource === 'built-in'
                      ? 'Editing Starter Template (Saves to Cloud)'
                      : 'Create New Blog Article'}
                </span>
                <h2>{form.h1 || 'Untitled Clinical Article'}</h2>
              </div>

              <div className="admin-editor-top-btns">
                <button
                  type="button"
                  className="admin-btn secondary"
                  onClick={() => handleSave('draft')}
                  disabled={saving}
                >
                  <Save size={15} aria-hidden="true" />
                  <span>{saving ? 'Saving…' : 'Save Draft'}</span>
                </button>
                <button
                  type="button"
                  className="admin-btn primary"
                  onClick={() => handleSave('published')}
                  disabled={saving}
                >
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{saving ? 'Publishing…' : 'Publish Live'}</span>
                </button>
              </div>
            </div>

            <form
              className="admin-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSave(form.status);
              }}
            >
              {/* BLOCK 1: HEADLINE & URL */}
              <fieldset className="admin-fieldset">
                <legend>1. Headline, URL &amp; Surgeon Byline</legend>

                <div className="admin-field">
                  <label htmlFor="blog-h1">Article Headline (H1) *</label>
                  <input
                    id="blog-h1"
                    type="text"
                    required
                    value={form.h1}
                    onChange={(e) => handleHeadlineChange(e.target.value)}
                    placeholder="e.g., How Many Grafts Do You Need for a Natural Hairline?"
                  />
                </div>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label htmlFor="blog-slug">
                      URL Slug * {slugLocked ? '(Locked for existing SEO URL)' : '(Auto-generated)'}
                    </label>
                    <input
                      id="blog-slug"
                      type="text"
                      required
                      readOnly={slugLocked}
                      value={form.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setForm((prev) => ({ ...prev, slug: slugifyTitle(e.target.value) }));
                      }}
                      placeholder="how-many-grafts-natural-hairline"
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="blog-category">Category *</label>
                    <select
                      id="blog-category"
                      value={form.categoryId}
                      onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
                    >
                      {BLOG_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="admin-grid-3">
                  <div className="admin-field">
                    <label htmlFor="blog-author">Author *</label>
                    <select
                      id="blog-author"
                      value={form.authorId}
                      onChange={(e) => setForm((prev) => ({ ...prev, authorId: e.target.value }))}
                    >
                      {AUTHOR_OPTIONS.map((authOpt) => (
                        <option key={authOpt.id} value={authOpt.id}>
                          {authOpt.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-field">
                    <label htmlFor="blog-date">Publish Date</label>
                    <input
                      id="blog-date"
                      type="date"
                      value={form.publishedAt}
                      onChange={(e) => setForm((prev) => ({ ...prev, publishedAt: e.target.value }))}
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="blog-readtime">Read Time</label>
                    <input
                      id="blog-readtime"
                      type="text"
                      value={form.readTime}
                      onChange={(e) => setForm((prev) => ({ ...prev, readTime: e.target.value }))}
                      placeholder="5 min read"
                    />
                  </div>
                </div>

                <div className="admin-grid-2 admin-align-center">
                  <div className="admin-field">
                    <label htmlFor="blog-status">Visibility Status</label>
                    <select
                      id="blog-status"
                      value={form.status}
                      onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                    >
                      <option value="published">Published (Visible on /blog)</option>
                      <option value="draft">Draft (Admin Preview Only)</option>
                    </select>
                  </div>

                  <label className="admin-checkbox-row">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                    />
                    <span>Feature this article at the top of the Blog Hub</span>
                  </label>
                </div>
              </fieldset>

              {/* BLOCK 2: COVER IMAGE STUDIO (PRESETS + 768x512 CUSTOM UPLOAD) */}
              <fieldset className="admin-fieldset">
                <legend>2. Cover Image (768×512 WebP Studio) &amp; Card Excerpt</legend>

                <div className="admin-preset-grid" role="group" aria-label="Built-in clinical cover presets">
                  {COVER_PRESET_OPTIONS.map((opt) => {
                    const selected = form.coverPreset === opt.id && !optimizedCover;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`admin-preset-tile ${selected ? 'selected' : ''}`}
                        onClick={() => {
                          setOptimizedCover(null);
                          setForm((prev) => ({ ...prev, coverPreset: opt.id, coverUrl: '' }));
                        }}
                      >
                        <img
                          src={BLOG_COVER_MAP[opt.id]}
                          alt={opt.label}
                          width={768}
                          height={512}
                        />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="admin-cover-row">
                  <div className="admin-cover-controls">
                    <div className="admin-upload-box">
                      <label htmlFor="blog-cover-upload" className="admin-upload-label">
                        <ImagePlus size={17} aria-hidden="true" />
                        <span>
                          {coverBusy
                            ? 'Optimizing to 768×512 WebP…'
                            : 'Upload Your Own Photo (Auto-Resized to 768×512 WebP)'}
                        </span>
                      </label>
                      <input
                        id="blog-cover-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleCustomImageSelect}
                        disabled={coverBusy}
                        className="admin-file-input"
                      />

                      {optimizedCover && (
                        <div className="admin-upload-actions">
                          <span className="admin-upload-meta">
                            Ready: {optimizedCover.width}×{optimizedCover.height} px ·{' '}
                            {optimizedCover.sizeKB} KB WebP
                          </span>
                          <div className="admin-upload-btn-row">
                            <button
                              type="button"
                              className="admin-mini-btn primary"
                              onClick={handleUploadOptimizedCover}
                              disabled={coverBusy}
                            >
                              <CloudUpload size={13} aria-hidden="true" />
                              <span>{coverBusy ? 'Uploading…' : 'Upload Cover to Cloud'}</span>
                            </button>
                            <button
                              type="button"
                              className="admin-mini-btn"
                              onClick={handleDownloadOptimizedCover}
                            >
                              <Download size={13} aria-hidden="true" />
                              <span>Download 768×512 WebP</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="admin-field">
                      <label htmlFor="blog-cover-url">
                        Or Paste Custom Image URL (<code>https://...</code> or <code>/assets/...</code>)
                      </label>
                      <input
                        id="blog-cover-url"
                        type="text"
                        value={form.coverUrl}
                        onChange={(e) => {
                          const val = e.target.value;
                          setOptimizedCover(null);
                          setForm((prev) => ({
                            ...prev,
                            coverPreset: val.trim() ? 'custom' : prev.coverPreset,
                            coverUrl: val,
                          }));
                        }}
                        placeholder="https://hti.com.pk/assets/blog/your-image.webp"
                      />
                    </div>

                    <div className="admin-field">
                      <label htmlFor="blog-cover-alt">Image Alt Text (SEO &amp; Accessibility) *</label>
                      <input
                        id="blog-cover-alt"
                        type="text"
                        required
                        value={form.coverAlt}
                        onChange={(e) => setForm((prev) => ({ ...prev, coverAlt: e.target.value }))}
                        placeholder="Surgeon planning a natural FUE hairline at HTI Islamabad"
                      />
                    </div>
                  </div>

                  <div className="admin-cover-preview">
                    <img
                      src={previewImageSrc}
                      alt={form.coverAlt || 'Selected blog cover preview'}
                      width={768}
                      height={512}
                    />
                  </div>
                </div>

                <div className="admin-field">
                  <label htmlFor="blog-excerpt">Article Excerpt Summary *</label>
                  <textarea
                    id="blog-excerpt"
                    rows={2}
                    required
                    value={form.excerpt}
                    onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="2-line summary describing what patients will learn in this article..."
                  />
                </div>
              </fieldset>

              {/* BLOCK 3: SEO META */}
              <fieldset className="admin-fieldset">
                <legend>3. Google SEO Title &amp; Meta Description</legend>

                <div className="admin-field">
                  <label htmlFor="blog-seotitle">
                    SEO Title ({form.seoTitle.length}/62 recommended chars) *
                  </label>
                  <input
                    id="blog-seotitle"
                    type="text"
                    required
                    value={form.seoTitle}
                    onChange={(e) => setForm((prev) => ({ ...prev, seoTitle: e.target.value }))}
                    placeholder="FUE Graft Planning in Islamabad | HTI"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="blog-metadesc">
                    Meta Description ({form.metaDescription.length}/158 recommended chars) *
                  </label>
                  <textarea
                    id="blog-metadesc"
                    rows={2}
                    required
                    value={form.metaDescription}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, metaDescription: e.target.value }))
                    }
                    placeholder="Clear summary shown on Google search results..."
                  />
                </div>
              </fieldset>

              {/* BLOCK 4: KEY TAKEAWAYS */}
              <fieldset className="admin-fieldset">
                <legend>4. Key Clinical Takeaways</legend>
                <div className="admin-repeat-list">
                  {form.keyTakeaways.map((item, idx) => (
                    <div key={idx} className="admin-inline-row">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const next = [...form.keyTakeaways];
                          next[idx] = e.target.value;
                          setForm((prev) => ({ ...prev, keyTakeaways: next }));
                        }}
                        placeholder={`Key takeaway #${idx + 1}`}
                      />
                      {form.keyTakeaways.length > 1 && (
                        <button
                          type="button"
                          className="admin-mini-btn danger"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              keyTakeaways: prev.keyTakeaways.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Remove takeaway"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  className="admin-mini-btn"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      keyTakeaways: [...prev.keyTakeaways, ''],
                    }))
                  }
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>Add Takeaway</span>
                </button>
              </fieldset>

              {/* BLOCK 5: SECTIONS BUILDER */}
              <fieldset className="admin-fieldset">
                <legend>5. Article Content Sections (H2, Paragraphs, Bullets, H3)</legend>
                <p className="admin-help-note">
                  Leave a blank line between paragraphs. Put one item per line for bullets or numbered steps.
                </p>

                <div className="admin-sections-stack">
                  {form.sections.map((sec, idx) => (
                    <div key={idx} className="admin-section-box">
                      <div className="admin-section-box-head">
                        <strong>Section {idx + 1}</strong>
                        <div className="admin-section-controls">
                          <button
                            type="button"
                            className="admin-mini-btn"
                            onClick={() => moveSection(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Move section up"
                          >
                            <ArrowUp size={13} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="admin-mini-btn"
                            onClick={() => moveSection(idx, 1)}
                            disabled={idx === form.sections.length - 1}
                            aria-label="Move section down"
                          >
                            <ArrowDown size={13} aria-hidden="true" />
                          </button>
                          {form.sections.length > 1 && (
                            <button
                              type="button"
                              className="admin-mini-btn danger"
                              onClick={() => removeSection(idx)}
                              aria-label="Delete section"
                            >
                              <Trash2 size={13} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="admin-field">
                        <label>Section Heading (H2) *</label>
                        <input
                          type="text"
                          required
                          value={sec.heading}
                          onChange={(e) => updateSection(idx, { heading: e.target.value })}
                          placeholder="e.g., How Surgeons Assess Safe Donor Reserve"
                        />
                      </div>

                      <div className="admin-field">
                        <label>Paragraphs (Blank line = new paragraph) *</label>
                        <textarea
                          rows={4}
                          value={sec.paragraphsText}
                          onChange={(e) => updateSection(idx, { paragraphsText: e.target.value })}
                          placeholder="Write clear patient-friendly explanation here..."
                        />
                      </div>

                      <div className="admin-grid-2">
                        <div className="admin-field">
                          <label>Bullet Points (Optional — one per line)</label>
                          <textarea
                            rows={3}
                            value={sec.bulletsText}
                            onChange={(e) => updateSection(idx, { bulletsText: e.target.value })}
                            placeholder="Optional bullet point 1&#10;Optional bullet point 2"
                          />
                        </div>

                        <div className="admin-field">
                          <label>Numbered Steps (Optional — one per line)</label>
                          <textarea
                            rows={3}
                            value={sec.numberedText}
                            onChange={(e) => updateSection(idx, { numberedText: e.target.value })}
                            placeholder="Step 1: ...&#10;Step 2: ..."
                          />
                        </div>
                      </div>

                      {(sec.subsections || []).length > 0 && (
                        <div className="admin-sub-stack">
                          {sec.subsections.map((sub, subIdx) => (
                            <div key={subIdx} className="admin-sub-box">
                              <div className="admin-inline-row">
                                <input
                                  type="text"
                                  value={sub.heading}
                                  onChange={(e) =>
                                    updateSubsection(idx, subIdx, { heading: e.target.value })
                                  }
                                  placeholder="Subheading (H3)"
                                />
                                <button
                                  type="button"
                                  className="admin-mini-btn danger"
                                  onClick={() => removeSubsection(idx, subIdx)}
                                  aria-label="Remove subheading"
                                >
                                  <Trash2 size={13} aria-hidden="true" />
                                </button>
                              </div>
                              <textarea
                                rows={2}
                                value={sub.paragraphsText}
                                onChange={(e) =>
                                  updateSubsection(idx, subIdx, { paragraphsText: e.target.value })
                                }
                                placeholder="Subheading details..."
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        className="admin-mini-btn"
                        onClick={() => addSubsection(idx)}
                      >
                        <Plus size={13} aria-hidden="true" />
                        <span>Add Subheading (H3)</span>
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="admin-btn secondary"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      sections: [...prev.sections, createEmptySection(prev.sections.length + 1)],
                    }))
                  }
                >
                  <Plus size={15} aria-hidden="true" />
                  <span>Add New Section</span>
                </button>
              </fieldset>

              {/* BLOCK 6: INTERNAL LINKS */}
              <fieldset className="admin-fieldset">
                <legend>6. Internal Clinic Links (SEO Sidebar)</legend>
                <div className="admin-inline-row">
                  <select
                    aria-label="Choose a clinic page to link"
                    value={selectedPresetLink}
                    onChange={(e) => setSelectedPresetLink(e.target.value)}
                  >
                    {INTERNAL_LINK_PRESETS.map((p) => (
                      <option key={p.to} value={p.to}>
                        {p.label} ({p.to})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="admin-btn secondary"
                    onClick={addPresetInternalLink}
                  >
                    <Plus size={14} aria-hidden="true" />
                    <span>Add Link</span>
                  </button>
                </div>

                {form.internalLinks.length > 0 && (
                  <div className="admin-repeat-list">
                    {form.internalLinks.map((lnk, idx) => (
                      <div key={idx} className="admin-inline-row">
                        <input
                          type="text"
                          value={lnk.label}
                          onChange={(e) => {
                            const next = [...form.internalLinks];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setForm((prev) => ({ ...prev, internalLinks: next }));
                          }}
                          placeholder="Link Title"
                        />
                        <input
                          type="text"
                          value={lnk.to}
                          onChange={(e) => {
                            const next = [...form.internalLinks];
                            next[idx] = { ...next[idx], to: e.target.value };
                            setForm((prev) => ({ ...prev, internalLinks: next }));
                          }}
                          placeholder="/service/..."
                        />
                        <button
                          type="button"
                          className="admin-mini-btn danger"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              internalLinks: prev.internalLinks.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Remove internal link"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </fieldset>

              {/* BLOCK 7: FAQ */}
              <fieldset className="admin-fieldset">
                <legend>7. Common Patient Questions (FAQ)</legend>
                <div className="admin-repeat-list">
                  {form.faq.map((f, idx) => (
                    <div key={idx} className="admin-sub-box">
                      <div className="admin-inline-row">
                        <input
                          type="text"
                          value={f.q}
                          onChange={(e) => {
                            const next = [...form.faq];
                            next[idx] = { ...next[idx], q: e.target.value };
                            setForm((prev) => ({ ...prev, faq: next }));
                          }}
                          placeholder={`Patient Question #${idx + 1}`}
                        />
                        {form.faq.length > 1 && (
                          <button
                            type="button"
                            className="admin-mini-btn danger"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                faq: prev.faq.filter((_, i) => i !== idx),
                              }))
                            }
                            aria-label="Remove FAQ item"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={2}
                        value={f.a}
                        onChange={(e) => {
                          const next = [...form.faq];
                          next[idx] = { ...next[idx], a: e.target.value };
                          setForm((prev) => ({ ...prev, faq: next }));
                        }}
                        placeholder="Clear clinical answer..."
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="admin-mini-btn"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, faq: [...prev.faq, { q: '', a: '' }] }))
                  }
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>Add FAQ Question</span>
                </button>
              </fieldset>

              {/* SUBMIT FOOTER */}
              <div className="admin-form-footer">
                {form.slug && existingCloudSlugs.has(form.slug) && (
                  <Link to={`/blog/${form.slug}`} className="admin-btn secondary">
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Open Article</span>
                  </Link>
                )}

                <button
                  type="button"
                  className="admin-btn secondary"
                  onClick={() => handleSave('draft')}
                  disabled={saving}
                >
                  <Save size={15} aria-hidden="true" />
                  <span>{saving ? 'Saving…' : 'Save as Draft'}</span>
                </button>

                <button
                  type="submit"
                  className="admin-btn primary large"
                  onClick={() => handleSave('published')}
                  disabled={saving}
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>
                    {saving
                      ? 'Publishing…'
                      : editingSource === 'cloud'
                        ? 'Update & Publish Live'
                        : 'Publish Blog Live'}
                  </span>
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};

const BlogAdminPage = () => (
  <FirebaseErrorBoundary>
    <BlogStudioWorkspace />
  </FirebaseErrorBoundary>
);

export default BlogAdminPage;
