import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Images, LayoutGrid } from 'lucide-react';
import { servicesData, getRelatedResultsForService } from '../servicesData';
import './ServiceDetail.css';

const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData.find((s) => s.id === id);
  const relatedResults = service ? getRelatedResultsForService(service.id) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="service-detail-page service-not-found">
        <div className="service-container" style={{ justifyContent: 'center', flexDirection: 'column' }}>
          <h2>Service Not Found</h2>
          <Link to="/services" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>View All Services (FUT &amp; FUE)</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="service-container">
        <div className="service-text">
          <span className="service-detail-kicker">{service.category}</span>
          <h1 className="service-title">{service.title}</h1>
          <p className="service-desc">{service.fullDetails}</p>

          {service.highlights && service.highlights.length > 0 && (
            <dl className="service-detail-specs">
              {service.highlights.map((item) => (
                <div key={item.label} className="service-detail-spec">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="service-detail-actions">
            <Link to="/services" className="back-link">
              <LayoutGrid size={16} aria-hidden="true" />
              <span>All FUT / FUE Services</span>
            </Link>
            <Link to="/" className="back-link secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        <div className="service-img">
          <img
            loading="eager"
            decoding="async"
            src={service.image}
            alt={service.title}
            width={800}
            height={600}
          />
        </div>
      </div>

      {(service.idealCandidate || service.procedureOverview || service.recoveryNotes) && (
        <section className="service-clinical-overview" aria-label={`Clinical guide for ${service.title}`}>
          <div className="service-clinical-grid">
            {service.idealCandidate && (
              <article className="service-clinical-card">
                <h2>Who Is a Candidate?</h2>
                <p>{service.idealCandidate}</p>
              </article>
            )}
            {service.procedureOverview && (
              <article className="service-clinical-card">
                <h2>How the Procedure Works</h2>
                <p>{service.procedureOverview}</p>
              </article>
            )}
            {service.recoveryNotes && (
              <article className="service-clinical-card">
                <h2>Recovery &amp; Follow-Up</h2>
                <p>{service.recoveryNotes}</p>
              </article>
            )}
          </div>

          <div className="service-clinical-links">
            <Link to="/hair-transplant-cost-pakistan" className="service-inline-link">
              <span>Hair Transplant Cost in Islamabad</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/doctors" className="service-inline-link">
              <span>Meet Our Surgeons</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="service-inline-link">
              <span>Book an Evaluation</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {relatedResults.length > 0 && (
        <section className="service-detail-results" aria-label="Related patient results">
          <div className="service-detail-results-header">
            <h2>Verified Before &amp; After Results for {service.shortLabel}</h2>
            <Link to="/gallery" className="service-gallery-jump">
              <Images size={15} aria-hidden="true" />
              <span>Full Results Gallery</span>
            </Link>
          </div>

          <div className="service-detail-results-grid">
            {relatedResults.map((item) => (
              <Link key={item.id} to={item.detailLink} className="service-result-tile">
                <div className="service-result-pair">
                  <img
                    src={item.before}
                    alt={`${item.patientName} before`}
                    width={560}
                    height={560}
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    src={item.after}
                    alt={`${item.patientName} after`}
                    width={560}
                    height={560}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-result-copy">
                  <span className="service-result-meta">
                    {item.procedureTag} · {item.graftCount}
                  </span>
                  <h3>{item.patientName} — {item.title}</h3>
                  <span className="service-result-cta">
                    <span>See Full Case</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ServiceDetail;