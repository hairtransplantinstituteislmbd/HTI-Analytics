import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import './PatientDetails.css';

import { patientDetailsData } from '../patientDetailsData';


// =====================================
// Image Card
// =====================================

const ImageCard = ({ image, index, onClick }) => {

  return (
    <button
      type="button"
      className="gallery-card"
      onClick={() => onClick(index)}
      aria-label={`View ${image.title} (${image.label})`}
    >

      <div className="card-tag">
        {image.title}
      </div>

      <div className="single-image-container">

        <img
          src={image.src}
          alt={`${image.title} - ${image.label}`}
          width={680}
          height={680}
          loading={index < 4 ? 'eager' : 'lazy'}
          decoding="async"
        />

        <div className="image-label">
          {image.label}
        </div>

        <span className="zoom-badge" aria-hidden="true">
          <ZoomIn size={15} />
        </span>

      </div>

    </button>
  );
};


// =====================================
// MAIN PAGE
// =====================================

const PatientDetails = () => {

  const { patientId } = useParams();

  const patient = patientDetailsData[patientId];

  const [selectedIndex, setSelectedIndex] = useState(null);


  useEffect(() => {
    window.scrollTo(0, 0);
  }, [patientId]);

  const images = patient ? patient.images : [];

  useEffect(() => {
    if (selectedIndex === null || images.length === 0) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((current) =>
          current === null ? 0 : (current + 1) % images.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((current) =>
          current === null ? 0 : (current - 1 + images.length) % images.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, images.length]);


  // Patient not found
  if (!patient) {

    return (
      <div className="patient-details-page pd-not-found">

        <h1>Patient Not Found</h1>

        <Link to="/" className="back-btn">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

      </div>
    );
  }


  const openImage = (index) => {
    setSelectedIndex(index);
  };

  const closePopup = () => {
    setSelectedIndex(null);
  };

  const nextImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return 0;
      return (current + 1) % images.length;
    });
  };

  const previousImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return 0;
      return (current - 1 + images.length) % images.length;
    });
  };


  return (

    <div className="patient-details-page">

      {/* ===============================
          HEADER
      =============================== */}

      <div className="pd-header">

        <Link
          to="/gallery"
          className="back-btn"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>All Results Gallery</span>
        </Link>

        {patient.procedure && (
          <p className="pd-procedure-tag" style={{ marginTop: '16px', marginBottom: 0, fontSize: '12.5px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0C4EA2' }}>
            {patient.procedure}
          </p>
        )}

        <h1 className="pd-main-heading">
          {patient.title}
        </h1>


        <p className="pd-sub-heading">
          {patient.description}
        </p>

        <dl className="pd-meta-grid">
          <div className="pd-meta-card">
            <dt>Procedure</dt>
            <dd>
              {patient.procedureLink ? (
                <Link to={patient.procedureLink}>{patient.procedure}</Link>
              ) : (
                patient.procedure || 'Surgeon-Led Hair Restoration'
              )}
            </dd>
          </div>
          <div className="pd-meta-card">
            <dt>Graft Volume</dt>
            <dd>{patient.graftCount || 'Individualized Graft Plan'}</dd>
          </div>
          <div className="pd-meta-card">
            <dt>Target Zone</dt>
            <dd>{patient.targetZone || 'Hairline & Scalp Density'}</dd>
          </div>
          <div className="pd-meta-card">
            <dt>Surgical Team</dt>
            <dd>
              <Link to="/doctor/m-humayun-mohmand">Dr. M. Humayun Mohmand</Link>
              {' · '}
              <Link to="/doctor/dr-shahrukh">Dr. Shahrukh Mohmand</Link>
            </dd>
          </div>
        </dl>

      </div>


      {/* ===============================
          CLINICAL IMAGES
      =============================== */}

      <div className="gallery-grid pd-gallery-grid">

        {images.map((image, index) => (

          <ImageCard
            key={index}
            image={image}
            index={index}
            onClick={openImage}
          />

        ))}

      </div>

      {/* ===============================
          CLINICAL NOTES & NEXT STEPS
      =============================== */}

      <section className="pd-clinical-summary" aria-label="Clinical case overview">
        <h2>Clinical Case Summary &amp; Surgical Standards</h2>
        <p>
          {patient.clinicalNotes || patient.description} Every restoration procedure at Hair Transplant Institute Islamabad (Sector F-6/2) is planned and led directly by board-certified plastic and hair restoration surgeons rather than delegated to technicians.
        </p>
        <div className="pd-summary-links">
          <Link to={patient.procedureLink || '/services'} className="pd-summary-link primary">
            Explore {patient.procedure || 'Procedure Details'}
          </Link>
          <Link to="/doctors" className="pd-summary-link secondary">
            Meet Our Surgeons
          </Link>
          <Link to="/contact" className="pd-summary-link secondary">
            Book Assessment
          </Link>
        </div>
      </section>


      {/* ===============================
          FULL SCREEN POPUP
      =============================== */}

      {selectedIndex !== null && (

        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[selectedIndex].title}
          onClick={closePopup}
        >

          {/* CLOSE */}

          <button
            type="button"
            className="lightbox-close"
            onClick={closePopup}
            aria-label="Close image preview"
          >
            <X size={24} aria-hidden="true" />
          </button>


          {/* PREVIOUS */}

          <button
            type="button"
            className="lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>


          {/* IMAGE */}

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].title}
            />

            <div className="lightbox-info">

              <span>
                {images[selectedIndex].label}
              </span>

              <span>
                {selectedIndex + 1} / {images.length}
              </span>

            </div>

          </div>


          {/* NEXT */}

          <button
            type="button"
            className="lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>

        </div>

      )}

    </div>

  );
};

export default PatientDetails;