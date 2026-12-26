import React, { useState, useRef, useEffect } from 'react';
import './GalleryCompareSlider.css';

/**
 * Shared interactive Before/After comparison slider matching the exact
 * clip-path technique and visual styling used in Gallery.jsx so photos
 * never stretch, squish, or misalign during dragging.
 */
const GalleryCompareSlider = ({
  before,
  after,
  altBefore = 'Before hair transplant',
  altAfter = 'After hair transplant',
  tag = '',
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.type.includes('touch')
      ? e.touches[0]?.clientX
      : e.clientX;
    if (x === undefined) return;

    const offsetX = x - rect.left;
    const percentage = Math.max(
      0,
      Math.min(100, (offsetX / rect.width) * 100)
    );

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPos(percentage);
    });
  };

  return (
    <div className="gcs-frame">
      {tag ? <span className="gcs-tag">{tag}</span> : null}

      <div
        className="gcs-slider-container"
        ref={containerRef}
        onMouseMove={handleMove}
        onTouchStart={handleMove}
        onTouchMove={handleMove}
        onClick={handleMove}
        role="img"
        aria-label={`${altBefore} and ${altAfter} comparison`}
      >
        <div className="gcs-img-wrapper">
          <img
            src={after}
            alt={altAfter}
            width={560}
            height={560}
            loading="lazy"
            decoding="async"
          />
          <span className="gcs-img-label gcs-label-after">AFTER</span>
        </div>

        <div
          className="gcs-img-wrapper gcs-before-layer"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          }}
        >
          <img
            src={before}
            alt={altBefore}
            width={560}
            height={560}
            loading="lazy"
            decoding="async"
          />
          <span className="gcs-img-label gcs-label-before">BEFORE</span>
        </div>

        <div
          className="gcs-slider-bar"
          style={{ left: `${sliderPos}%` }}
          aria-hidden="true"
        >
          <div className="gcs-slider-button">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              stroke="currentColor"
              strokeWidth="3.5"
              fill="none"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              stroke="currentColor"
              strokeWidth="3.5"
              fill="none"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryCompareSlider;
