import React, { useState, useRef } from 'react';
import './InfoSection.css';
import { Link } from 'react-router-dom';
import { CalendarCheck, PhoneCall, Stethoscope, Award, CheckCircle2 } from 'lucide-react';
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
      <div className="info-split-container">
        {/* --- LEFT SIDE: NATURAL RESULTS --- */}
        <div className="info-half left-half">
          <h2 className="serif-heading">Natural-Looking <br /> Transplant Results</h2>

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
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18-6-6 6-6" /><path d="m15 6 6 6-6 6" /></svg>
              </div>
            </div>
          </div>

          <div className="info-text-wrapper">
            <p className="info-text">
              A 40-year-old man achieved a dense, youthful transformation with 5,036 grafts using a combination of FUE and FUT, performed by Dr. Humayun. By maintaining a slightly mature hairline and providing full scalp coverage, the procedure achieved a natural-looking result that blends seamlessly with the existing hair.
            </p>

            <p className="info-text">
              Dr. Humayun personally performs the most advanced procedures to give you the hairline and confidence you deserve.
            </p>
          </div>
        </div>

        {/* --- RIGHT SIDE: VIRTUAL CONSULTATION --- */}
        <div className="info-half right-half">
          <div className="heading-row">
            <h2 className="serif-heading">Request Your <br /> Virtual/Physical Consultation</h2>
            <Link to="/contact" className="btn-inline-link">
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Book Now</span>
            </Link>
          </div>

          <div className="consult-laptop-card">
            <Link
              to="/contact"
              className="consult-laptop-bezel"
              aria-label="Request a Virtual or Physical Consultation at HTI Islamabad"
            >
              <span className="consult-laptop-cam" aria-hidden="true" />
              <div className="consult-laptop-screen">
                <img
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={640}
                  src={ConsultationPhoto}
                  alt="Hair Transplant Institute Islamabad doctor and patient consultation inside laptop display"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="consult-laptop-chin" aria-hidden="true">
                <span className="consult-laptop-notch" />
              </span>
            </Link>

            <div className="consult-trapezoid-wrap">
              <Link to="/contact" className="consult-trapezoid">
                <svg
                  className="consult-trapezoid-bg"
                  viewBox="0 0 1000 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <polygon points="100,4 900,4 996,176 4,176" />
                </svg>
                <span className="consult-trapezoid-text">
                  Virtual / Physical <br /> Consultation
                </span>
              </Link>
            </div>
          </div>

          <div className="info-text-wrapper">
            <p className="info-text">
              Hair Transplant Institute Islamabad makes it incredibly easy to explore your options from home with a virtual consultation. No travel. No stress.
            </p>
            <p className="info-text">
              Our process starts with simple photos and a quick form about your hair loss history, goals, and concerns. Dr. Humayun personally reviews your information to create a custom plan.
            </p>
          </div>
        </div>
      </div>

      {/* ================= SECTION 2: TESTIMONIAL ================= */}
      <div className="testimonial-section">
        <div className="testimonial-container">
          <p className="quote-text">
            “I just got an FUE hair transplant with them and I am very happy with how the procedure went. If you are considering a transplant, I would recommend Hair Transplant Institute .”
          </p>
          <p className="author-text">
            – Ali Khan, <span className="stars">★★★★★</span>
          </p>
          <div className="action-buttons">
            <Link to="/contact" className="btn-teal btn-call" onClick={() => window.scrollTo(0, 0)}>
              <PhoneCall size={18} aria-hidden="true" />
              <span>CALL OUR OFFICE</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ================= SECTION 3: WHY CHOOSE US ================= */}
      <div className="why-choose-section">
        <h2 className="centered-heading">Why Hair Transplant Institute <br /> Islamabad Is the Best Choice</h2>
        <div className="cards-grid">
          <div className="dark-card">
            <div className="card-icon-badge">
              <Stethoscope size={24} aria-hidden="true" />
            </div>
            <h3>Care by a Surgeon</h3>
            <p>Procedures like follicular unit extraction (FUE) and Follicular Unit Transplantation (FUT) are often handed off to technicians. Our plastic surgeon personally performs every surgical stage.</p>
          </div>
          <div className="dark-card">
            <div className="card-icon-badge">
              <Award size={24} aria-hidden="true" />
            </div>
            <h3>Expertise</h3>
            <p>Dr. Humayun combines world-class surgical training with decades of hair restoration expertise. As a testament to his skill, he is one of only 11 surgeons in the world accredited as a Mentor for a fellowship in hair restoration surgery by the International Society of Hair Restoration Surgery (ISHRS).</p>
          </div>
          <div className="dark-card">
            <div className="card-icon-badge">
              <CheckCircle2 size={24} aria-hidden="true" />
            </div>
            <h3>Results</h3>
            <p>Dr. Humayun and Dr. Shahrukh approach hair restoration as an art form. Combining aesthetic & surgical principles to recreate naturalness in hair transplants. <br /><br />
              <Link to="/gallery">
                See their natural-looking results in our gallery.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;