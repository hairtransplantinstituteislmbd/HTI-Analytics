import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, ChevronRight, PlayCircle } from 'lucide-react';
import { doctors } from '../doctorsData';
import './DoctorDetail.css';
import './DoctorsPage.css';

const DoctorsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="drp-page drd-page">
      <div className="drp-container">
        <header className="drd-header">
          <div className="drd-header-copy">
            <div className="drd-header-meta">
              <nav className="drp-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">Doctors</span>
              </nav>
              <span className="drd-dot" aria-hidden="true">·</span>
              <span className="drp-eyebrow drd-inline-eyebrow">Surgeon-Led Practice · Islamabad &amp; Peshawar</span>
            </div>
            <h1 className="drd-title">Doctors at Hair Transplant Institute</h1>
            <p className="drd-lead">
              Planned and performed by board-certified Plastic &amp; Hair Restoration Surgeons—not technicians.
            </p>
          </div>

          <Link to="/contact" className="drp-btn drp-btn-primary drd-header-cta">
            <CalendarCheck size={15} aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
        </header>

        <section className="drd-grid" aria-label="Surgical doctors directory">
          {doctors.map((doc) => {
            const fullName = doc.fullName || doc.name.trim();
            return (
              <article key={doc.id} className="drd-card">
                <div className="drd-card-stage">
                  <div className="drp-portrait-glow" aria-hidden="true" />
                  <img
                    src={doc.image}
                    width={680}
                    height={1020}
                    alt={`${fullName}, ${doc.title} at Hair Transplant Institute Islamabad`}
                    className="drp-portrait-img"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="drd-card-body">
                  <span className="drp-milestone-period">{doc.title}</span>
                  <h2 className="drd-card-name">{fullName}</h2>
                  <p className="drd-card-creds">{doc.credentials}</p>
                  <p className="drd-card-summary">{doc.heroSummary}</p>

                  {doc.quickFacts?.length > 0 && (
                    <dl className="drd-facts">
                      {doc.quickFacts.slice(0, 2).map((fact) => (
                        <div key={fact.label} className="drd-fact-row">
                          <dt>{fact.label}</dt>
                          <dd>{fact.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="drd-card-actions">
                    <Link to={`/doctor/${doc.id}`} className="drp-btn drp-btn-primary">
                      <span>View Doctor Profile</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link to={`/doctor/${doc.id}#videos`} className="drp-btn drp-btn-secondary">
                      <PlayCircle size={15} aria-hidden="true" />
                      <span>Surgeon Videos</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="drd-cta-strip" aria-label="Schedule consultation">
          <div>
            <h2>Surgeon-Led Assessment &amp; Planning</h2>
            <p>
              Meet our doctors in Islamabad or send photos for an individualized graft count, hairline design plan, and treatment recommendation.
            </p>
          </div>
          <Link to="/contact" className="drp-btn drp-btn-primary">
            <CalendarCheck size={16} aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
        </section>
      </div>
    </div>
  );
};

export default DoctorsPage;
