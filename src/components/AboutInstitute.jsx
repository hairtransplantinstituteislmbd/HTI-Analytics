// src/components/AboutInstitute.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import './AboutInstitute.css';
import DrHumayun from '../Images/Dr_Humayun_Portrait.webp';

const AboutInstitute = () => {
  return (
    <section className="about-institute-section">
      <div className="ai-containers">
        {/* Container 1: Transparent Photo Container */}
        <div className="ai-container-card ai-photo-container">
          <div className="ai-image-col">
            <img
              loading="lazy"
              decoding="async"
              src={DrHumayun}
              alt="Dr. Humayun - Hair Restoration Expert"
            />
          </div>
        </div>

        {/* Container 2: Transparent Writing Container */}
        <div className="ai-container-card ai-writing-container">
          <div className="ai-text-col">
            <h2 className="ai-heading">Hair Transplant Institute</h2>

            <p className="ai-desc">
              With over 30 years of pioneering expertise in <Link to="/service/fue" className="ai-link">hair restoration</Link>. Dr. Humayun and the team at the Hair Transplant Institute provide truly world-class care. Dr. Humayun holds the elite distinction of being one of only 11 surgeons in the world accredited as a Mentor for fellowship in hair restoration by the International Society of Hair Restoration Surgery (ISHRS). Alongside this global recognition, our doctors are proudly affiliated with leading professional associations, including:
            </p>

            <ul className="ai-list">
              <li>
                <CheckCircle2 size={17} className="ai-check-icon" aria-hidden="true" />
                <span>Founding Member, American Board of Hair Restoration Surgery</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="ai-check-icon" aria-hidden="true" />
                <span>International Society of Hair Restoration Surgery</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="ai-check-icon" aria-hidden="true" />
                <span>American Board of Facial Plastic and Reconstructive Surgery</span>
              </li>
            </ul>

            <p className="ai-contact-text">
              To learn more or to schedule an appointment at HTI Islamabad{' '}
              <Link to="/contact" className="ai-link" onClick={() => window.scrollTo(0, 0)}>contact us online</Link> or call <a href="tel:+923215000242" className="ai-link">+92-321-5000242</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutInstitute;