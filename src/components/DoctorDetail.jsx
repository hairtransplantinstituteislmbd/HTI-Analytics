import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  ExternalLink,
  Play,
  Search,
  ShieldCheck,
  Stethoscope,
  Video,
} from 'lucide-react';
import { doctors } from '../doctorsData';
import {
  clinicVideos,
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
} from '../videosData';
import './DoctorDetail.css';

const DoctorDetail = () => {
  const { id } = useParams();
  return <DoctorDetailView key={id || 'default'} id={id} />;
};

const DoctorDetailView = ({ id }) => {
  const { hash } = useLocation();
  const doc = doctors.find((d) => d.id === id);

  const surgeonVideos = useMemo(
    () => clinicVideos.filter((v) => v.doctorId === id),
    [id]
  );

  const [activeSection, setActiveSection] = useState('overview');
  const [archiveTab, setArchiveTab] = useState('publications');
  const [archiveQuery, setArchiveQuery] = useState('');
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(
    () => clinicVideos.find((v) => v.doctorId === id)?.youtubeId || ''
  );
  const [autoplayVideo, setAutoplayVideo] = useState(false);

  useEffect(() => {
    const cleanHash = hash ? hash.replace('#', '') : '';
    if (cleanHash) {
      const target = document.getElementById(cleanHash);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [id, hash]);

  const hasLeadership = Boolean(doc?.honorsAndLeadership);
  const hasAcademic = Boolean(doc?.academicArchive);
  const hasVideos = surgeonVideos.length > 0;

  const sectionIndex = useMemo(() => {
    if (!doc) return [];
    const list = [
      { id: 'overview', num: '01', label: '01. Journey & Vision' },
      { id: 'credentials', num: '02', label: '02. Degrees & Licenses' },
    ];
    let nextNum = 3;
    if (hasLeadership) {
      list.push({
        id: 'leadership',
        num: String(nextNum).padStart(2, '0'),
        label: `${String(nextNum).padStart(2, '0')}. Honors & Leadership`,
      });
      nextNum += 1;
    }
    if (hasAcademic) {
      list.push({
        id: 'publications',
        num: String(nextNum).padStart(2, '0'),
        label: `${String(nextNum).padStart(2, '0')}. Books & Research`,
      });
      nextNum += 1;
    }
    list.push({
      id: 'specialties',
      num: String(nextNum).padStart(2, '0'),
      label: `${String(nextNum).padStart(2, '0')}. Specialties`,
    });
    nextNum += 1;
    list.push({
      id: 'results',
      num: String(nextNum).padStart(2, '0'),
      label: `${String(nextNum).padStart(2, '0')}. Patient Case`,
    });
    if (hasVideos) {
      nextNum += 1;
      list.push({
        id: 'videos',
        num: String(nextNum).padStart(2, '0'),
        label: `${String(nextNum).padStart(2, '0')}. Surgeon Videos`,
      });
    }
    return list;
  }, [doc, hasLeadership, hasAcademic, hasVideos]);

  const sectionNum = (sectionId) => {
    const found = sectionIndex.find((item) => item.id === sectionId);
    return found ? found.num : '01';
  };

  const handleJump = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      const yOffset = -88;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const filteredArchiveItems = useMemo(() => {
    if (!doc?.academicArchive) return [];
    const raw =
      archiveTab === 'publications'
        ? doc.academicArchive.publications || []
        : archiveTab === 'presentations'
          ? doc.academicArchive.presentations || []
          : doc.academicArchive.cmeCourses || [];

    const q = archiveQuery.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter((item) =>
      Object.values(item).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [doc, archiveTab, archiveQuery]);

  if (!doc) {
    return (
      <div className="drp-page drp-not-found">
        <div className="drp-container">
          <h1>Surgeon Profile Not Found</h1>
          <p>The requested doctor profile could not be located.</p>
          <Link to="/" className="drp-btn drp-btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  const otherDoctor = doctors.find((d) => d.id !== doc.id);
  const displayFullName = doc.fullName || doc.name.trim();
  const visibleArchiveItems =
    archiveQuery.trim() || showAllArchive
      ? filteredArchiveItems
      : filteredArchiveItems.slice(0, 8);

  return (
    <div className="drp-page">
      <div className="drp-container">
        {/* Top Breadcrumb & Surgeon Switcher */}
        <div className="drp-topbar">
          <nav className="drp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/doctors">Doctors</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{displayFullName}</span>
          </nav>

          {otherDoctor && (
            <Link to={`/doctor/${otherDoctor.id}`} className="drp-switch-link">
              <span>View {otherDoctor.fullName || otherDoctor.name}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* --- HERO SPLIT: SHORT SUMMARY LEFT + TOP-FRAMED PORTRAIT RIGHT --- */}
        <section className="drp-hero" aria-label="Surgeon overview">
          <div className="drp-hero-copy">
            <p className="drp-eyebrow">Meet the Surgeon</p>
            <h1 className="drp-title">{displayFullName}</h1>
            <p className="drp-meta-line">
              <span>{doc.title}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.credentials}</span>
            </p>
            <p className="drp-experience-line">{doc.experienceLine}</p>

            <p className="drp-hero-summary">{doc.heroSummary}</p>

            <div className="drp-hero-actions">
              <Link to="/contact" className="drp-btn drp-btn-primary">
                <CalendarCheck size={16} aria-hidden="true" />
                <span>Book Consultation</span>
              </Link>
              <button
                type="button"
                className="drp-btn drp-btn-secondary"
                onClick={() => handleJump('results')}
              >
                <span>View Patient Case</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="drp-portrait-stage">
            <div className="drp-portrait-glow" aria-hidden="true" />
            <img
              src={doc.image}
              width={680}
              height={1020}
              alt={`${displayFullName}, ${doc.title} at Hair Transplant Institute Islamabad`}
              className="drp-portrait-img"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* --- 4-COLUMN SHORT HIGHLIGHTS STRIP --- */}
        {doc.quickFacts?.length > 0 && (
          <section className="drp-facts-strip" aria-label="Key surgeon highlights">
            {doc.quickFacts.map((fact) => (
              <div key={fact.label} className="drp-fact-item">
                <span className="drp-fact-label">{fact.label}</span>
                <strong className="drp-fact-value">{fact.value}</strong>
              </div>
            ))}
          </section>
        )}

        {/* --- IN-PAGE SECTION INDEX --- */}
        <nav className="drp-section-index" aria-label="Profile sections">
          {sectionIndex.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`drp-index-tab ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleJump(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* --- 01. SURGICAL JOURNEY, VISION & MILESTONES --- */}
        <section id="overview" className="drp-section drp-split-section">
          <div className="drp-prose-col">
            <div className="drp-section-head">
              <Stethoscope size={18} aria-hidden="true" />
              <h2>{sectionNum('overview')}. Surgical Journey &amp; Clinical Philosophy</h2>
            </div>
            {(doc.journeyParagraphs || [doc.journey]).map((para, idx) => (
              <p key={idx} className="drp-body-text">
                {para}
              </p>
            ))}

            {doc.missionVision && (
              <div className="drp-vision-block">
                <h3 className="drp-subheading">{doc.missionVision.heading}</h3>
                {doc.missionVision.paragraphs.map((para, idx) => (
                  <p key={idx} className="drp-body-text">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          {doc.milestones?.length > 0 && (
            <aside className="drp-milestones-panel" aria-label="Career milestones">
              <h3 className="drp-panel-title">Career Milestones</h3>
              <ol className="drp-milestone-list">
                {doc.milestones.map((m) => (
                  <li key={m.title} className="drp-milestone-item">
                    <span className="drp-milestone-period">{m.period}</span>
                    <h4>{m.title}</h4>
                    <p>{m.detail}</p>
                  </li>
                ))}
              </ol>
            </aside>
          )}
        </section>

        {/* --- 02. EDUCATION, MEDICAL LICENSES & MEMBERSHIPS --- */}
        <section id="credentials" className="drp-section drp-split-section">
          <div className="drp-prose-col">
            <div className="drp-section-head">
              <Award size={18} aria-hidden="true" />
              <h2>{sectionNum('credentials')}. Qualifications &amp; Medical Licenses</h2>
            </div>

            {(doc.educationParagraphs || [doc.education]).map((para, idx) => (
              <p key={idx} className="drp-body-text">
                {para}
              </p>
            ))}

            {doc.qualifications?.length > 0 && (
              <div className="drp-ledger-wrap">
                <h3 className="drp-subheading">Academic Degrees &amp; Board Certifications</h3>
                <div className="drp-ledger" role="table" aria-label="Academic qualifications">
                  {doc.qualifications.map((q) => (
                    <div key={`${q.year}-${q.degree}`} className="drp-ledger-row" role="row">
                      <span className="drp-ledger-year" role="cell">{q.year}</span>
                      <div className="drp-ledger-main" role="cell">
                        <strong>{q.degree}</strong>
                        <span>{q.institution}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doc.registrations?.length > 0 && (
              <div className="drp-ledger-wrap">
                <h3 className="drp-subheading">Medical Council Registrations</h3>
                <div className="drp-licenses-grid">
                  {doc.registrations.map((reg) => (
                    <div key={reg.license} className="drp-license-item">
                      <span className="drp-fact-label">{reg.status}</span>
                      <strong className="drp-license-num">{reg.license}</strong>
                      <span className="drp-license-body">{reg.body}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {doc.affiliations?.length > 0 && (
            <aside className="drp-affiliations-panel" aria-label="Professional memberships">
              <h3 className="drp-panel-title">Board &amp; Society Memberships</h3>
              <ul className="drp-affiliations-list">
                {doc.affiliations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          )}
        </section>

        {/* --- 03. HONORS, PATENT & ADVISORY BOARDS (CONDITIONAL) --- */}
        {hasLeadership && (
          <section id="leadership" className="drp-section">
            <div className="drp-section-head">
              <ShieldCheck size={18} aria-hidden="true" />
              <h2>{sectionNum('leadership')}. International Awards, Patent &amp; Leadership</h2>
            </div>

            <div className="drp-leadership-grid">
              <div className="drp-panel-box">
                <h3 className="drp-panel-title">Awards &amp; Patented Innovation</h3>
                <ul className="drp-record-list">
                  {doc.honorsAndLeadership.awardsAndPatent.map((item) => (
                    <li key={item.title} className="drp-record-item">
                      <span className="drp-milestone-period">{item.date}</span>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="drp-panel-box">
                <h3 className="drp-panel-title">Society Leadership &amp; Advisory Boards</h3>
                <ul className="drp-record-list">
                  {doc.honorsAndLeadership.leadershipAndBoards.map((board) => (
                    <li key={`${board.period}-${board.role}`} className="drp-record-item">
                      <span className="drp-milestone-period">{board.period}</span>
                      <h4>{board.role}</h4>
                      <p>{board.org}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* --- 04. TEXTBOOK CHAPTERS, PUBLICATIONS & CONFERENCES (CONDITIONAL) --- */}
        {hasAcademic && (
          <section id="publications" className="drp-section">
            <div className="drp-section-head">
              <BookOpen size={18} aria-hidden="true" />
              <h2>
                {sectionNum('publications')}. Textbook Chapters, Publications &amp; Global Faculty
              </h2>
            </div>

            {/* Textbook Chapters */}
            {doc.academicArchive.books?.length > 0 && (
              <div className="drp-books-grid">
                {doc.academicArchive.books.map((book) => (
                  <article key={book.chapterTitle} className="drp-book-card">
                    <span className="drp-milestone-period">
                      Textbook Chapter · {book.year}
                    </span>
                    <h3>{book.chapterTitle}</h3>
                    <p className="drp-book-title">{book.bookTitle}</p>
                    <p className="drp-book-meta">
                      {book.authors} · {book.publisher}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {/* Interactive Tabbed Archive Controls */}
            <div className="drp-archive-controls">
              <div className="drp-archive-tabs" role="tablist" aria-label="Academic archive categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={archiveTab === 'publications'}
                  className={`drp-archive-tab ${archiveTab === 'publications' ? 'active' : ''}`}
                  onClick={() => {
                    setArchiveTab('publications');
                    setShowAllArchive(false);
                  }}
                >
                  Journal Papers ({doc.academicArchive.publications.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={archiveTab === 'presentations'}
                  className={`drp-archive-tab ${archiveTab === 'presentations' ? 'active' : ''}`}
                  onClick={() => {
                    setArchiveTab('presentations');
                    setShowAllArchive(false);
                  }}
                >
                  Scientific Presentations ({doc.academicArchive.presentations.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={archiveTab === 'cme'}
                  className={`drp-archive-tab ${archiveTab === 'cme' ? 'active' : ''}`}
                  onClick={() => {
                    setArchiveTab('cme');
                    setShowAllArchive(false);
                  }}
                >
                  CME &amp; Courses ({doc.academicArchive.cmeCourses.length})
                </button>
              </div>

              <label className="drp-archive-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={archiveQuery}
                  onChange={(e) => setArchiveQuery(e.target.value)}
                  placeholder="Filter by keyword, journal, or city..."
                  aria-label="Filter academic records"
                />
              </label>
            </div>

            {visibleArchiveItems.length === 0 ? (
              <p className="drp-archive-empty">
                No matching records found for &ldquo;{archiveQuery}&rdquo;.
              </p>
            ) : (
              <ol className="drp-archive-list">
                {visibleArchiveItems.map((entry, idx) => (
                  <li key={`${archiveTab}-${idx}`} className="drp-archive-row">
                    <span className="drp-archive-date">
                      {entry.year || entry.date}
                    </span>
                    <div className="drp-archive-body">
                      <h4>{entry.title}</h4>
                      {entry.authors && (
                        <p className="drp-archive-meta">
                          {entry.authors} · <em>{entry.journal}</em>
                        </p>
                      )}
                      {entry.venue && <p className="drp-archive-meta">{entry.venue}</p>}
                      {entry.location && <p className="drp-archive-meta">{entry.location}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {!archiveQuery.trim() && filteredArchiveItems.length > 8 && (
              <div className="drp-archive-footer">
                <button
                  type="button"
                  className="drp-btn drp-btn-secondary"
                  onClick={() => setShowAllArchive((prev) => !prev)}
                >
                  <span>
                    {showAllArchive
                      ? 'Show Top 8 Entries'
                      : `View All ${filteredArchiveItems.length} Entries`}
                  </span>
                </button>
              </div>
            )}
          </section>
        )}

        {/* --- CORE PROCEDURES & SPECIALTIES --- */}
        {doc.specialties?.length > 0 && (
          <section id="specialties" className="drp-section">
            <div className="drp-section-head">
              <h2>{sectionNum('specialties')}. Core Procedures &amp; Clinical Focus</h2>
            </div>
            <div className="drp-specialties-grid">
              {doc.specialties.map((spec, idx) => (
                <Link key={spec.title} to={spec.to} className="drp-specialty-card">
                  <span className="drp-spec-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3>{spec.title}</h3>
                  <p>{spec.detail}</p>
                  <span className="drp-spec-link">
                    <span>Explore procedure</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* --- DOCUMENTED PATIENT CASE --- */}
        <section id="results" className="drp-section drp-case-section">
          <div className="drp-case-header">
            <div>
              <p className="drp-eyebrow">{sectionNum('results')}. Documented Outcome</p>
              <h2 className="drp-case-title">
                Patient Success Story — {doc.casePatientName || 'Verified Case'}
              </h2>
              {doc.caseGrafts && (
                <p className="drp-meta-line">{doc.caseGrafts}</p>
              )}
              <p className="drp-case-desc">{doc.caseStudy}</p>
            </div>

            <div className="drp-case-actions">
              {doc.caseId && (
                <Link
                  to={`/patient-details/${doc.caseId}`}
                  className="drp-btn drp-btn-secondary"
                >
                  <span>Full Case Photos</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </Link>
              )}
              <Link to="/gallery" className="drp-btn drp-btn-secondary">
                <span>All Gallery Results</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="drp-ba-grid">
            <figure className="drp-ba-card">
              <img
                loading="lazy"
                decoding="async"
                src={doc.beforeImage}
                width={600}
                height={600}
                alt={`${doc.casePatientName || 'Patient'} before hair transplant with ${displayFullName}`}
                referrerPolicy="no-referrer"
              />
              <figcaption className="drp-ba-caption">Before Procedure</figcaption>
            </figure>

            <figure className="drp-ba-card">
              <img
                loading="lazy"
                decoding="async"
                src={doc.afterImage}
                width={600}
                height={600}
                alt={`${doc.casePatientName || 'Patient'} after hair transplant with ${displayFullName}`}
                referrerPolicy="no-referrer"
              />
              <figcaption className="drp-ba-caption">After Restoration</figcaption>
            </figure>
          </div>
        </section>

        {/* --- SURGEON VIDEO BRIEFINGS --- */}
        {hasVideos && (
          <section id="videos" className="drp-section">
            <div className="drp-case-header">
              <div>
                <div className="drp-section-head">
                  <Video size={18} aria-hidden="true" />
                  <h2>{sectionNum('videos')}. Surgeon Video Briefings</h2>
                </div>
                <p className="drp-case-desc">
                  Watch {displayFullName}&rsquo;s consultations, surgical techniques, and patient explanations with full sound.
                </p>
              </div>

              <div className="drp-case-actions">
                <Link to="/videos" className="drp-btn drp-btn-secondary">
                  <span>All Clinic Videos</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {(() => {
              const currentVideo =
                surgeonVideos.find((v) => v.youtubeId === activeVideoId) ||
                surgeonVideos[0];
              const embedSrc = getYoutubeEmbedUrl(
                currentVideo.youtubeId,
                autoplayVideo
              );

              return (
                <div className="drp-videos-layout">
                  <div className="drp-video-stage">
                    <div className="drp-video-frame-wrap">
                      <iframe
                        key={embedSrc}
                        src={embedSrc}
                        title={currentVideo.title}
                        width={1280}
                        height={720}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="drp-video-iframe"
                      />
                    </div>
                    <h3 className="drp-video-current-title">{currentVideo.title}</h3>
                    <p className="drp-video-current-desc">{currentVideo.desc}</p>
                  </div>

                  <div className="drp-video-playlist" aria-label="Select surgeon video">
                    {surgeonVideos.map((vid) => {
                      const active = vid.youtubeId === currentVideo.youtubeId;
                      return (
                        <button
                          key={vid.youtubeId}
                          type="button"
                          className={`drp-video-item ${active ? 'active' : ''}`}
                          onClick={() => {
                            setActiveVideoId(vid.youtubeId);
                            setAutoplayVideo(true);
                          }}
                          aria-pressed={active}
                        >
                          <div className="drp-video-thumb">
                            <img
                              src={getYoutubeThumbnail(vid.youtubeId)}
                              alt=""
                              width={480}
                              height={360}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                            />
                            <span className="drp-video-play-badge" aria-hidden="true">
                              <Play size={13} fill="currentColor" />
                            </span>
                          </div>
                          <div className="drp-video-item-text">
                            <strong>{vid.title}</strong>
                            <span>{active ? 'Now Playing · Sound On' : 'Play Video'}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </section>
        )}

        {/* --- SURGICAL TEAM SWITCHER FOOTER --- */}
        {otherDoctor && (
          <section className="drp-team-strip" aria-label="Next surgeon profile">
            <div className="drp-team-thumb">
              <img
                src={otherDoctor.image}
                alt={`${otherDoctor.fullName || otherDoctor.name}, ${otherDoctor.title}`}
                width={680}
                height={1020}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="drp-team-info">
              <span className="drp-fact-label">Also at HTI Surgical Team</span>
              <h3>{otherDoctor.fullName || otherDoctor.name}</h3>
              <p>
                {otherDoctor.title} · {otherDoctor.credentials}
              </p>
            </div>
            <Link to={`/doctor/${otherDoctor.id}`} className="drp-btn drp-btn-primary">
              <span>View Profile</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>
        )}
      </div>
    </div>
  );
};

export default DoctorDetail;