import React, { useState, useRef } from 'react';
import './ResultsSection.css';
import { Link } from 'react-router-dom';
import { Images, ArrowRight } from 'lucide-react';
import ChWajahatBefore from '../Images/opt/results/wajahat-after.webp';
import ChWajahatAfter from '../Images/opt/results/wajahat-before.webp';
import MasabAnwarAfter from '../Images/opt/results/masab-after.webp';
import MasabAnwarBefore from '../Images/opt/results/masab-before.webp';
import MuhammadSaadAfter from '../Images/opt/results/saad-after.webp';
import MuhammadSaadBefore from '../Images/opt/results/saad-before.webp';
import newpat6aft from '../Images/opt/results/naveed-after.webp';
import newpat6bef from '../Images/opt/results/naveed-before.webp';
import img1 from '../Images/opt/results/zaeem-before.webp';
import img2 from '../Images/opt/results/zaeem-after.webp';
import RashidJanjuaAfter from '../Images/opt/results/rashid-after.webp';
import RashidJanjuaBefore from '../Images/opt/results/rashid-before.webp';

const resultsData = [
  {
    id: 1,
    title: "Frontal Temporal Crown Restoration",
    desc: "A 29-year-old patient underwent a 2,798-graft FUE hair restoration, designed to rebuild the frontal hairline and extend coverage to the crown.",
    before: img1,
    after: img2,
    detailLink: "/patient-details/zaeem-ahmed",
  },
  {
    id: 2,
    title: "Full Scalp Front Restoration",
    desc: "A 28-year-old patient received 3,188 grafts in a single FUE session to restore thinning hair and increase density in the frontal, midscalp, and crown areas.",
    before: MasabAnwarBefore,
    after: MasabAnwarAfter,
    detailLink: "/patient-details/masab-anwar",
  },
  {
    id: 3,
    title: "Full Scalp Restoration",
    desc: "A 23-year-old patient underwent a 4,507-graft procedure using a combination of FUE (1,243) and FUT (3,264) to lower a high hairline, enhance thinning frontotemporal areas, and provide full coverage.",
    before: MuhammadSaadBefore,
    after: MuhammadSaadAfter,
    detailLink: "/patient-details/muhammad-saad",
  },
  {
    id: 4,
    title: "FUT + FUE (Hybrid) Hair Transplant",
    desc: "A patient underwent a 2,000+ graft FUT + FUE (Hybrid) hair restoration to create a natural hairline and boost frontal and temporal density.",
    before: newpat6bef,
    after: newpat6aft,
    detailLink: "/patient-details/patient-4",
  },
  {
    id: 5,
    title: "Tempro Frontal Restoration",
    desc: "A 26-year-old patient underwent a 3,571-graft FUE dense-pack procedure to restore a high hairline and enhance thinning frontotemporal areas.",
    before: ChWajahatBefore,
    after: ChWajahatAfter,
    detailLink: "/patient-details/wajahat-ch",
  },
  {
    id: 6,
    title: "Front Midscalp Restoration",
    desc: "A 42-year-old patient underwent a 3,055-graft FUE procedure to restore density in the frontal and midscalp region.",
    before: RashidJanjuaBefore,
    after: RashidJanjuaAfter,
    detailLink: "/patient-details/rashid-janjua",
  },
];

const ResultSlider = ({ before, after }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === undefined) return;
    const x = clientX - rect.left;
    const width = rect.width;
    const percent = Math.max(0, Math.min(100, (x / width) * 100));
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPosition(percent);
    });
  };

  return (
    <div
      className="res-slider-container"
      ref={containerRef}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      onClick={handleMove}
    >
      <img loading="lazy" decoding="async" width={560} height={560} src={after} alt="After hair transplant" className="res-img-base" />
      <span className="res-label label-after">After</span>

      <div className="res-img-overlay" style={{ width: `${sliderPosition}%` }}>
        <img loading="lazy" decoding="async" width={560} height={560} src={before} alt="Before hair transplant" />
        <span className="res-label label-before">Before</span>
      </div>

      <div className="res-handle" style={{ left: `${sliderPosition}%` }}>
        <div className="res-handle-line"></div>
        <div className="res-handle-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18-6-6 6-6" /><path d="m15 6 6 6-6 6" /></svg>
        </div>
      </div>
    </div>
  );
};

const ResultCard = ({ item }) => {
  return (
    <div className="result-card">
      <ResultSlider before={item.before} after={item.after} />

      <div className="res-text-content">
        <div className="res-title-container">
          <h3 className="res-title">{item.title}</h3>

          {item.detailLink && (
            <Link
              to={item.detailLink}
              className="see-more-link"
              aria-label={`View ${item.title} case results`}
            >
              <span>View Case</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          )}
        </div>

        <p className="res-desc">{item.desc}</p>
      </div>
    </div>
  );
};

const ResultsSection = () => {
  return (
    <div className="results-section">
      <div className="results-header">
        <h2 className="main-heading">The Results Speak for Themselves</h2>
        <Link to="/gallery" className="btn-see-gallery">
          <Images size={16} aria-hidden="true" />
          <span>See Gallery</span>
        </Link>
      </div>

      <div className="results-grid">
        {resultsData.map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ResultsSection;