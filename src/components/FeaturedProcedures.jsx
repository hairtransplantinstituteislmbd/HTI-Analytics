// src/components/FeaturedProcedures.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PhoneCall } from 'lucide-react';
import { servicesData } from '../servicesData';
import './FeaturedProcedures.css';
import RanaNaveedBefore from '../Images/opt/rananaveedfront.webp';

const FeaturedProcedures = () => {
  return (
    <section className="procedures-section" aria-label="Featured Procedures">
      {/* Ambient top waves */}
      <svg
        className="proc-wave proc-wave-top"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,126 C150,36 320,8 480,0 L0,0 Z"
          className="proc-wave-soft"
        />
        <path
          d="M0,74 C98,24 196,8 290,0 L0,0 Z"
          className="proc-wave-deep-accent"
        />
        <path
          d="M1440,98 C1290,54 1120,20 960,0 L1440,0 Z"
          className="proc-wave-soft"
        />
      </svg>

      {/* Subtle decorative follicle line illustration on far left */}
      <svg
        className="proc-follicle-art"
        viewBox="0 0 120 200"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M-10 170 C28 164, 72 164, 110 178" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.45" />
        <path d="M18 166 C14 118, 22 72, 34 32" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeOpacity="0.5" />
        <path d="M52 166 C56 122, 66 86, 82 54" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.4" />
        <circle cx="18" cy="170" r="8" stroke="currentColor" strokeWidth="2" strokeOpacity="0.35" />
        <circle cx="52" cy="170" r="7" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
      </svg>

      {/* Layered bottom royal-blue waves */}
      <svg
        className="proc-wave proc-wave-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,56 C270,114 570,104 910,64 C1160,34 1315,18 1440,36 L1440,120 L0,120 Z"
          className="proc-wave-mid"
        />
        <path
          d="M0,84 C320,122 660,112 1020,76 C1225,55 1350,50 1440,66 L1440,120 L0,120 Z"
          className="proc-wave-deep"
        />
      </svg>

      <div className="procedures-container">
        {/* Centered Header */}
        <header className="proc-header">
          <div className="proc-heading-row">
            <span className="proc-heading-line proc-heading-line-left" aria-hidden="true" />
            <h2 className="proc-heading">Featured Procedures</h2>
            <span className="proc-heading-line proc-heading-line-right" aria-hidden="true" />
          </div>
          <p className="proc-subheading">Advanced Hair Restoration Techniques</p>
        </header>

        {/* Middle 2-Column Showcase: Links Card + Framed Portrait */}
        <div className="proc-main-grid">
          <div className="proc-links-card">
            <div className="proc-links">
              <ul className="proc-list">
                {servicesData.slice(0, 7).map((service) => (
                  <li key={service.id} className="proc-item">
                    <span className="proc-bullet-circle" aria-hidden="true">
                      <ChevronRight size={14} strokeWidth={3} />
                    </span>
                    <Link to={`/service/${service.id}`} className="proc-link">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="proc-list">
                {servicesData.slice(7, 11).map((service) => (
                  <li key={service.id} className="proc-item">
                    <span className="proc-bullet-circle" aria-hidden="true">
                      <ChevronRight size={14} strokeWidth={3} />
                    </span>
                    <Link to={`/service/${service.id}`} className="proc-link">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="proc-photo-frame">
            <img
              loading="lazy"
              decoding="async"
              width={680}
              height={680}
              src={RanaNaveedBefore}
              alt="Ex Cricketer Rana Naveed hair restoration case"
            />
            <figcaption className="proc-photo-caption">
              <span className="proc-caption-role">Ex Cricketer</span>
              <span className="proc-caption-name">Rana Naveed</span>
            </figcaption>
          </figure>
        </div>

        {/* Bottom Elevated Testimonial + Call CTA Banner */}
        <div className="proc-testimonial-banner">
          <div className="proc-testi-left">
            <span className="proc-quote-mark" aria-hidden="true">
              “
            </span>
            <span className="proc-testi-divider" aria-hidden="true" />
            <div className="proc-testi-content">
              <h3 className="testi-heading">“Do yourself the favor.”</h3>
              <p className="testi-quote">
                “If you are like me, wondering the pros and cons of undergoing hair restoration. Just stop wondering, stop questioning! Do yourself the favor and get it done by Dr Humayun! I’m 200% certain... he is the guy you need.”
              </p>
              <p className="testi-author">
                <span className="testi-author-name">— Hassan Ali</span>
                <span className="testi-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </p>
            </div>
          </div>

          <div className="proc-cta-wrap">
            <span className="proc-cta-divider" aria-hidden="true" />
            <Link to="/contact" className="proc-call-btn" onClick={() => window.scrollTo(0, 0)}>
              <PhoneCall size={19} strokeWidth={2.2} aria-hidden="true" />
              <span>CALL HERE</span>
              <ChevronRight size={18} strokeWidth={2.6} className="proc-call-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProcedures;