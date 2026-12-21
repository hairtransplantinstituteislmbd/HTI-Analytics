import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarCheck, Play, Volume2 } from 'lucide-react';
import {
  VIDEO_CATEGORIES,
  clinicVideos,
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
} from '../videosData';
import { blogPosts } from '../blogData';
import './VideoPage.css';

const VideoCard = ({ vid, isActive }) => {
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <Link
      to={`/videos/${vid.slug}`}
      className={`video-card video-card-link ${isActive ? 'is-playing' : ''}`}
      aria-label={`Watch video: ${vid.title}`}
    >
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
            <Play size={20} fill="currentColor" />
          </div>
        </div>
        {vid.duration && <span className="duration">{vid.duration}</span>}
      </div>

      <h3 className="video-title">{vid.title}</h3>
      <p className="video-card-desc">{vid.desc}</p>
      <span className="video-card-status">
        {isActive ? 'Featured Above · Open Video Page' : 'Watch Full Video Page'}
      </span>
    </Link>
  );
};

const VideoPage = () => {
  const [searchParams] = useSearchParams();
  const initialQueryId = searchParams.get('v');
  const selectedVideo =
    clinicVideos.find((v) => v.youtubeId === initialQueryId || v.slug === initialQueryId) ||
    clinicVideos[0];

  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'all') return clinicVideos;
    return clinicVideos.filter((vid) => vid.category === activeCategory);
  }, [activeCategory]);

  const embedUrl = getYoutubeEmbedUrl(selectedVideo.youtubeId, Boolean(initialQueryId));
  const categoryLabel =
    VIDEO_CATEGORIES.find((c) => c.id === selectedVideo.category)?.label ||
    'Clinic Video';

  return (
    <div className="video-page">
      <section className="main-video-section" aria-label="Featured video player">
        <div className="video-player-shell">
          <p className="video-kicker">
            <span>{categoryLabel}</span>
            {selectedVideo.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span>{selectedVideo.duration}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="video-audio-note">
              <Volume2 size={14} aria-hidden="true" />
              <span>Full Audio Enabled</span>
            </span>
          </p>

          <h1 className="page-title">{selectedVideo.title}</h1>

          <div className="video-container">
            <iframe
              key={embedUrl}
              src={embedUrl}
              title={selectedVideo.title}
              width={1280}
              height={720}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="iframe-player"
            />
          </div>

          <div className="video-description-bar">
            <div className="video-description">
              <h2 className="desc-title">About This Video</h2>
              <p className="desc-text">{selectedVideo.desc}</p>
            </div>

            <div className="video-player-actions">
              <Link
                to={`/videos/${selectedVideo.slug}`}
                className="video-action-btn secondary"
              >
                <span>Open Video Page</span>
              </Link>
              {selectedVideo.doctorId && (
                <Link
                  to={`/doctor/${selectedVideo.doctorId}`}
                  className="video-action-btn secondary"
                >
                  <span>Surgeon Profile</span>
                </Link>
              )}
              <Link to="/contact" className="video-action-btn primary">
                <CalendarCheck size={15} aria-hidden="true" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="video-gallery-section" aria-label="Clinic video library">
        <div className="video-gallery-header">
          <div>
            <h2 className="category-title">HTI Clinic Video Library</h2>
            <p className="video-library-sub">
              Every video opens on its own full guide page with key takeaways, related procedures, and matching articles.
            </p>
          </div>

          <div
            className="video-category-tabs"
            role="tablist"
            aria-label="Filter videos by topic"
          >
            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`video-cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="video-grid">
          {filteredVideos.map((vid) => (
            <VideoCard
              key={vid.id}
              vid={vid}
              isActive={vid.youtubeId === selectedVideo.youtubeId}
            />
          ))}
        </div>
      </section>

      <section className="video-hub-articles" aria-label="Related patient guide articles">
        <div className="video-hub-articles-inner">
          <div className="vd-section-head">
            <div>
              <h2 className="category-title">Read In-Depth Hair Restoration Articles</h2>
              <p className="video-library-sub">
                Explore surgeon-written articles paired directly with our clinical video library.
              </p>
            </div>
            <Link to="/blog" className="vd-see-all-link">
              <BookOpen size={15} aria-hidden="true" />
              <span>View All Articles</span>
            </Link>
          </div>

          <div className="vd-article-grid">
            {blogPosts.slice(0, 3).map((art) => (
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
                    aria-label={`Read article: ${art.h1}`}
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
    </div>
  );
};

export default VideoPage;