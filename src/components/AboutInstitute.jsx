// src/components/AboutInstitute.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Globe, ShieldCheck, CalendarCheck } from 'lucide-react';
import './AboutInstitute.css';
import DrHumayun from '../Images/opt/Dr_Humayun_Portrait.webp';

const CREDENTIALS = [
  {
    Icon: Users,
    text: 'Founding Member, American Board of Hair Restoration Surgery',
  },
  {
    Icon: Globe,
    text: 'International Society of Hair Restoration Surgery',
  },
  {
    Icon: ShieldCheck,
    text: 'American Board of Facial Plastic and Reconstructive Surgery',
  },
];

const AboutInstitute = () => {
  return (
    <section className="about-institute-section">
      {/* Decorative Clinical Wave & Subtle Follicle Watermark */}
      <div className="ai-backdrop" aria-hidden="true">
        <svg
          className="ai-desktop-wave-svg"
          viewBox="0 0 1440 620"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="aiNavyWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#083B82" />
              <stop offset="55%" stopColor="#062D65" />
              <stop offset="100%" stopColor="#041F48" />
            </linearGradient>
            <linearGradient id="aiGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8863B" />
              <stop offset="45%" stopColor="#EBD094" />
              <stop offset="100%" stopColor="#C99A4E" />
            </linearGradient>
          </defs>
          {/* Soft deep navy dome behind doctor */}
          <path
            d="M0,185 C235,125 465,245 505,435 C525,525 565,585 695,620 L0,620 Z"
            fill="url(#aiNavyWave)"
          />
          {/* Subtle upper sky curve accent */}
          <path
            d="M0,130 C180,95 375,155 470,295 C385,180 190,135 0,165 Z"
            fill="rgba(59, 130, 246, 0.16)"
          />
          {/* Sweeping gold ribbon across the bottom */}
          <path
            d="M0,515 C195,580 510,602 985,578 C1175,568 1320,552 1440,536 L1440,552 C1315,572 1170,590 980,602 C505,626 190,606 0,535 Z"
            fill="url(#aiGoldRibbon)"
          />
          {/* Bottom deep navy floor sweep */}
          <path
            d="M0,532 C190,604 505,624 980,600 C1170,588 1315,570 1440,550 L1440,620 L0,620 Z"
            fill="#062C63"
          />
        </svg>

        {/* Subtle right-edge medical follicle & hexagon line art */}
        <svg
          className="ai-follicle-watermark"
          viewBox="0 0 260 320"
          fill="none"
        >
          <path
            d="M170 28 C145 92 140 155 152 212 C156 232 146 250 132 252 C118 250 112 232 118 208 C132 155 138 95 164 28"
            stroke="rgba(12, 78, 162, 0.24)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M218 88 C196 142 192 195 202 242 C205 258 196 272 184 274 C172 272 167 256 172 238 C185 192 190 142 212 88"
            stroke="rgba(12, 78, 162, 0.18)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <polygon
            points="160,118 188,134 188,166 160,182 132,166 132,134"
            stroke="rgba(12, 78, 162, 0.16)"
            strokeWidth="1.5"
          />
          <polygon
            points="188,166 216,182 216,214 188,230 160,214 160,182"
            stroke="rgba(12, 78, 162, 0.16)"
            strokeWidth="1.5"
          />
          <polygon
            points="132,166 160,182 160,214 132,230 104,214 104,182"
            stroke="rgba(12, 78, 162, 0.12)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="ai-containers">
        {/* Container 1: Transparent Photo Container (1st on Mobile, Left on Desktop) */}
        <div className="ai-container-card ai-photo-container">
          <div className="ai-mobile-wave-bg" aria-hidden="true">
            <svg viewBox="0 0 600 130" preserveAspectRatio="none">
              <path
                d="M0,45 C160,115 415,112 600,26 L600,130 L0,130 Z"
                fill="#073678"
              />
              <path
                d="M0,58 C165,122 420,118 600,42 L600,56 C420,130 165,132 0,72 Z"
                fill="#D9AC5F"
              />
              <path
                d="M0,74 C165,126 420,124 600,60 L600,130 L0,130 Z"
                fill="var(--ai-section-bg, #edf4fc)"
              />
            </svg>
          </div>

          <div className="ai-image-col">
            <img
              loading="lazy"
              decoding="async"
              width={680}
              height={1020}
              src={DrHumayun}
              alt="Dr. Humayun - Hair Restoration Expert"
            />
          </div>
        </div>

        {/* Container 2: Transparent Writing Container (2nd on Mobile, Right on Desktop) */}
        <div className="ai-container-card ai-writing-container">
          <div className="ai-text-col">
            <div className="ai-eyebrow">
              <span className="ai-eyebrow-line" aria-hidden="true" />
              <span>HAIR TRANSPLANT INSTITUTE</span>
              <span className="ai-eyebrow-line" aria-hidden="true" />
            </div>

            <h2 className="ai-heading">
              Hair Transplant
              <br />
              Institute
            </h2>

            <p className="ai-desc">
              With over 30 years of pioneering expertise in{' '}
              <Link to="/service/follicular-unit-extraction" className="ai-link">
                hair restoration
              </Link>
              , Dr. Humayun and the team at the Hair Transplant Institute provide truly world-class care. Dr. Humayun holds the elite distinction of being one of only 11 surgeons in the world accredited as a Mentor for fellowship in hair restoration by the International Society of Hair Restoration Surgery (ISHRS). Alongside this global recognition, our doctors are proudly affiliated with leading professional associations, including:
            </p>

            <ul className="ai-list">
              {CREDENTIALS.map((cred) => {
                const IconComp = cred.Icon;
                return (
                  <li key={cred.text} className="ai-cred-pill">
                    <span className="ai-cred-icon" aria-hidden="true">
                      <IconComp size={17} strokeWidth={2.2} />
                    </span>
                    <span className="ai-cred-label">{cred.text}</span>
                  </li>
                );
              })}
            </ul>

            <div className="ai-cta-banner">
              <span className="ai-cta-icon" aria-hidden="true">
                <CalendarCheck size={20} strokeWidth={2.1} />
              </span>
              <p className="ai-contact-text">
                To learn more or to schedule an appointment at HTI Islamabad{' '}
                <Link
                  to="/contact"
                  className="ai-banner-link"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  contact us online
                </Link>{' '}
                or call{' '}
                <a href="tel:+923215000242" className="ai-banner-link">
                  +92-321-5000242
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutInstitute;