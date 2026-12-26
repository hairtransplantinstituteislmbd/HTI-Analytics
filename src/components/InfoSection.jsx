import React, { useState, useRef } from 'react';
import './InfoSection.css';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Stethoscope, Award, UserCheck } from 'lucide-react';
import GoogleReviewsSlider from './GoogleReviewsSlider';
import AyazLaghariAfter from '../Images/opt/AyazAfter.webp';
import AyazLaghariBefore from '../Images/opt/AyazBefore.webp';
import ConsultationPhoto from '../Images/opt/Consultation.webp';

const InfoSection = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === undefined) return;

    const x = clientX - rect.left;
    const width = rect.width;

    let percent = (x / width) * 100;
    percent = Math.max(0, Math.min(100, percent));

    setSliderPosition(percent);
  };

  return (
    <div className="info-section-wrapper">
      {/* ================= SECTION 1: TOP SPLIT ================= */}
      <section className="info-split-container" aria-label="Transplant results and consultation">
        {/* Decorative top-left and bottom-right clinic waves */}
        <svg
          className="info-wave info-wave-top"
          viewBox="0 0 360 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M0,0 L280,0 C190,18 115,44 0,92 Z" className="info-wave-soft" />
          <path d="M0,0 L195,0 C130,16 70,38 0,68 Z" className="info-wave-primary" />
        </svg>

        <svg
          className="info-wave info-wave-bottom"
          viewBox="0 0 420 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M420,130 L60,130 C165,104 285,68 420,24 Z" className="info-wave-soft" />
          <path d="M420,130 L165,130 C255,106 340,82 420,54 Z" className="info-wave-primary" />
        </svg>

        {/* --- LEFT SIDE: NATURAL RESULTS --- */}
        <div className="info-half left-half">
          <div className="info-heading-block">
            <h2 className="serif-heading">Natural-Looking <br /> Transplant Results</h2>
            <span className="info-heading-accent" aria-hidden="true" />
          </div>

          <div
            className="comparison-container"
            ref={containerRef}
            onMouseMove={handleMove}
            onTouchMove={handleMove}
            onClick={handleMove}
          >
            <img loading="lazy" decoding="async" width={640} height={640} src={AyazLaghariAfter} alt="After hair transplant" className="img-base" />
            <span className="slider-label label-after">After</span>

            <div className="img-overlay" style={{ width: `${sliderPosition}%` }}>
              <img loading="lazy" decoding="async" width={640} height={640} src={AyazLaghariBefore} alt="Before hair transplant" />
              <span className="slider-label label-before">Before</span>
            </div>

            <div className="slider-handle" style={{ left: `${sliderPosition}%` }}>
              <div className="handle-line"></div>
              <div className="handle-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18-6-6 6-6" /><path d="m15 6 6 6-6 6" /></svg>
              </div>
            </div>
          </div>

          <div className="info-results-caption">
            <span className="caption-rule" aria-hidden="true" />
            <p className="info-text info-caption-text">
              A 40-year-old man achieved a dense, youthful transformation with 5,036 grafts using a combination of FUE and FUT, performed by Dr. Humayun. By maintaining a slightly mature hairline and providing full scalp coverage, the procedure achieved a natural-looking result that blends seamlessly with the existing hair.
            </p>
            <span className="caption-rule" aria-hidden="true" />
          </div>
          <p className="info-text info-caption-sub">
            Dr. Humayun personally performs the most advanced procedures to give you the hairline and confidence you deserve.
          </p>
        </div>

        {/* Center vertical divider with diamond accent */}
        <div className="info-center-divider" aria-hidden="true">
          <span className="info-divider-line" />
          <span className="info-divider-diamond" />
          <span className="info-divider-line" />
        </div>

        {/* --- RIGHT SIDE: VIRTUAL / PHYSICAL CONSULTATION --- */}
        <div className="info-half right-half">
          <div className="heading-row">
            <div className="info-heading-block">
              <h2 className="serif-heading">Request Your <br /> Virtual/Physical Consultation</h2>
            </div>
            <Link to="/contact" className="btn-inline-link">
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Book Now</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <Link
            to="/contact"
            className="consult-framed-photo"
            aria-label="Request a Virtual or Physical Consultation at HTI Islamabad"
          >
            <img
              loading="lazy"
              decoding="async"
              width={640}
              height={640}
              src={ConsultationPhoto}
              alt="Doctor and patient consultation at Hair Transplant Institute Islamabad"
              referrerPolicy="no-referrer"
            />
          </Link>

          <div className="consult-callout">
            <div className="consult-callout-icon" aria-hidden="true">
              <UserCheck size={28} strokeWidth={1.8} />
            </div>
            <span className="consult-callout-bar" aria-hidden="true" />
            <div className="consult-callout-copy">
              <p className="consult-callout-lead">
                Hair Transplant Institute Islamabad makes it incredibly easy to explore your options from home with a virtual consultation.
              </p>
              <p className="consult-callout-tag">No travel. No stress.</p>
              <p className="consult-callout-note">
                Our process starts with simple photos and a quick form about your hair loss history, goals, and concerns. Dr. Humayun personally reviews your information to create a custom plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: LIVE GOOGLE 5-STAR REVIEWS SLIDER ================= */}
      <GoogleReviewsSlider />

      {/* ================= SECTION 3: WHY CHOOSE US ================= */}
      <section className="why-choose-section" aria-label="Why Hair Transplant Institute Islamabad Is the Best Choice">
        <div className="why-choose-panel">
          <div className="why-heading-row">
            <span className="why-heading-line why-heading-line-left" aria-hidden="true" />
            <h2 className="centered-heading">
              Why Hair Transplant Institute Islamabad <br /> Is the Best Choice
            </h2>
            <span className="why-heading-line why-heading-line-right" aria-hidden="true" />
          </div>

          <div className="cards-grid">
            <div className="dark-card">
              <div className="card-icon-badge" aria-hidden="true">
                <Stethoscope size={34} strokeWidth={1.75} />
              </div>
              <h3>Care by a Surgeon</h3>
              <p>
                Procedures like follicular unit extraction (FUE) and Follicular Unit Transplant (FUT) are often handed off to technicians. Our plastic surgeon personally performs every surgical stage.
              </p>
            </div>

            <div className="dark-card">
              <div className="card-icon-badge" aria-hidden="true">
                <Award size={34} strokeWidth={1.75} />
              </div>
              <h3>Expertise</h3>
              <p>
                Dr. M. Humayun combines world-class surgical training with decades of hair restoration expertise. As a testament to his skill, he is one of only 11 surgeons in the world accredited as a Mentor for a fellowship in hair restoration surgery by the ISHRS.
              </p>
            </div>

            <div className="dark-card">
              <div className="card-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 30 C13 28, 27 28, 35 30" />
                  <path d="M12 29 C11 21, 13 14, 15 9" />
                  <path d="M20 28 C20 19, 21 12, 23 6" />
                  <path d="M28 29 C28 21, 29 15, 31 11" />
                  <circle cx="12" cy="31.5" r="2.2" fill="currentColor" stroke="none" />
                  <circle cx="20" cy="31.5" r="2.2" fill="currentColor" stroke="none" />
                  <circle cx="28" cy="31.5" r="2.2" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <h3>Natural-Looking Results</h3>
              <p>
                Dr. M. Humayun and Dr. Shahrukh approach hair restoration as an art form. Combining aesthetic &amp; surgical principles to recreate naturalness in hair transplants.
              </p>
              <Link to="/gallery" className="why-gallery-link">
                <span>See our Gallery</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Layered bottom royal-blue waves matching reference */}
        <svg
          className="why-bottom-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M0,48 C260,114 540,104 860,64 C1120,30 1300,18 1440,36 L1440,120 L0,120 Z"
            className="why-wave-soft"
          />
          <path
            d="M0,74 C310,122 620,110 960,72 C1190,46 1340,42 1440,62 L1440,120 L0,120 Z"
            className="why-wave-deep"
          />
        </svg>
      </section>
    </div>
  );
};

export default InfoSection;