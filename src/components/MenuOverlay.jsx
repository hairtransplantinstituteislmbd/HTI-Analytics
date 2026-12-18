import React, { useState } from 'react';
import './MenuOverlay.css';
import { Link } from 'react-router-dom';
import { servicesData } from '../servicesData';
import { doctors } from '../doctorsData';
import {
  Compass,
  UserCheck,
  Stethoscope,
  ChevronRight,
  Phone,
  MapPin,
  LayoutGrid,
} from 'lucide-react';

import Menutop1 from '../Images/opt/Menutop1.webp';
import Menutop2 from '../Images/opt/Menutop2.webp';
import Menutop3 from '../Images/opt/Menutop3.webp';

const img1 = Menutop1;
const img2 = Menutop2;
const img3 = Menutop3;

const MenuOverlay = ({ isOpen, onClose, onServiceJump }) => {
  const [showServicesOnly, setShowServicesOnly] = useState(false);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setShowServicesOnly(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation menu">
      <div className="menu-scroll-wrapper">
        {/* Mobile App Quick Action Strip */}
        <div className="menu-mobile-quick-bar">
          <a href="tel:+92518441444" className="quick-action-tile">
            <Phone size={17} aria-hidden="true" />
            <span>Call Clinic</span>
          </a>
          <a
            href="https://wa.me/923215000242"
            target="_blank"
            rel="noopener noreferrer"
            className="quick-action-tile whatsapp"
          >
            <img
              src="/assets/whatsapp-icon-sm.webp"
              alt=""
              width={20}
              height={20}
              className="quick-wa-icon"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>
          <Link to="/location" onClick={onClose} className="quick-action-tile">
            <MapPin size={17} aria-hidden="true" />
            <span>Directions</span>
          </Link>
        </div>

        <div className={`menu-content ${showServicesOnly ? 'services-only' : ''}`}>
          {/* COLUMN 1 — MAIN NAVIGATION */}
          {!showServicesOnly && (
            <div className="menu-column main-navigation-column">
              <div className="menu-image-container">
                <img loading="lazy" decoding="async" width={640} height={426} src={img3} alt="Main Navigation" />
              </div>

              <h2 className="menu-header">
                <Compass size={19} aria-hidden="true" />
                <span>Main Navigation</span>
              </h2>

              <ul className="menu-list">
                <li>
                  <Link to="/" onClick={onClose}>
                    <span>Home</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/doctors" onClick={onClose}>
                    <span>Doctors</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/services" onClick={onClose}>
                    <span>Services (FUT &amp; FUE)</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/fellowship" onClick={onClose}>
                    <span>Fellowship</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" onClick={onClose}>
                    <span>Gallery</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/videos" onClick={onClose}>
                    <span>Videos</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/blog" onClick={onClose}>
                    <span>Blog</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/location" onClick={onClose}>
                    <span>Location</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onClick={onClose}>
                    <span>Contact</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/hair-transplant-cost-pakistan" onClick={onClose}>
                    <span>Hair Transplant Cost</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <a
                    href="https://wa.me/923215000242"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>WhatsApp</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          )}

          {/* COLUMN 2 — ABOUT US */}
          {!showServicesOnly && (
            <div className="menu-column">
              <div className="menu-image-container">
                <img loading="lazy" decoding="async" width={640} height={426} src={img1} alt="About Us" />
              </div>

              <h2 className="menu-header">
                <UserCheck size={19} aria-hidden="true" />
                <span>About Us</span>
              </h2>

              <ul className="menu-list">
                <li>
                  <Link to="/doctors" onClick={onClose}>
                    <span>All Doctors</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                {doctors.map((doc) => (
                  <li key={doc.id}>
                    <Link to={`/doctor/${doc.id}`} onClick={onClose}>
                      <span>{doc.name}</span>
                      <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                    </Link>
                  </li>
                ))}

                <li>
                  <Link to="/location" onClick={onClose}>
                    <span>HTI Office Location</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/about-us" onClick={onClose}>
                    <span>About Our Institute</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* COLUMN 3 — HAIR RESTORATION */}
          <div className="menu-column">
            {!showServicesOnly && (
              <div className="menu-image-container">
                <img loading="lazy" decoding="async" width={640} height={426} src={img2} alt="Hair Restoration" />
              </div>
            )}

            <h2 className="menu-header">
              <Stethoscope size={19} aria-hidden="true" />
              <span>Hair Restoration</span>
            </h2>

            <ul className="menu-list">
              <li>
                <Link to="/services" onClick={onClose}>
                  <span>All Services (FUT &amp; FUE Hub)</span>
                  <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                </Link>
              </li>
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    onClick={onServiceJump || onClose}
                  >
                    <span>{service.title}</span>
                    <ChevronRight size={16} className="menu-chevron" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* VIEW ALL SERVICES */}
        {!showServicesOnly && (
          <div className="menu-footer">
            <button
              type="button"
              className="view-all-services"
              onClick={() => setShowServicesOnly(true)}
            >
              <LayoutGrid size={18} aria-hidden="true" />
              <span>VIEW ALL SERVICES</span>
            </button>
          </div>
        )}

        {showServicesOnly && (
          <div className="menu-footer">
            <button
              type="button"
              className="view-all-services"
              onClick={() => setShowServicesOnly(false)}
            >
              <span>BACK TO FULL MENU</span>
            </button>
          </div>
        )}

        <div className="menu-bottom-decoration"></div>
      </div>

      <div className="menu-bottom-fade"></div>
    </div>
  );
};

export default MenuOverlay;
