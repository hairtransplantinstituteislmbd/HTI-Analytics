// src/components/DoctorsHighlight.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { doctors } from '../doctorsData';
import './DoctorsHighlight.css';

const splitDoctorName = (rawName = '') => {
  const clean = rawName.trim();
  const match = clean.match(/^(Dr\.)\s+(.+)$/i);
  if (match) {
    return { prefix: `Meet ${match[1]}`, mainName: match[2] };
  }
  return { prefix: 'Meet', mainName: clean };
};

const DoctorsHighlight = () => {
  return (
    <div className="doctors-wrapper">
      {doctors.map((doc) => {
        const { prefix, mainName } = splitDoctorName(doc.name);
        return (
          <article key={doc.id} className="dr-section">
            {/* Desktop Curved Clinical Backdrop */}
            <div className="dr-desktop-backdrop" aria-hidden="true">
              <div className="dr-studio-glow" />
              <svg
                className="dr-wave-svg"
                viewBox="0 0 1200 540"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,540 L0,430 Q140,485 260,540 Z"
                  fill="rgba(147, 197, 253, 0.35)"
                />
                <path
                  d="M845,0 C710,165 705,365 815,540 L1200,540 L1200,0 Z"
                  fill="rgba(191, 219, 254, 0.42)"
                />
                <path
                  d="M815,0 C665,175 660,375 785,540 L840,540 C720,375 725,175 865,0 Z"
                  fill="#0B4AA0"
                />
                <path
                  d="M852,0 C715,175 710,375 832,540 L862,540 C748,375 752,175 882,0 Z"
                  fill="#5CA4F2"
                />
                <path
                  d="M475,540 C695,522 930,455 1200,340 L1200,540 Z"
                  fill="#0A4595"
                />
                <path
                  d="M520,540 C735,512 965,442 1200,322 L1200,352 C965,465 745,528 560,540 Z"
                  fill="#60A5FA"
                  opacity="0.72"
                />
              </svg>
            </div>

            <div className="dr-containers">
              {/* Photo Container (1st on Mobile, Right on Desktop) */}
              <div className="dr-container-card dr-photo-container">
                <div className="dr-mobile-stage-bg" aria-hidden="true">
                  <svg
                    className="dr-mobile-wave-svg"
                    viewBox="0 0 600 120"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,70 C160,120 420,115 600,32 L600,120 L0,120 Z"
                      fill="#5CA4F2"
                      opacity="0.65"
                    />
                    <path
                      d="M0,84 C175,122 440,112 600,48 L600,120 L0,120 Z"
                      fill="#0A4595"
                    />
                    <path
                      d="M0,104 C180,118 420,118 600,96 L600,120 L0,120 Z"
                      fill="var(--dr-card-surface, #ffffff)"
                    />
                  </svg>
                </div>

                <div className="dr-img-col">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={680}
                    height={1020}
                    src={doc.image}
                    alt={`${doc.name.trim()}, ${doc.title}`}
                    className="dr-img"
                  />
                </div>
              </div>

              {/* Header / Name Block */}
              <div className="dr-container-card dr-header-container">
                <div className="dr-eyebrow">
                  <span className="dr-eyebrow-line" aria-hidden="true" />
                  <span>{prefix}</span>
                  <span className="dr-eyebrow-line" aria-hidden="true" />
                </div>
                <h2 className="dr-name">{mainName}</h2>
              </div>

              {/* Proper Styled Rectangle Title Badge */}
              <div className="dr-container-card dr-badge-container">
                <div className="dr-title-rect">
                  <span>{doc.title}</span>
                </div>
              </div>

              {/* Bio Description Block */}
              <div className="dr-container-card dr-bio-container">
                <p className="dr-desc">{doc.shortBio}</p>
              </div>

              {/* CTA Button Block */}
              <div className="dr-container-card dr-cta-container">
                <Link to={`/doctor/${doc.id}`} className="dr-btn">
                  <span>View Profile</span>
                  <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
                </Link>
                <span className="dr-cta-rule" aria-hidden="true" />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default DoctorsHighlight;