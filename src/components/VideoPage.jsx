import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarCheck, Play, Volume2 } from 'lucide-react';
import {
  VIDEO_CATEGORIES,
  clinicVideos,
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
} from '../videosData';
import './VideoPage.css';

const VideoCard = ({ vid, isActive, onSelect }) => {
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <button
      type="button"
      className={`video-card ${isActive ? 'is-playing' : ''}`}
      onClick={() => onSelect(vid)}
      aria-pressed={isActive}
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
      <span className="video-card-status">
        {isActive ? 'Now Playing · Sound On' : 'Watch Full Video'}
      </span>
    </button>
  );
};

const VideoPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQueryId = searchParams.get('v');
  const initialVideo =
    clinicVideos.find((v) => v.youtubeId === initialQueryId) || clinicVideos[0];

  const [selectedVideo, setSelectedVideo] = useState(initialVideo);
  const [autoplay, setAutoplay] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'all') return clinicVideos;
    return clinicVideos.filter((vid) => vid.category === activeCategory);
  }, [activeCategory]);

  const handleVideoChange = (video) => {
    setSelectedVideo(video);
    setAutoplay(true);
    setSearchParams({ v: video.youtubeId }, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const embedUrl = getYoutubeEmbedUrl(selectedVideo.youtubeId, autoplay);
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
              Select any video below to play full-screen with audio.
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
              onSelect={handleVideoChange}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default VideoPage;