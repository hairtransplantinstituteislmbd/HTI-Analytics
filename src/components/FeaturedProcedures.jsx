// src/components/FeaturedProcedures.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { servicesData } from '../servicesData';
import './FeaturedProcedures.css';
import RanaNaveedBefore from '../Images/opt/rananaveedfront.webp';

const FeaturedProcedures = () => {
  return (
    <div className="procedures-section">
      <div className="procedures-container">
        {/* --- LEFT: Text & Links & Testimonial --- */}
        <div className="proc-text-col">
          <h2 className="proc-heading">Featured Procedures</h2>

          <div className="proc-links">
            {/* LEFT SIDE - 7 PROCEDURES */}
            <div className="proc-list">
              {servicesData.slice(0, 7).map((service) => (
                <div key={service.id} className="proc-item">
                  <ChevronRight size={17} className="bullet-icon" aria-hidden="true" />
                  <Link to={`/service/${service.id}`} className="proc-link">
                    {service.title}
                  </Link>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE - 4 PROCEDURES */}
            <div className="proc-list">
              {servicesData.slice(7, 11).map((service) => (
                <div key={service.id} className="proc-item">
                  <ChevronRight size={17} className="bullet-icon" aria-hidden="true" />
                  <Link to={`/service/${service.id}`} className="proc-link">
                    {service.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="proc-testimonial-block">
            <h2 className="testi-heading">“Do yourself the favor.”</h2>

            <p className="testi-quote">
              “If you are like me, wondering the pros and cons of undergoing hair restoration. Just stop wondering, stop questioning! Do yourself the favor and get it done by Dr Humayun ! Im 200% certain... he is the guy you need.”
            </p>

            <p className="testi-author">
              — Hassan Ali, <span className="testi-stars">★★★★★</span>
            </p>

            <div className="testi-buttons-row">
              <Link to="/services" className="btn-proc-hub">
                <span>Compare FUT vs FUE &amp; All Services</span>
              </Link>
              <Link to="/contact" className="btn-teal btn-call" onClick={() => window.scrollTo(0, 0)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>CALL HERE</span>
              </Link>
            </div>
          </div>
        </div>

        {/* --- RIGHT: Image --- */}
        <div className="proc-img-col">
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
      </div>
    </div>
  );
};

export default FeaturedProcedures;