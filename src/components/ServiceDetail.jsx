import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { servicesData } from '../servicesData';
import './ServiceDetail.css';

const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData.find((s) => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="service-detail-page service-not-found">
        <div className="service-container" style={{ justifyContent: 'center', flexDirection: 'column' }}>
          <h2>Service Not Found</h2>
          <Link to="/" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="service-container">
        <div className="service-text">
          <h1 className="service-title">{service.title}</h1>
          <p className="service-desc">{service.fullDetails}</p>
          <Link to="/" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="service-img">
          <img loading="lazy" decoding="async" src={service.image} alt={service.title} />
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;