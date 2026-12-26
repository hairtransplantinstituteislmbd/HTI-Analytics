import React, { useEffect, useState, useCallback, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, PlayCircle } from 'lucide-react';
import { PATIENT_FIVE_STAR_REVIEWS, GOOGLE_BUSINESS_URL } from '../reviewsData';
import './GoogleReviewsSlider.css';

function getInitials(name) {
  const parts = String(name || 'P')
    .replace(/^(Prof\.|Dr\.)\s*/gi, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function ReviewerAvatar({ name, photoUri }) {
  const [failedUrl, setFailedUrl] = useState('');
  const showImage = Boolean(photoUri) && failedUrl !== photoUri;

  return (
    <div className="gr-avatar-ring">
      <div className="gr-avatar-inner">
        {showImage ? (
          <img
            src={photoUri}
            alt={name}
            width={88}
            height={88}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailedUrl(photoUri)}
          />
        ) : (
          <span className="gr-avatar-initials" aria-hidden="true">
            {getInitials(name)}
          </span>
        )}
      </div>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg className="gr-google-icon" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.81-.07-1.6-.21-2.36H12v4.47h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.72z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29a7.21 7.21 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1c.94-2.84 3.59-4.95 6.71-4.95z"
      />
    </svg>
  );
}

const getServerReducedMotion = () => false;

function subscribeReducedMotion(onStoreChange) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener?.('change', onStoreChange);
  return () => mq.removeEventListener?.('change', onStoreChange);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const FIVE_STAR_REVIEWS = PATIENT_FIVE_STAR_REVIEWS.filter((r) => Number(r.rating) === 5);

const GoogleReviewsSlider = () => {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotion,
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = FIVE_STAR_REVIEWS.length;
  const safeIndex = activeIndex % total;
  const current = FIVE_STAR_REVIEWS[safeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || paused || prefersReducedMotion) return undefined;
    const timer = window.setInterval(goNext, 5500);
    return () => window.clearInterval(timer);
  }, [total, paused, prefersReducedMotion, goNext]);

  return (
    <section
      className="gr-section"
      aria-label="What Our Patients Say - 5-Star Reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Soft top ambient wave */}
      <svg
        className="gr-bg-wave gr-bg-wave-top"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,78 C240,18 460,130 760,64 C1040,4 1260,108 1440,48 L1440,0 L0,0 Z"
          className="gr-wave-sky"
        />
      </svg>

      {/* Layered bottom blue wave edge matching reference */}
      <svg
        className="gr-bg-wave gr-bg-wave-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,36 C280,102 580,12 920,68 C1170,106 1320,42 1440,22 L1440,120 L0,120 Z"
          className="gr-wave-mid"
        />
        <path
          d="M0,66 C320,120 690,46 1050,94 C1230,118 1350,80 1440,54 L1440,120 L0,120 Z"
          className="gr-wave-deep"
        />
      </svg>

      <div className="gr-inner">
        <div className="gr-heading-row">
          <GoogleMark />
          <h2 className="gr-heading">What Our Patients Say</h2>
          <span className="gr-stars" aria-label="5 out of 5 stars">
            ★★★★★
          </span>
        </div>

        <div className="gr-slider-shell">
          <button
            type="button"
            className="gr-nav-btn gr-nav-prev"
            onClick={goPrev}
            disabled={total <= 1}
            aria-label="Previous 5-star review"
          >
            <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>

          <article className="gr-capsule-card" key={current.id} aria-live="polite">
            <div className="gr-card-content">
              <ReviewerAvatar name={current.authorName} photoUri={current.photoUri} />

              <span className="gr-vertical-divider" aria-hidden="true" />

              <div className="gr-quote-block">
                <div className="gr-quote-line">
                  <span className="gr-quote-mark" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="gr-quote-text">
                    {current.isQuote ? `${current.text}”` : current.text}
                  </blockquote>
                </div>

                <div className="gr-meta-row">
                  <div className="gr-author-wrap">
                    <span className="gr-author-dash" aria-hidden="true">
                      —
                    </span>
                    {current.authorUri ? (
                      <a
                        href={current.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gr-author-name"
                      >
                        {current.authorName}
                      </a>
                    ) : (
                      <span className="gr-author-name">{current.authorName}</span>
                    )}
                    {current.sourceLabel ? (
                      <span className="gr-review-time">· {current.sourceLabel}</span>
                    ) : null}
                  </div>

                  <div className="gr-links-wrap">
                    {current.watchPath ? (
                      <Link to={current.watchPath} className="gr-watch-link">
                        <PlayCircle size={15} aria-hidden="true" />
                        <span>Watch Story</span>
                      </Link>
                    ) : null}
                    <a
                      href={GOOGLE_BUSINESS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gr-more-link"
                    >
                      <span>Read More Reviews</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <button
            type="button"
            className="gr-nav-btn gr-nav-next"
            onClick={goNext}
            disabled={total <= 1}
            aria-label="Next 5-star review"
          >
            <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="gr-dots" role="tablist" aria-label="Select patient review slide">
          {FIVE_STAR_REVIEWS.map((rev, idx) => (
            <button
              key={rev.id}
              type="button"
              role="tab"
              aria-selected={idx === safeIndex}
              aria-label={`Show review ${idx + 1} by ${rev.authorName}`}
              className={`gr-dot${idx === safeIndex ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoogleReviewsSlider;
