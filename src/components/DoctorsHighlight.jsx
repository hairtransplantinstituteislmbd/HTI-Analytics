// src/components/DoctorsHighlight.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { doctors } from '../doctorsData';
import './DoctorsHighlight.css';

const DoctorsHighlight = () => {
  return (
    <div className="doctors-wrapper">
      {doctors.map((doc) => (
        <article key={doc.id} className="dr-section">
          <div className="dr-containers">
            {/* Container 1: Transparent Writing Container */}
            <div className="dr-container-card dr-writing-container">
              <div className="dr-text-col">
                <h2 className="dr-name">
                  Meet {doc.name}
                </h2>

                <h4 className="dr-title">
                  {doc.title}
                </h4>

                <p className="dr-desc">
                  {doc.shortBio}
                </p>

                <Link
                  to={`/doctor/${doc.id}`}
                  className="dr-btn"
                >
                  <span>VIEW PROFILE</span>
                  <ArrowRight size={15} strokeWidth={2.3} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Container 2: Transparent Photo Container */}
            <div className="dr-container-card dr-photo-container">
              <div className="dr-img-col">
                <img
                  loading="lazy"
                  decoding="async"
                  src={doc.image}
                  alt={`${doc.name.trim()}, ${doc.title}`}
                  className="dr-img"
                />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default DoctorsHighlight;