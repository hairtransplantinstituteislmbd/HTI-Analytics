

import React from 'react';
import './Hero.css';
import { Link } from 'react-router-dom';

// 1. Pehle image ko import krain
import DrHumayun from '../Images/DrHumayonSaeed.webp'; 
import HeroBg from '../Images/Hero-Pic.webp'; 

const Hero = () => {
  return (
    <section className="hero-section"
      // 2. Inline style apply karein taake imported image load ho sake
      style={{ 
        backgroundImage: `linear-gradient(to right, rgba(30, 30, 30, 0.98) 0%, rgba(30, 30, 30, 0.8) 50%, rgba(30, 30, 30, 0.4) 100%), url(${HeroBg})` 
      }}>
      <div className="container">
          
        {/* Left Side: Content */}
        <div className="hero-text">
          <h4>HAIR TRANSPLANT INSTITUTE ISLAMABAD</h4>
          <h1>A World Leader in<br /> Hair Restoration</h1>
          
          <div className="features-row">
              <div className="feature">
                  <span>Transplants by <br/> Surgeons - Not Techs</span>
              </div>
              <div className="feature border-left">
                  <span>25+ Years <br/>Of Experience</span>
              </div>
              <div className="feature border-left">
                  <span>Board-Certified  <br/> Plastic Surgeons</span>
              </div>
          </div>

          {/* BUTTONS SECTION - EXACT MATCH */}
          <div className="hero-buttons">
            <Link to="/contact" className="btn-teal btn-call" onClick={() => window.scrollTo(0, 0)}>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="12" height="12" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              CALL HERE
            </Link>
          </div>
        </div>

        {/* Right Side: Doctor Image */}
        <div className="hero-image">
           {/* 2. Dummy link ki jga imported variable 'DrHumayun' likh dain */}
           <img src={DrHumayun} alt="Dr. Humayun - Hair Restoration Expert" fetchPriority="high" />
        </div>

      </div>
    </section>
  );
};

export default Hero;