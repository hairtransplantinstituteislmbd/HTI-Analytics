import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Images, PlayCircle, CalendarCheck } from 'lucide-react';
import './MobileAppBar.css';

const MobileAppBar = () => {
  const { pathname } = useLocation();
  const normalized = pathname.replace(/\/$/, '') || '/';

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="mobile-app-bar" aria-label="Mobile quick navigation">
      <Link
        to="/"
        className={`mobile-app-tab ${normalized === '/' ? 'active' : ''}`}
        onClick={scrollTop}
      >
        <Home size={20} strokeWidth={2.1} aria-hidden="true" />
        <span>Home</span>
      </Link>

      <Link
        to="/gallery"
        className={`mobile-app-tab ${normalized === '/gallery' || normalized.startsWith('/patient-details') ? 'active' : ''}`}
        onClick={scrollTop}
      >
        <Images size={20} strokeWidth={2.1} aria-hidden="true" />
        <span>Gallery</span>
      </Link>

      <Link
        to="/fellowship"
        className={`mobile-app-tab ishrs-center-tab ${normalized === '/fellowship' ? 'active' : ''}`}
        onClick={scrollTop}
        aria-label="ISHRS Fellowship"
      >
        <span className="ishrs-logo-badge">
          <img
            src="/assets/ishrs-emblem-sm.webp"
            alt=""
            width={30}
            height={30}
            loading="lazy"
            decoding="async"
            className="ishrs-tab-logo"
            aria-hidden="true"
          />
        </span>
        <span>ISHRS Fellowship</span>
      </Link>

      <Link
        to="/videos"
        className={`mobile-app-tab ${normalized === '/videos' ? 'active' : ''}`}
        onClick={scrollTop}
      >
        <PlayCircle size={20} strokeWidth={2.1} aria-hidden="true" />
        <span>Videos</span>
      </Link>

      <Link
        to="/contact"
        className={`mobile-app-tab ${normalized === '/contact' ? 'active' : ''}`}
        onClick={scrollTop}
      >
        <CalendarCheck size={20} strokeWidth={2.1} aria-hidden="true" />
        <span>Consult</span>
      </Link>
    </nav>
  );
};

export default MobileAppBar;
