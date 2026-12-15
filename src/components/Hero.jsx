import React from 'react';
import './Hero.css';
import { Link } from 'react-router-dom';

import DrHumayun from '../Images/DrHumayonSaeed.webp';
import HeroBg from '../Images/Hero-Pic.webp';

const Hero = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(22, 24, 29, 0.96) 0%, rgba(24, 26, 31, 0.82) 52%, rgba(24, 26, 31, 0.42) 100%), url(${HeroBg})`,
      }}
    >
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
            </div>
          </div>
        </div>

        {/* Container 2: Transparent Photo Container */}
        <div className="hero-container-card hero-photo-container">
          <div className="hero-image">
            <img
              src={DrHumayun}
              alt="Dr. Humayun - Hair Restoration Expert"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;