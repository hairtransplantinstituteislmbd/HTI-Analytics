// src/blogService.js
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BLOG_CATEGORIES,
  blogPosts as builtInPosts,
  resolveBlogCoverImage,
} from './blogData';
import { OperationType, app, auth, db, handleFirestoreError } from './firebaseClient';

export async function optimizeCoverImageToWebP(file) {
  if (!file || !file.type?.startsWith('image/')) {
    throw new Error('Please choose a valid JPG, PNG, or WebP image file.');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Please choose an image smaller than 15 MB.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const imageEl = new Image();
      imageEl.onload = () => resolve(imageEl);
      imageEl.onerror = () => reject(new Error('Could not read that image file.'));
      imageEl.src = objectUrl;
    });

    const targetW = 768;
    const targetH = 512;
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas image processing is unavailable in this browser.');

    const scale = Math.max(targetW / img.width, targetH / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const offsetX = (targetW - drawW) / 2;
    const offsetY = (targetH - drawH) / 2;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    const blob = await new Promise((resolve) => {
      canvas.toBlob(
        (b) => {
          if (b) return resolve(b);
          canvas.toBlob((jpgBlob) => resolve(jpgBlob), 'image/jpeg', 0.85);
        },
        'image/webp',
        0.84
      );
    });

    if (!blob) throw new Error('Failed to optimize image.');
    const previewUrl = URL.createObjectURL(blob);
    return {
      blob,
      previewUrl,
      width: targetW,
      height: targetH,
      sizeKB: Math.max(1, Math.round(blob.size / 1024)),
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadBlogCoverToStorage(blob, slugHint = 'blog-cover') {
  if (!blob) throw new Error('Select and optimize an image first.');
  const { getDownloadURL, getStorage, ref, uploadBytes } = await import('firebase/storage');
  const storage = getStorage(app);
  const safeSlug = slugifyTitle(slugHint) || 'blog-cover';
  const ext = blob.type === 'image/jpeg' ? 'jpg' : 'webp';
  const storageRef = ref(storage, `blog-covers/${safeSlug}-${Date.now()}.${ext}`);

  try {
    await uploadBytes(storageRef, blob, {
      contentType: blob.type || 'image/webp',
      cacheControl: 'public, max-age=31536000',
    });
    return await getDownloadURL(storageRef);
  } catch (err) {
    const code = err?.code || '';
    if (code === 'storage/unauthorized' || code === 'storage/unknown') {
      throw new Error(
        'Firebase Storage is not enabled or rules restrict uploads. You can either enable Firebase Storage in Console OR click "Download 768×512 WebP" below, upload it to cPanel /assets/, and paste the image URL.',
        { cause: err }
      );
    }
    throw new Error(err?.message || 'Could not upload cover image.', { cause: err });
  }
}

export const AUTHOR_OPTIONS = [
  {
    id: 'm-humayun-mohmand',
    name: 'Dr. Mohammad Humayun Mohmand',
    credentials: 'MBBS, FRCS (Ed), ABHRS, FISHRS',
  },
  {
    id: 'dr-shahrukh',
    name: 'Dr. Shahrukh Mohmand',
    credentials: 'MBBS, FCPS (Plastic Surgery), ISHRS',
  },
];

export const INTERNAL_LINK_PRESETS = [
  { label: 'Follicular Unit Extraction (FUE)', to: '/service/follicular-unit-extraction' },
  { label: 'Linear Strip Excision (FUT)', to: '/service/linear-strip-excision-fut' },
  { label: 'Hybrid / Combo (FUT + FUE)', to: '/service/hybrid-combo-fut-fue' },
  { label: 'PRP & PRF Supportive Therapy', to: '/service/prp-prf' },
  { label: 'Exosome Hair Therapy', to: '/service/exosomes' },
  { label: 'Regenera Activa', to: '/service/regenera-activa' },
  { label: 'Beard, Eyebrow & Moustache Transplants', to: '/service/eyebrow-beard-moustache-transplants' },
  { label: 'Corrective & Scar Repair Transplant', to: '/service/corrective-hair-transplant' },
  { label: 'Verified Before & After Gallery', to: '/gallery' },
  { label: 'Hair Transplant Cost in Pakistan', to: '/hair-transplant-cost-pakistan' },
  { label: 'Meet Our Surgeons', to: '/doctors' },
  { label: 'Book Islamabad Consultation', to: '/contact' },
];

export const COVER_PRESET_OPTIONS = [
  { id: 'fue', label: 'FUE Hair Restoration' },
  { id: 'recovery', label: 'Recovery & Linear Strip FUT' },
  { id: 'prp', label: 'PRP, PRF & Exosomes' },
  { id: 'facial', label: 'Facial, Beard & Eyebrow' },
];

export function slugifyTitle(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

function clampStr(val, max, fallback = '') {
  const s = String(val ?? fallback).trim();
  return s.slice(0, max);
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function normalizeCloudPost(raw) {
  const coverImage = resolveBlogCoverImage(raw.coverPreset, raw.coverUrl);
  return {
    ...raw,
    updatedAt: raw.updatedAtLabel || raw.publishedAt || todayIso(),
    coverImage,
    coverWidth: 768,
    coverHeight: 512,
    source: 'cloud',
  };
}

export function buildValidatedPayload(formInput, isUpdate = false) {
  const slug = slugifyTitle(formInput.slug || formInput.h1);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length < 3) {
    throw new Error('URL Slug must be at least 3 lowercase letters, numbers, or hyphens.');
  }

  const h1 = clampStr(formInput.h1, 180);
  if (h1.length < 5) {
    throw new Error('Article Headline (H1) must be at least 5 characters.');
  }

  const seoTitle = clampStr(formInput.seoTitle || `${h1.slice(0, 52)} | HTI`, 120);
  const excerpt = clampStr(formInput.excerpt, 420);
  if (excerpt.length < 10) {
    throw new Error('Excerpt summary must be at least 10 characters.');
  }

  const metaDescription = clampStr(formInput.metaDescription || excerpt, 260);
  if (metaDescription.length < 10) {
    throw new Error('Meta Description must be at least 10 characters.');
  }

  const category =
    BLOG_CATEGORIES.find((c) => c.id === formInput.categoryId && c.id !== 'all') ||
    BLOG_CATEGORIES[1];

  const author =
    AUTHOR_OPTIONS.find((a) => a.id === formInput.authorId) || AUTHOR_OPTIONS[0];

  const coverPreset = ['fue', 'recovery', 'prp', 'facial', 'custom'].includes(
    formInput.coverPreset
  )
    ? formInput.coverPreset
    : 'fue';

  const coverUrl =
    coverPreset === 'custom' ? clampStr(formInput.coverUrl, 500) : '';
  if (
    coverPreset === 'custom' &&
    (!coverUrl || !/^https?:\/\/|^\/assets\//i.test(coverUrl))
  ) {
    throw new Error('Custom cover URL must start with https:// or /assets/.');
  }

  const coverAlt = clampStr(formInput.coverAlt || h1, 220);
  if (coverAlt.length < 5) {
    throw new Error('Image Alt Text must be at least 5 characters.');
  }

  const cleanedTakeaways = (formInput.keyTakeaways || [])
    .map((t) => clampStr(t, 500))
    .filter(Boolean)
    .slice(0, 8);

  const cleanedSections = (formInput.sections || [])
    .map((sec, idx) => {
      const heading = clampStr(sec.heading, 160);
      const paragraphs = (sec.paragraphs || [])
        .map((p) => clampStr(p, 2500))
        .filter(Boolean)
        .slice(0, 12);
      const bullets = (sec.bullets || [])
        .map((b) => clampStr(b, 500))
        .filter(Boolean)
        .slice(0, 12);
      const numbered = (sec.numbered || [])
        .map((n) => clampStr(n, 500))
        .filter(Boolean)
        .slice(0, 12);
      const subsections = (sec.subsections || [])
        .map((sub) => ({
          heading: clampStr(sub.heading, 160),
          paragraphs: (sub.paragraphs || [])
            .map((sp) => clampStr(sp, 2000))
            .filter(Boolean)
            .slice(0, 6),
        }))
        .filter((sub) => sub.heading && sub.paragraphs.length > 0)
        .slice(0, 6);

      return {
        id: slugifyTitle(sec.id || heading) || `section-${idx + 1}`,
        heading,
        paragraphs,
        ...(bullets.length > 0 ? { bullets } : {}),
        ...(numbered.length > 0 ? { numbered } : {}),
        ...(subsections.length > 0 ? { subsections } : {}),
      };
    })
    .filter((sec) => sec.heading && (sec.paragraphs.length > 0 || sec.bullets?.length > 0 || sec.numbered?.length > 0))
    .slice(0, 15);

  if (cleanedSections.length === 0) {
    throw new Error('Add at least 1 article section with a heading and paragraph.');
  }

  const cleanedLinks = (formInput.internalLinks || [])
    .map((l) => ({
      label: clampStr(l.label, 120),
      to: clampStr(l.to, 200),
    }))
    .filter((l) => l.label && l.to.startsWith('/'))
    .slice(0, 8);

  const cleanedFaq = (formInput.faq || [])
    .map((f) => ({
      q: clampStr(f.q, 240),
      a: clampStr(f.a, 1200),
    }))
    .filter((f) => f.q && f.a)
    .slice(0, 10);

  const publishedAt = /^\d{4}-\d{2}-\d{2}$/.test(formInput.publishedAt || '')
    ? formInput.publishedAt
    : todayIso();

  const updatedAtLabel = todayIso();

  const payload = {
    slug,
    status: formInput.status === 'draft' ? 'draft' : 'published',
    h1,
    seoTitle,
    metaDescription,
    categoryId: category.id,
    categoryLabel: category.label,
    publishedAt,
    updatedAtLabel,
    readTime: clampStr(formInput.readTime || '5 min read', 30),
    authorId: author.id,
    authorName: author.name,
    authorCredentials: author.credentials,
    reviewedBy: clampStr(
      formInput.reviewedBy || 'Reviewed by HTI Surgical Board · Islamabad & Peshawar',
      140
    ),
    coverPreset,
    coverUrl,
    coverAlt,
    excerpt,
    featured: Boolean(formInput.featured),
    keyTakeaways: cleanedTakeaways,
    sections: cleanedSections,
    internalLinks: cleanedLinks,
    faq: cleanedFaq,
    updatedAt: serverTimestamp(),
  };

  if (!isUpdate) {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('You must be signed in as Admin.');
    payload.authorUid = uid;
    payload.createdAt = serverTimestamp();
  }

  return payload;
}

export async function fetchPublishedBlogPosts() {
  const path = 'blog_posts';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => normalizeCloudPost(d.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllAdminBlogPosts() {
  const path = 'blog_posts';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => normalizeCloudPost(d.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBlogPost(formInput, existingCloudSlugs = new Set()) {
  const targetSlug = slugifyTitle(formInput.slug || formInput.h1);
  const existsInCloud = existingCloudSlugs.has(targetSlug);
  const docPath = `blog_posts/${targetSlug}`;
  const payload = buildValidatedPayload({ ...formInput, slug: targetSlug }, existsInCloud);

  try {
    if (existsInCloud) {
      // Do not send immutable keys (`slug`, `authorUid`, `createdAt`) in updateDoc body
      const updatePayload = { ...payload };
      delete updatePayload.slug;
      await updateDoc(doc(db, 'blog_posts', targetSlug), updatePayload);
    } else {
      await setDoc(doc(db, 'blog_posts', targetSlug), payload);
    }
    return targetSlug;
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteBlogPost(slug) {
  const docPath = `blog_posts/${slug}`;
  try {
    await deleteDoc(doc(db, 'blog_posts', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function importBuiltInArticlesToCloud(existingCloudSlugs = new Set()) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('You must be signed in as Admin.');

  let imported = 0;
  for (const post of builtInPosts) {
    if (existingCloudSlugs.has(post.slug)) continue;
    const payload = buildValidatedPayload(
      {
        ...post,
        status: 'published',
        updatedAtLabel: post.updatedAt || post.publishedAt,
      },
      false
    );
    try {
      await setDoc(doc(db, 'blog_posts', post.slug), payload);
      imported += 1;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `blog_posts/${post.slug}`);
    }
  }
  return imported;
}

export function mergeBuiltInAndCloudPosts(cloudPosts = []) {
  const bySlug = new Map();
  builtInPosts.forEach((p) => bySlug.set(p.slug, { ...p, source: 'built-in' }));
  cloudPosts.forEach((cp) => bySlug.set(cp.slug, cp));
  return Array.from(bySlug.values()).sort((a, b) =>
    String(b.updatedAt || b.publishedAt).localeCompare(String(a.updatedAt || a.publishedAt))
  );
}
