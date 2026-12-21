import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Play,
  Stethoscope,
  Volume2,
} from 'lucide-react';
import {
  VIDEO_CATEGORIES,
  getRelatedVideos,
  getVideoBySlug,
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
} from '../videosData';
import { blogPosts } from '../blogData';
import { doctors } from '../doctorsData';
import './VideoPage.css';

const formatDisplayDate = (isoDate) => {
  if (!isoDate) return '';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const RelatedVideoCard = ({ vid }) => {
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <Link to={`/videos/${vid.slug}`} className="video-card video-card-link">
      <div className="thumbnail-wrapper">
        <div className="black-placeholder">
          {!thumbFailed && (
            <img
              src={getYoutubeThumbnail(vid.youtubeId)}
              alt={vid.title}
              width={480}
              height={360}
              className="video-thumb-img"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setThumbFailed(true)}
            />
          )}
          <div className="thumb-scrim" aria-hidden="true" />
          <div className="play-circle" aria-hidden="true">
            <Play size={18} fill="currentColor" />
          </div>
        </div>
        {vid.duration && <span className="duration">{vid.duration}</span>}
      </div>

      <h3 className="video-title">{vid.title}</h3>
      <span className="video-card-status">Watch Video Page</span>
    </Link>
  );
};

const VideoDetailPage = () => {
  const { slug } = useParams();
  const video = getVideoBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const relatedVideos = useMemo(
    () => (video ? getRelatedVideos(video.slug, 3) : []),
    [video]
  );

  const relatedArticles = useMemo(() => {
    if (!video) return [];
    const matched = [];
    const used = new Set();

    if (Array.isArray(video.relatedBlogSlugs)) {
      for (const bSlug of video.relatedBlogSlugs) {
        const found = blogPosts.find((p) => p.slug === bSlug);
        if (found && !used.has(found.slug)) {
          matched.push(found);
          used.add(found.slug);
        }
      }
    }

    if (matched.length < 3 && Array.isArray(video.blogCategories)) {
      for (const p of blogPosts) {
        if (used.has(p.slug)) continue;
        if (video.blogCategories.includes(p.categoryId)) {
          matched.push(p);
          used.add(p.slug);
        }
        if (matched.length >= 3) break;
      }
    }

    if (matched.length < 3) {
      for (const p of blogPosts) {
        if (!used.has(p.slug)) {
          matched.push(p);
          used.add(p.slug);
        }
        if (matched.length >= 3) break;
      }
    }

    return matched.slice(0, 3);
  }, [video]);

  if (!video) {
    return (
      <div className="video-detail-page">
        <div className="vd-shell vd-not-found">
          <h1>Video Not Found</h1>
          <p>
            The requested video page could not be found. Browse our complete clinical video library below.
          </p>
          <Link to="/videos" className="video-action-btn primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All Videos</span>
          </Link>
        </div>
      </div>
    );
  }

  const categoryLabel =
    VIDEO_CATEGORIES.find((c) => c.id === video.category)?.label || 'Clinic Video';
  const doctorInfo = video.doctorId
    ? doctors.find((d) => d.id === video.doctorId)
    : null;
  const embedUrl = getYoutubeEmbedUrl(video.youtubeId, false);
  const publishedDisplay = formatDisplayDate(video.uploadDate);

  return (
    <div className="video-detail-page">
      <header className="vd-header-band">
        <div className="vd-shell">
          <nav className="vd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/videos">Videos</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{categoryLabel}</span>
          </nav>

          <p className="vd-meta-row">
            <span className="vd-category-text">{categoryLabel}</span>
            {video.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{video.duration}</span>
              </>
            )}
            {publishedDisplay && (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={video.uploadDate} className="tabular-nums">
                  {publishedDisplay}
                </time>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="video-audio-note">
              <Volume2 size={14} aria-hidden="true" />
              <span>Audio Enabled</span>
            </span>
          </p>

          <h1 className="vd-title">{video.title}</h1>
          <p className="vd-lead">{video.desc}</p>

          {doctorInfo && (
            <div className="vd-author-line">
              <Stethoscope size={16} aria-hidden="true" />
              <span>
                Featuring{' '}
                <Link to={`/doctor/${doctorInfo.id}`}>
                  {doctorInfo.fullName || doctorInfo.name}
                </Link>
                {doctorInfo.title ? ` — ${doctorInfo.title}` : ''}
              </span>
            </div>
          )}
        </div>
      </header>

      <div className="vd-shell vd-main-grid">
        <div className="vd-player-col">
          <div className="video-container vd-player-frame">
            <iframe
              key={embedUrl}
              src={embedUrl}
              title={video.title}
              width={1280}
              height={720}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="iframe-player"
            />
          </div>

          {video.keyHighlights && video.keyHighlights.length > 0 && (
            <section className="vd-highlight-card" aria-label="Key topics covered in this video">
              <h2>Key Points Covered in This Video</h2>
              <ul className="vd-highlight-list">
                {video.keyHighlights.map((point, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {video.topics && video.topics.length > 0 && (
            <section className="vd-topics-row" aria-label="Video topics">
              <span className="vd-topics-label">Topics:</span>
              <div className="vd-topics-list">
                {video.topics.map((topic) => (
                  <span key={topic} className="vd-topic-tag">
                    {topic}
                  </span>
                ))}
              </div>
            </section>
          )}

          <div className="vd-bottom-actions">
            <Link to="/videos" className="video-action-btn secondary">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Clinical Videos</span>
            </Link>
            <Link to="/contact" className="video-action-btn primary">
              <CalendarCheck size={15} aria-hidden="true" />
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>

        <aside className="vd-sidebar" aria-label="Related procedures and resources">
          {video.relatedServices && video.relatedServices.length > 0 && (
            <div className="vd-side-card">
              <h2>Related Procedures</h2>
              <ul className="vd-side-links">
                {video.relatedServices.map((svc) => (
                  <li key={svc.id}>
                    <Link to={`/service/${svc.id}`}>
                      <span>{svc.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/hair-transplant-cost-pakistan">
                    <span>Hair Transplant Cost in Pakistan</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/fellowship">
                    <span>ISHRS Fellowship Program</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {doctorInfo && (
            <div className="vd-side-card">
              <h2>About the Surgeon</h2>
              <p className="vd-side-desc">
                Explore credentials, international board memberships, and verified patient cases for{' '}
                <strong>{doctorInfo.fullName || doctorInfo.name}</strong>.
              </p>
              <Link to={`/doctor/${doctorInfo.id}`} className="video-action-btn secondary vd-full-btn">
                <span>View Surgeon Profile</span>
              </Link>
            </div>
          )}

          <div className="vd-side-card">
            <h2>Request an Evaluation</h2>
            <p className="vd-side-desc">
              Speak directly with our Islamabad or Peshawar surgical desk for donor assessment and a tailored graft plan.
            </p>
            <Link to="/contact" className="video-action-btn primary vd-full-btn">
              <CalendarCheck size={15} aria-hidden="true" />
              <span>Schedule Consultation</span>
            </Link>
          </div>
        </aside>
      </div>

      {relatedArticles.length > 0 && (
        <section className="vd-related-band" aria-label="Related patient guides and articles">
          <div className="vd-shell">
            <div className="vd-section-head">
              <div>
                <h2 className="vd-section-title">Related Articles &amp; Patient Guides</h2>
                <p className="vd-section-sub">
                  Read surgeon-reviewed guides expanding on the topics discussed in this video.
                </p>
              </div>
              <Link to="/blog" className="vd-see-all-link">
                <BookOpen size={15} aria-hidden="true" />
                <span>View All Articles</span>
              </Link>
            </div>

            <div className="vd-article-grid">
              {relatedArticles.map((art) => (
                <article key={art.slug} className="vd-article-card">
                  <Link
                    to={`/blog/${art.slug}`}
                    className="vd-article-media"
                    aria-label={`Read article: ${art.h1}`}
                  >
                    <img
                      src={art.coverImage}
                      alt={art.coverAlt}
                      width={art.coverWidth}
                      height={art.coverHeight}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="vd-article-body">
                    <span className="vd-article-meta">
                      {art.categoryLabel} · {art.readTime}
                    </span>
                    <h3>
                      <Link to={`/blog/${art.slug}`}>{art.h1}</Link>
                    </h3>
                    <Link
                      to={`/blog/${art.slug}`}
                      className="vd-article-read"
                      aria-label={`Read full guide: ${art.h1}`}
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedVideos.length > 0 && (
        <section className="vd-more-videos-band" aria-label="More clinical videos">
          <div className="vd-shell">
            <div className="vd-section-head">
              <div>
                <h2 className="vd-section-title">More Clinical Videos</h2>
                <p className="vd-section-sub">
                  Continue watching surgeon talks, patient stories, and procedure guides from HTI.
                </p>
              </div>
              <Link to="/videos" className="vd-see-all-link">
                <span>Browse Full Library</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="video-grid">
              {relatedVideos.map((vid) => (
                <RelatedVideoCard key={vid.id} vid={vid} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default VideoDetailPage;
