import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './PageBackBar.css';

const PageBackBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const normalized = pathname.replace(/\/$/, '') || '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (normalized === '/') {
    return null;
  }

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <button
      type="button"
      className={`page-back-btn ${scrolled ? 'scrolled' : ''}`}
      onClick={handleBack}
      aria-label="Go back"
      title="Go back"
    >
      <ArrowLeft size={12} strokeWidth={2.4} aria-hidden="true" />
      <span>Back</span>
    </button>
  );
};

export default PageBackBar;
