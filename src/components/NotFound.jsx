import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => (
  <div
    style={{
      padding: 'clamp(48px, 8vw, 96px) 7%',
      textAlign: 'center',
      maxWidth: '640px',
      margin: '0 auto',
    }}
  >
    <h1 style={{ fontFamily: "'Playfair Display', serif", color: '#0C4EA2', marginBottom: '12px' }}>
      Page not found
    </h1>
    <p style={{ color: '#4b5563', marginBottom: '24px', lineHeight: 1.6 }}>
      The page you are looking for does not exist or has moved.
    </p>
    <Link
      to="/"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '12px 24px',
        minHeight: '44px',
        backgroundColor: '#0C4EA2',
        color: '#ffffff',
        borderRadius: '8px',
        textDecoration: 'none',
        fontWeight: 700,
        fontSize: '14px',
      }}
    >
      <ArrowLeft size={16} aria-hidden="true" />
      <span>Go to the homepage</span>
    </Link>
  </div>
);

export default NotFound;
