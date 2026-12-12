import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import './PageBackBar.css';

const PageBackBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const normalized = pathname.replace(/\/$/, '') || '/';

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
    <div className="page-back-bar" role="navigation" aria-label="Page navigation">
      <div className="page-back-bar-inner">
        <button
          type="button"
          className="page-back-btn"
          onClick={handleBack}
        >
          <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back</span>
        </button>

        <Link to="/" className="page-back-home-link">
          <Home size={14} strokeWidth={2.1} aria-hidden="true" />
          <span>Home</span>
        </Link>
      </div>
    </div>
  );
};

export default PageBackBar;
