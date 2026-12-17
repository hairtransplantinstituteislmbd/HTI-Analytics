import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Images,
  Maximize2,
  CalendarCheck,
  ChevronRight,
} from 'lucide-react';
import { servicesData, getRelatedResultsForService } from '../servicesData';
import './ServicesPage.css';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Procedures' },
  { id: 'FUT & FUE Core', label: 'FUT & FUE' },
  { id: 'Specialized Transplants', label: 'Specialized' },
  { id: 'Regenerative Treatments', label: 'Regenerative' },
];

const FEATURED_SHORTCUTS = [
  {
    id: 'linear-strip-excision-fut',
    code: 'FUT',
    title: 'Linear Strip Excision (FUT)',
    subtitle: 'High graft yield · Ideal for advanced coverage',
  },
  {
    id: 'follicular-unit-extraction',
    code: 'FUE',
    title: 'Follicular Unit Extraction (FUE)',
    subtitle: 'Minimally invasive · Rapid donor healing',
  },
  {
    id: 'hybrid-combo-fut-fue',
    code: 'FUT + FUE',
    title: 'Hybrid / Combo (FUT + FUE)',
    subtitle: '4,000+ grafts · Combined full-scalp density',
  },
];

const MiniCompareSlider = ({ before, after, patientName }) => {
  const [pos, setPos] = useState(50);
  const boxRef = useRef(null);
  const rafRef = useRef(null);

  const handleMove = (e) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === undefined) return;
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setPos(pct);
    });
  };

  return (
    <div
      className="sp-compare-box"
      ref={boxRef}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      onClick={handleMove}
      role="img"
      aria-label={`${patientName} before and after comparison`}
    >
      <img
        loading="lazy"
        decoding="async"
        src={after}
        alt={`${patientName} after hair restoration`}
        width={560}
        height={560}
        className="sp-compare-base"
      />
      <span className="sp-ba-tag after">After</span>

      <div className="sp-compare-overlay" style={{ width: `${pos}%` }}>
        <img
          loading="lazy"
          decoding="async"
          src={before}
          alt={`${patientName} before hair restoration`}
          width={560}
          height={560}
        />
        <span className="sp-ba-tag before">Before</span>
      </div>

      <div className="sp-compare-line" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="sp-compare-knob">↔</span>
      </div>
    </div>
  );
};

const ServicesPage = () => {
  const { hash, search } = useLocation();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [focusedServiceId, setFocusedServiceId] = useState('');
  const [previewCase, setPreviewCase] = useState(null);

  const scrollToService = (serviceId) => {
    if (!serviceId) return;
    setActiveCategory('all');
    setQuery('');
    setFocusedServiceId(serviceId);

    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(serviceId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  };

  useEffect(() => {
    const params = new URLSearchParams(search);
    const paramFocus = params.get('focus') || params.get('service') || '';
    const paramType = (params.get('type') || '').toLowerCase();
    const hashId = hash ? hash.replace('#', '') : '';
    const targetId = paramFocus || hashId;

    if (targetId) {
      const matched = servicesData.find(
        (s) =>
          s.id === targetId ||
          s.shortLabel.toLowerCase() === targetId.toLowerCase()
      );
      if (matched) {
        setTimeout(() => scrollToService(matched.id), 40);
        return;
      }
    }

    if (paramType === 'fut' || paramType === 'futa') {
      setTimeout(() => scrollToService('linear-strip-excision-fut'), 40);
      return;
    }
    if (paramType === 'fue') {
      setTimeout(() => scrollToService('follicular-unit-extraction'), 40);
      return;
    }
    if (paramType === 'hybrid' || paramType === 'combo') {
      setTimeout(() => scrollToService('hybrid-combo-fut-fue'), 40);
      return;
    }

    window.scrollTo(0, 0);
  }, [hash, search]);

  const normalizedQuery = query.trim().toLowerCase();

  const searchSuggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    return servicesData.filter((s) => {
      const haystack = [
        s.title,
        s.shortLabel,
        s.category,
        s.description,
        ...(s.searchTags || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const visibleServices = useMemo(() => {
    return servicesData.filter((s) => {
      const matchesCat =
        activeCategory === 'all' || s.category === activeCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        s.title,
        s.shortLabel,
        s.category,
        s.description,
        s.fullDetails,
        ...(s.searchTags || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      scrollToService(searchSuggestions[0].id);
    }
  };

  return (
    <div className="services-hub-page">
      {/* TOP HERO & FUT / FUE TECHNIQUE SELECTOR */}
      <section className="services-hero-band">
        <div className="services-hero-inner">
          <div className="services-hero-header">
            <span className="services-eyebrow">HTI Islamabad · Surgical &amp; Regenerative Procedures</span>
            <h1 className="services-main-title">FUT, FUE &amp; Hair Restoration Services</h1>
            <p className="services-main-subtitle">
              Compare surgical harvesting techniques, search any procedure, jump straight to FUT or FUE details, and inspect linked clinical before-and-after results.
            </p>
          </div>

          {/* PRIMARY FUT / FUE / HYBRID QUICK-SELECT CARDS */}
          <div className="fut-fue-selector-grid" role="region" aria-label="Featured hair transplant techniques">
            {FEATURED_SHORTCUTS.map((item) => {
              const isFocused = focusedServiceId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToService(item.id)}
                  className={`technique-select-card ${isFocused ? 'active' : ''}`}
                >
                  <div className="technique-card-top">
                    <span className="technique-code">{item.code}</span>
                    <ChevronRight size={17} className="technique-arrow" aria-hidden="true" />
                  </div>
                  <strong className="technique-card-title">{item.title}</strong>
                  <span className="technique-card-sub">{item.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* SEARCH & CATEGORY CONTROLS */}
          <div className="services-controls-bar">
            <form className="services-search-form" onSubmit={handleSearchSubmit} role="search">
              <Search size={18} className="search-field-icon" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search FUE, FUT, Hybrid, PRP, Beard, Long Hair..."
                aria-label="Search services"
                className="services-search-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="search-clear-btn"
                  aria-label="Clear search"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
              <button type="submit" className="search-jump-btn">
                Go
              </button>

              {normalizedQuery && searchSuggestions.length > 0 && (
                <div className="search-suggestions-panel" role="listbox" aria-label="Matching procedures">
                  {searchSuggestions.slice(0, 6).map((item) => {
                    const count = getRelatedResultsForService(item.id).length;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={focusedServiceId === item.id}
                        className="search-suggestion-row"
                        onClick={() => scrollToService(item.id)}
                      >
                        <div>
                          <span className="suggestion-title">{item.title}</span>
                          <span className="suggestion-meta">
                            {item.category}
                            {count > 0 ? ` · ${count} patient result${count > 1 ? 's' : ''}` : ''}
                          </span>
                        </div>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
            </form>

            <div className="services-category-tabs" role="tablist" aria-label="Filter procedures by category">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`category-tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* QUICK JUMP SUB-INDEX */}
          <div className="services-quick-index" aria-label="Scroll directly to procedure">
            {servicesData.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToService(s.id)}
                className={`quick-index-btn ${focusedServiceId === s.id ? 'active' : ''}`}
              >
                {s.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES FULL DIRECTORY + LINKED PATIENT RESULTS */}
      <section className="services-list-band">
        <div className="services-list-inner">
          {visibleServices.length === 0 ? (
            <div className="services-empty-state">
              <h2>No matching procedures found</h2>
              <p>Try searching for FUT, FUE, Hybrid, PRP, Beard, Eyebrow, or Exosomes.</p>
              <button
                type="button"
                className="reset-filter-btn"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
              >
                Show All Procedures
              </button>
            </div>
          ) : (
            visibleServices.map((service, index) => {
              const linkedResults = getRelatedResultsForService(service.id);
              const isHighlighted = focusedServiceId === service.id;
              const numLabel = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className={`service-showcase-card ${isHighlighted ? 'is-focused' : ''}`}
                >
                  <div className="service-showcase-grid">
                    {/* TRANSPARENT PHOTO CONTAINER */}
                    <div className="service-photo-container">
                      <div className="service-main-media">
                        <img
                          src={service.image}
                          alt={service.title}
                          width={800}
                          height={600}
                          loading={index < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                      </div>

                      {service.galleryImages && service.galleryImages.length > 1 && (
                        <div className="service-secondary-thumbs">
                          {service.galleryImages.map((imgSrc, i) => (
                            <div key={i} className="service-thumb-frame">
                              <img
                                src={imgSrc}
                                alt={`${service.shortLabel} clinical view ${i + 1}`}
                                width={240}
                                height={180}
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* TRANSPARENT WRITING CONTAINER */}
                    <div className="service-writing-container">
                      <div className="service-meta-line">
                        <span className="service-index-num">{numLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                        {linkedResults.length > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{linkedResults.length} Linked Patient Cases</span>
                          </>
                        )}
                      </div>

                      <h2 className="service-card-title">{service.title}</h2>
                      <p className="service-card-lead">{service.description}</p>
                      <p className="service-card-body">{service.fullDetails}</p>

                      {service.highlights && service.highlights.length > 0 && (
                        <dl className="service-specs-grid">
                          {service.highlights.map((spec) => (
                            <div key={spec.label} className="service-spec-item">
                              <dt>{spec.label}</dt>
                              <dd>{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <div className="service-actions-row">
                        <Link to={`/service/${service.id}`} className="service-primary-link">
                          <span>Read Full Procedure Guide</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>

                        <Link to="/contact" className="service-secondary-link">
                          <CalendarCheck size={15} aria-hidden="true" />
                          <span>Book {service.shortLabel} Consult</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* LINKED BEFORE & AFTER CLINICAL RESULTS FOR THIS SERVICE */}
                  {linkedResults.length > 0 && (
                    <div className="service-linked-results">
                      <div className="linked-results-header">
                        <div>
                          <span className="linked-results-kicker">Verified Clinical Evidence</span>
                          <h3 className="linked-results-heading">
                            Before &amp; After Results for {service.shortLabel}
                          </h3>
                        </div>

                        <Link
                          to={
                            service.id === 'linear-strip-excision-fut'
                              ? '/gallery#fut'
                              : service.id === 'follicular-unit-extraction'
                              ? '/gallery#fue'
                              : service.id === 'hybrid-combo-fut-fue'
                              ? '/gallery#combo'
                              : '/gallery'
                          }
                          className="linked-gallery-btn"
                        >
                          <Images size={15} aria-hidden="true" />
                          <span>Open Full Results Gallery</span>
                        </Link>
                      </div>

                      <div className="linked-cases-grid">
                        {linkedResults.map((caseItem) => (
                          <div key={caseItem.id} className="linked-case-card">
                            <MiniCompareSlider
                              before={caseItem.before}
                              after={caseItem.after}
                              patientName={caseItem.patientName}
                            />

                            <div className="linked-case-body">
                              <div className="linked-case-meta">
                                <span>{caseItem.procedureTag}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{caseItem.graftCount}</span>
                              </div>

                              <h4 className="linked-case-title">
                                {caseItem.patientName} — {caseItem.title}
                              </h4>
                              <p className="linked-case-summary">{caseItem.summary}</p>

                              <div className="linked-case-actions">
                                <button
                                  type="button"
                                  className="case-preview-btn"
                                  onClick={() => setPreviewCase(caseItem)}
                                >
                                  <Maximize2 size={14} aria-hidden="true" />
                                  <span>Enlarge Photos</span>
                                </button>

                                <Link to={caseItem.detailLink} className="case-detail-link">
                                  <span>All Angles</span>
                                  <ArrowRight size={14} aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>

      {/* BEFORE / AFTER LIGHTBOX MODAL */}
      {previewCase && (
        <div
          className="case-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCase.patientName} Before and After Comparison`}
          onClick={() => setPreviewCase(null)}
        >
          <div className="case-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="case-lightbox-header">
              <div>
                <span className="case-lightbox-meta">
                  {previewCase.procedureTag} · {previewCase.graftCount}
                </span>
                <h3>
                  {previewCase.patientName} — {previewCase.title}
                </h3>
              </div>
              <button
                type="button"
                className="case-lightbox-close"
                onClick={() => setPreviewCase(null)}
                aria-label="Close photo preview"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="case-lightbox-pair">
              <figure>
                <img
                  src={previewCase.before}
                  alt={`${previewCase.patientName} before`}
                  width={560}
                  height={560}
                />
                <figcaption>Before Procedure</figcaption>
              </figure>
              <figure>
                <img
                  src={previewCase.after}
                  alt={`${previewCase.patientName} after`}
                  width={560}
                  height={560}
                />
                <figcaption>After Restoration</figcaption>
              </figure>
            </div>

            <div className="case-lightbox-footer">
              <p>{previewCase.summary}</p>
              <Link
                to={previewCase.detailLink}
                className="case-lightbox-full-link"
                onClick={() => setPreviewCase(null)}
              >
                <span>Open Full Multi-Angle Case Study</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
