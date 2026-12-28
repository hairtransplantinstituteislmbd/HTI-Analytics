// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* --- TOP SECTION: RATE, REVIEW & EXPLORE --- */}
      <div className="footer-top">
        {/* Top ambient layered corner waves */}
        <svg
          className="footer-wave footer-wave-top"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="footer-wave-soft"
            d="M0,0 L430,0 C315,58 195,112 72,148 C40,156 16,160 0,160 Z"
          />
          <path
            className="footer-wave-sky"
            d="M0,0 L255,0 C180,44 102,88 0,122 Z"
          />
          <path
            className="footer-wave-mid"
            d="M0,0 L145,0 C95,30 48,58 0,80 Z"
          />
          <path
            className="footer-wave-soft"
            d="M1115,0 L1440,0 L1440,138 C1345,98 1242,48 1115,0 Z"
          />
          <path
            className="footer-wave-sky"
            d="M1265,0 L1440,0 L1440,94 C1380,62 1320,30 1265,0 Z"
          />
        </svg>

        {/* Bottom full-width royal-blue wave divider */}
        <svg
          className="footer-wave footer-wave-bottom"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="footer-wave-soft"
            d="M0,26 C280,92 590,94 900,56 C1130,28 1315,12 1440,26 L1440,110 L0,110 Z"
          />
          <path
            className="footer-wave-mid"
            d="M0,48 C300,104 610,98 920,62 C1145,36 1320,24 1440,44 L1440,110 L0,110 Z"
          />
          <path
            className="footer-wave-deep"
            d="M0,66 C320,108 650,98 960,64 C1175,40 1335,34 1440,56 L1440,110 L0,110 Z"
          />
        </svg>

        <div className="footer-top-inner">
          <div className="footer-heading-row">
            <span
              className="footer-heading-line footer-heading-line-left"
              aria-hidden="true"
            />
            <h2 className="footer-heading">Rate, Review &amp; Explore</h2>
            <span
              className="footer-heading-line footer-heading-line-right"
              aria-hidden="true"
            />
          </div>

          <p className="footer-subtitle">
            Stay connected, read reviews and explore our latest updates
          </p>

          <div className="social-pills">
            {/* Google Pill */}
            <a
              href="https://www.google.com/search?q=Hair+Transplant+Institute&stick=H4sIAAAAAAAA_-NgU1I1qDC2SElLSjM2NDQzTbRIMTG1MqiwMEo2tzQwMTS0TEkzN0lOW8Qq6ZGYWaQQUpSYV1yQk5hXouCZV1ySWVJakgoAovEb7UUAAAA&hl=en&mat=CRD-i3Cv7_glElcBTVDHnjfd-FagZPRBTV7rKC2ZawSqYiYiWgClqzevK0Flj28ZkI_RvZGBjtC52Ha7aVdtEEy_awCwfoBd2NIBGvu6U7aNR2H6qQ4NXQs1aHxTuXXl_UQ&authuser=0"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Review us on Google"
            >
              <span className="social-pill-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <path
                    fill="#4285F4"
                    d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.3A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.3V6.6H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.4l4.01-3.1z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4.01 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
                  />
                </svg>
              </span>
              <span className="social-pill-label">
                <span>Review us</span>
                <span>on Google</span>
              </span>
              <ArrowUpRight size={19} className="social-pill-arrow" aria-hidden="true" />
            </a>

            {/* Facebook Pill */}
            <a
              href="https://www.facebook.com/share/1DW293eYgJ/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Follow us on Facebook"
            >
              <span className="social-pill-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path
                    fill="#FFFFFF"
                    d="M15.65 15.5l.52-3.4h-3.26V9.9c0-.93.46-1.84 1.92-1.84h1.49V5.17s-1.35-.23-2.64-.23c-2.7 0-4.46 1.64-4.46 4.6v2.56H6.24v3.4h2.98v8.22a12.1 12.1 0 0 0 3.69 0V15.5h2.74z"
                  />
                </svg>
              </span>
              <span className="social-pill-label">
                <span>Follow us</span>
                <span>on Facebook</span>
              </span>
              <ArrowUpRight size={19} className="social-pill-arrow" aria-hidden="true" />
            </a>

            {/* Instagram Pill */}
            <a
              href="https://www.instagram.com/hairtransplantinstitute?igsh=MWF2NHVwNDBsbDlhYg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Follow us on Instagram"
            >
              <span className="social-pill-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <defs>
                    <linearGradient id="hti-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="32%" stopColor="#DD2A7B" />
                      <stop offset="68%" stopColor="#8134AF" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <rect width="24" height="24" rx="6.5" fill="url(#hti-ig-grad)" />
                  <rect
                    x="4.5"
                    y="4.5"
                    width="15"
                    height="15"
                    rx="4.2"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.9"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.5"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.9"
                  />
                  <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="social-pill-label">
                <span>Follow us</span>
                <span>on Instagram</span>
              </span>
              <ArrowUpRight size={19} className="social-pill-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION: DISCLAIMER, COPYRIGHT & LINKS --- */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-disclaimer-row">
            <span
              className="footer-disclaimer-line footer-disclaimer-line-left"
              aria-hidden="true"
            />
            <p className="disclaimer">
              *Disclaimer: results are not guaranteed, may not be permanent, and can vary per
              individual.
            </p>
            <span
              className="footer-disclaimer-line footer-disclaimer-line-right"
              aria-hidden="true"
            />
          </div>

          <p className="copyright">
            © 2001 – 2026 Hair Transplant Institute (HTI) | Forever Website® 1.0 | Designed &amp;
            Developed by{' '}
            <a
              href="http://thesolusoftic.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-credit-link"
            >
              The Solu Softic
            </a>
          </p>

          <nav className="footer-nav" aria-label="Footer navigation">
            <Link to="/doctors" className="footer-link">
              Doctors
            </Link>
            <span className="footer-nav-sep" aria-hidden="true">
              |
            </span>
            <Link to="/blog" className="footer-link">
              Blog
            </Link>
            <span className="footer-nav-sep" aria-hidden="true">
              |
            </span>
            <Link to="/hair-transplant-cost-pakistan" className="footer-link">
              Hair Transplant Cost
            </Link>
            <span className="footer-nav-sep" aria-hidden="true">
              |
            </span>
            <Link to="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
            <span className="footer-nav-sep" aria-hidden="true">
              |
            </span>
            <Link to="/about-us" className="footer-link">
              About Us
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;