import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import './Navbar.css';
import logo from '../Images/opt/newnavbarlogo.webp';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  Sparkles,
  ChevronDown,
  ChevronRight,
  UserCog,
  ShieldCheck,
} from 'lucide-react';
import { useTheme } from './ThemeContext';
import { useAuth } from './AuthContext';
import { servicesData } from '../servicesData';

const MenuOverlay = lazy(() => import('./MenuOverlay'));

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/services', label: 'Services', hasDropdown: true },
  { to: '/fellowship', label: 'Fellowship' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/videos', label: 'Videos' },
  { to: '/blog', label: 'Blog' },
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
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();
  const { isAdmin } = useAuth();
  const normalizedPath = pathname.replace(/\/$/, '') || '/';
  const isAdminRoute = normalizedPath.startsWith('/admin');

  const toggleMenu = () => {
    setServicesDropdownOpen(false);
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  const handleServiceDropClick = () => {
    setIsMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const isNavActive = (itemTo) => {
    if (itemTo === '/') return normalizedPath === '/';
    if (itemTo === '/doctors') {
      return normalizedPath === '/doctors' || normalizedPath.startsWith('/doctor/');
    }
    if (itemTo === '/services') {
      return normalizedPath === '/services' || normalizedPath.startsWith('/service/');
    }
    if (itemTo === '/gallery') {
      return normalizedPath === '/gallery' || normalizedPath.startsWith('/patient-details');
    }
    if (itemTo === '/blog') {
      return normalizedPath === '/blog' || normalizedPath.startsWith('/blog/');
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

  const coreSurgicalServices = servicesData.slice(0, 3);
  const additionalServices = servicesData.slice(3);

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
            width={223}
            height={62}
            className="nav-logo-img"
          />
        </Link>

        {/* CENTER: FLOATING PILL TRAY NAVIGATION (DESKTOP & TABLET LANDSCAPE) */}
        <nav className="nav-pill-tray" aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);

              if (item.hasDropdown) {
                return (
                  <li
                    key={item.to}
                    ref={dropdownRef}
                    className={`nav-services-dropdown-wrap ${servicesDropdownOpen ? 'open' : ''}`}
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <div className={`nav-services-trigger-group ${active ? 'active' : ''}`}>
                      <Link
                        to="/services"
                        onClick={handleLinkClick}
                        className={`nav-pill-link ${active ? 'active' : ''}`}
                        aria-current={active ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="nav-dropdown-caret-btn"
                        aria-expanded={servicesDropdownOpen}
                        aria-label="Select FUT, FUE, or hair restoration service"
                        onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      >
                        <ChevronDown size={14} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                    </div>

                    {servicesDropdownOpen && (
                      <div className="nav-services-dropdown" role="menu" aria-label="Hair restoration services">
                        <div className="nav-dropdown-header-row">
                          <Link
                            to="/services"
                            onClick={handleLinkClick}
                            className="nav-dropdown-hub-link"
                            role="menuitem"
                          >
                            <span>All FUT / FUE Services &amp; Search</span>
                            <ChevronRight size={15} aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="nav-dropdown-section-label">FUT &amp; FUE Core</div>
                        <ul className="nav-dropdown-list primary">
                          {coreSurgicalServices.map((s) => (
                            <li key={s.id}>
                              <Link
                                to={`/services#${s.id}`}
                                onClick={handleServiceDropClick}
                                className="nav-dropdown-item"
                                role="menuitem"
                              >
                                <span className="nav-drop-code">{s.shortLabel}</span>
                                <span className="nav-drop-title">{s.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>

                        <div className="nav-dropdown-section-label">Specialized &amp; Regenerative</div>
                        <ul className="nav-dropdown-list secondary">
                          {additionalServices.map((s) => (
                            <li key={s.id}>
                              <Link
                                to={`/services#${s.id}`}
                                onClick={handleServiceDropClick}
                                className="nav-dropdown-item compact"
                                role="menuitem"
                              >
                                <span>{s.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              }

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

          <Link
            to="/contact"
            onClick={() => {
              if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
                window.gtag('event', 'get_consultation_click', {
                  link_location: 'navbar',
                  destination_path: '/contact',
                  source_page: normalizedPath,
                });
              }
              handleLinkClick();
            }}
            className="lets-talk-btn"
            aria-label="Open consultation request form"
          >
            <span>Get Consultation</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </Link>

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

          <Link
            to="/admin/blog"
            onClick={handleLinkClick}
            className={`nav-admin-btn ${isAdmin ? 'signed-in' : ''} ${isAdminRoute ? 'active' : ''}`}
            aria-label={isAdmin ? 'Open Blog Admin Studio' : 'Admin Login'}
            title={isAdmin ? 'Admin Blog Studio' : 'Admin Login'}
          >
            {isAdmin ? (
              <ShieldCheck size={16} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <UserCog size={16} strokeWidth={2.2} aria-hidden="true" />
            )}
            <span className="nav-admin-label">{isAdmin ? 'Admin' : 'Login'}</span>
          </Link>
        </div>

        {/* MOBILE / TABLET PORTRAIT ACTIONS: COMPACT 3-THEME SWITCHER + MENU + ADMIN */}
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

          <Link
            to="/admin/blog"
            onClick={handleLinkClick}
            className={`mobile-admin-btn ${isAdmin ? 'signed-in' : ''} ${isAdminRoute ? 'active' : ''}`}
            aria-label={isAdmin ? 'Open Blog Admin Studio' : 'Admin Login'}
            title={isAdmin ? 'Admin Blog Studio' : 'Admin Login'}
          >
            {isAdmin ? (
              <ShieldCheck size={15} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <UserCog size={15} strokeWidth={2.2} aria-hidden="true" />
            )}
          </Link>
        </div>
      </header>

      {isMenuOpen && (
        <Suspense fallback={null}>
          <MenuOverlay
            isOpen={isMenuOpen}
            onClose={handleLinkClick}
            onServiceJump={handleServiceDropClick}
          />
        </Suspense>
      )}
    </>
  );
};

export default Navbar;
