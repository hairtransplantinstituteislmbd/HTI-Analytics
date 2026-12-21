import React from 'react';
import './Hero.css';
import { Link } from 'react-router-dom';

import HeroDr480 from '../Images/opt/Hero-DrHumayun-480.webp';
import HeroDr800 from '../Images/opt/Hero-DrHumayun-800.webp';
import HeroBg from '../Images/opt/Hero-Pic-960.webp';

const Hero = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(22, 24, 29, 0.96) 0%, rgba(24, 26, 31, 0.82) 52%, rgba(24, 26, 31, 0.42) 100%), url(${HeroBg})`,
      }}
    >
      <link rel="preload" as="image" href={HeroBg} />
      <div className="hero-containers">
        {/* Container 1: Transparent Writing Container */}
        <div className="hero-container-card hero-writing-container">
          <div className="hero-text">
            <h4>HAIR TRANSPLANT INSTITUTE ISLAMABAD</h4>
            <h1>
              A World Leader in
              <br />
              Hair Restoration
            </h1>

            <div className="features-row">
              <div className="feature">
                <span>
                  Transplants by <br />
                  Surgeons - Not Techs
                </span>
              </div>
              <div className="feature border-left">
                <span>
                  25+ Years <br />
                  Of Experience
                </span>
              </div>
              <div className="feature border-left">
                <span>
                  Board-Certified <br />
                  Plastic Surgeons
                </span>
              </div>
            </div>

            <div className="hero-buttons">
              <Link
                to="/contact"
                className="btn-teal btn-call"
                onClick={() => window.scrollTo(0, 0)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>CALL HERE</span>
              </Link>

              <a
                href="https://ishrs.org/physicians/fellowship-training-programs/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-ishrs-sticker"
                aria-label="Verify Dr. Humayun on the official ISHRS Fellowship Training Programs website"
              >
                <span className="hero-ishrs-emblem" aria-hidden="true">
                  <img
                    src="/assets/ishrs-emblem-sm.webp"
                    alt=""
                    width={44}
                    height={44}
                    loading="eager"
                    decoding="async"
                    fetchPriority="low"
                  />
                </span>
                <span className="hero-ishrs-text">
                  As one of only <strong>11 surgeons worldwide</strong> selected by the International Society of Hair Restoration Surgery (<strong>ISHRS</strong>) as a fellowship supervisor and mentor
                </span>
                <span className="hero-ishrs-verify-btn">
                  <span>Verify</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Container 2: Transparent Photo Container */}
        <div className="hero-container-card hero-photo-container">
          <div className="hero-image">
            <img
              src={HeroDr800}
              srcSet={`${HeroDr480} 480w, ${HeroDr800} 800w`}
              sizes="(max-width: 600px) 320px, 480px"
              width={480}
              height={720}
              alt="Dr. Humayun - Hair Restoration Expert"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;