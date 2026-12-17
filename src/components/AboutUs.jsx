import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Stethoscope, Sparkles } from 'lucide-react';
import './AboutUs.css';
import htiServicesImg from '../Images/newformenu.webp';

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-container">
      {/* Hero Header */}
      <header className="about-header">
        <h1>Welcome To HTI</h1>
        <p className="subtitle">Hair Transplant Institute Islamabad</p>
      </header>

      <div className="about-wrapper">

        {/* Expertise & Image Section (Side-by-Side Layout) */}
        <section className="about-card intro-section split-layout">

          {/* Left Side: Text */}
          <div className="text-content">
            <h2>Our Expertise &amp; Technique</h2>
            <p>
              H.T.I. Islamabad specializes in <strong>follicular units</strong> (1 or 2 hair grafts).
              While some groups use mini and micro grafts (1-4 hairs) placed into slits, we take
              a more precise approach.
            </p>
            <div className="tech-details">
              <p>
                We cut all our grafts under <strong>high magnification</strong> to preserve the
                follicular unit. This allows us to place hairs closer together, preventing
                compression and ensuring a natural look that stands out.
              </p>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="image-content">
            <img
              loading="lazy"
              decoding="async"
              src={htiServicesImg}
              alt="Dr. Humayun's Hair Transplant Institute Services"
              width={1024}
              height={944}
              className="side-img"
            />
          </div>

        </section>

        {/* Surgeon Section */}
        <section className="surgeon-section">
          <div className="surgeon-info">
            <h2>Dr. Humayun Mohmand</h2>
            <span className="credential">
              <Award size={17} aria-hidden="true" />
              <span>Plastic, Cosmetic &amp; Hair Restorative Surgeon</span>
            </span>
            <p>
              Certified by the <strong>Royal College of Surgeons of Edinburgh</strong>, Dr. Humayun
              has taken Hair Restoration surgery to a new dimension. He is a pioneer in performing
              <strong> mega sessions of 4000 F.U.</strong> and above, specifically tailored for
              the Asian population.
            </p>
          </div>
        </section>

        {/* Departments Section */}
        <section className="departments-section">
          <h2 className="section-title">Our Specialized Departments</h2>
          <div className="dept-grid">
            <div className="dept-card">
              <h3>
                <Stethoscope size={20} aria-hidden="true" />
                <span>Hair Transplant</span>
              </h3>
              <ul>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Back Scar Repair</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Mustaches &amp; Beard Reconstruction</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Temporal Peak &amp; Fronto Temporal Angle</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Natural Hair Restoration</span></li>
              </ul>
            </div>
            <div className="dept-card">
              <h3>
                <Sparkles size={20} aria-hidden="true" />
                <span>Plastic &amp; Reconstructive</span>
              </h3>
              <ul>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Rhinoplasty (Nose Surgery)</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Eyelid &amp; Ear Surgery</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Breast Augmentation &amp; Reduction</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Liposuction &amp; Face Lifts</span></li>
                <li><CheckCircle2 size={16} aria-hidden="true" /><span>Fillers &amp; Laser Hair Removal</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Trust & Quote */}
        <section className="trust-footer">
          <div className="guarantee-box">
            <h3>Trust Your Care to the Finest</h3>
            <p>
              H.T.I. Islamabad is world-renowned and has been called the
              <strong> best hair transplant surgery center </strong> by fellow surgeons
              who chose us for their own restoration.
            </p>
          </div>

          <div className="quote-section">
            <p className="quote-text">
              Every FUE, FUT, and regenerative procedure at HTI Islamabad &amp; Peshawar is
              planned and performed by board-certified surgeons focused on natural hairlines,
              high graft survival, and long-term donor preservation.{' '}
              <Link to="/doctors" style={{ color: '#0C4EA2', fontWeight: 700 }}>
                Meet our doctors
              </Link>{' '}
              or{' '}
              <Link to="/services" style={{ color: '#0C4EA2', fontWeight: 700 }}>
                explore all procedures
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;