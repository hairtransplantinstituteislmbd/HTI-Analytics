import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Award, Stethoscope } from 'lucide-react';
import { doctors } from '../doctorsData';
import './DoctorDetail.css';

const DoctorDetail = () => {
  const { id } = useParams();
  const doc = doctors.find((d) => d.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!doc) {
    return (
      <div className="detail-page detail-not-found">
        <div className="detail-container">
          <h1>Doctor Not Found</h1>
          <Link to="/" className="back-btn">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        <div className="detail-top-nav">
          <Link to="/" className="back-btn">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* --- TOP SECTION: BIO --- */}
        <div className="top-section">
          <div className="text-content">
            <span className="detail-subtitle">{doc.title}</span>
            <h1 className="detail-title">{doc.name}</h1>

            <div className="info-block">
              <h3>
                <Stethoscope size={18} aria-hidden="true" />
                <span>My Journey</span>
              </h3>
              <p>{doc.journey}</p>
            </div>

            <div className="info-block">
              <h3>
                <Award size={18} aria-hidden="true" />
                <span>Education &amp; Expertise</span>
              </h3>
              <p>{doc.education}</p>
            </div>
          </div>
        </div>

        {/* --- BOTTOM SECTION: BEFORE & AFTER --- */}
        <div className="case-study-section">
          <h2 className="section-heading">Patient Success Story</h2>
          <p className="case-desc">{doc.caseStudy}</p>

          <div className="before-after-grid">
            <div className="ba-card">
              <span className="ba-label">BEFORE</span>
              <img
                loading="lazy"
                decoding="async"
                src={doc.beforeImage}
                alt={`Patient before hair transplant, ${doc.name.trim()}`}
              />
            </div>

            <div className="ba-card">
              <span className="ba-label">AFTER</span>
              <img
                loading="lazy"
                decoding="async"
                src={doc.afterImage}
                alt={`Patient after hair transplant, ${doc.name.trim()}`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetail;