import React, { useState, useEffect } from 'react';
import './Navbar.css';
import MenuOverlay from './MenuOverlay';
import logo from '../Images/newnavbarlogo.webp';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from './ThemeContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/fellowship', label: 'Fellowship' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/videos', label: 'Video' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

const THEME_OPTIONS = [
  { id: 'light', label: 'Light theme', Icon: Sun },
  { id: 'dark', label: 'Aesthetic dark theme', Icon: Moon },
  { id: 'champagne', label: 'Warm silk theme', Icon: Sparkles },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();
  const normalizedPath = pathname.replace(/\/$/, '') || '/';

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }, 0);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isNavActive = (itemTo) => {
    if (itemTo === '/') return normalizedPath === '/';
    if (itemTo === '/gallery') {
      return normalizedPath === '/gallery' || normalizedPath.startsWith('/patient-details');
    }
    return normalizedPath === itemTo;
  };

  const renderThemeChips = () => (
    <div className="header-theme-switcher" role="group" aria-label="Select color theme">
      {THEME_OPTIONS.map(({ id, label, Icon }) => {
        const active = theme === id;
        return (
          <button
            key={id}
            type="button"
            className={`theme-chip-btn theme-${id} ${active ? 'active' : ''}`}
            onClick={() => setTheme(id)}
            aria-label={label}
            aria-pressed={active}
            title={label}
          >
            <Icon size={14} strokeWidth={2.15} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* LEFT: BRAND LOGO */}
        <Link
          to="/"
          className="logo-container"
          onClick={handleLinkClick}
        >
          <img
            src={logo}
            alt="HTI Logo"
            className="nav-logo-img"
          />
        </Link>

        {/* CENTER: FLOATING PILL TRAY NAVIGATION (DESKTOP & TABLET LANDSCAPE) */}
        <nav className="nav-pill-tray" aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={handleLinkClick}
                    className={`nav-pill-link ${active ? 'active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* RIGHT: THEME SWITCHER + FLOATING CTA + MENU */}
        <div className="nav-right-actions">
          {renderThemeChips()}

          <a
            href="https://wa.me/923215000242"
            target="_blank"
            rel="noopener noreferrer"
            className="lets-talk-btn"
            aria-label="Get consultation on WhatsApp +92 321 5000242"
            title="+92(321)5000242"
          >
            <span>Get Consultation</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>

          <button
            type="button"
            className={`menu-btn ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? (
              <X size={17} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Menu size={17} strokeWidth={2.2} aria-hidden="true" />
            )}
            <span>{isMenuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>

        {/* MOBILE / TABLET PORTRAIT ACTIONS: COMPACT 3-THEME SWITCHER + MENU */}
        <div className="mobile-nav-actions">
          {renderThemeChips()}

          <button
            type="button"
            className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            <span>{isMenuOpen ? 'CLOSE' : 'MENU'}</span>
            {isMenuOpen ? (
              <X size={17} strokeWidth={2.3} aria-hidden="true" />
            ) : (
              <Menu size={17} strokeWidth={2.3} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={handleLinkClick}
      />
    </>
  );
};

export default Navbar;
