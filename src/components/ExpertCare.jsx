import React, { useState, useRef } from 'react';
import './ExpertCare.css';
import { Link } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';

const ExpertCare = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === undefined) return;

    const x = clientX - rect.left;
    const width = rect.width;

    let percent = (x / width) * 100;
    percent = Math.max(0, Math.min(100, percent));

    setSliderPosition(percent);
  };

  const imgBefore = "https://einstein-clients.imgix.net/3094/482385/original_before-Hair-Loss-Surgery-2249-Frontal-Midscalp-Restoration.jpg?1750452083=&auto=format&fit=max&auto=format&w=540&h=420";
  const imgAfter = "https://einstein-clients.imgix.net/3094/482384/original_after-Hair-Loss-Surgery-2249-Frontal-Midscalp-Restoration.jpg?1750452083=&auto=format&fit=max&auto=format&w=540&h=420";

  return (
    <div className="expert-section">
      <div className="expert-container">
        {/* --- LEFT COLUMN: Images & Review --- */}
        <div className="expert-left">
          <div
            className="expert-slider-container"
            ref={containerRef}
            onMouseMove={handleMove}
            onTouchMove={handleMove}
            onClick={handleMove}
          >
            <img loading="lazy" decoding="async" width={540} height={420} src={imgAfter} alt="After hair transplant" className="img-base" />
            <span className="slider-label label-after">After</span>

            <div className="img-overlay" style={{ width: `${sliderPosition}%` }}>
              <img loading="lazy" decoding="async" width={540} height={420} src={imgBefore} alt="Before hair transplant" />
              <span className="slider-label label-before">Before</span>
            </div>

            <div className="slider-handle" style={{ left: `${sliderPosition}%` }}>
              <div className="handle-line"></div>
              <div className="handle-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18-6-6 6-6" /><path d="m15 6 6 6-6 6" /></svg>
              </div>
            </div>
          </div>

          <p className="ba-caption">
            Our advanced hair restoration solutions can give you natural-looking results.
          </p>

          <div className="testimonial-block">
            <p className="quote-text">
              “I give the highest marks possible to Dr. Humayun and his staff. The surgery I received was an FUE hair restoration... My experience at the Hair Transplant Institute Clinic was A+++, and I would highly recommend this clinic to anyone. Thank you.”
            </p>
            <p className="quote-author">
              — <strong>Ahmed Raza</strong>, <span className="green-text">★★★★★</span>
            </p>
          </div>
        </div>

        {/* --- RIGHT COLUMN: Content & Buttons --- */}
        <div className="expert-right">
          <h2 className="expert-heading">Expert Care with Convenient Payment Options</h2>

          <p className="expert-desc">
            Dr. Humayun and Dr. Shahrukh provide advanced hair restoration care to patients from around the world. Their expertise includes <Link to="/service/linear-strip-excision-fut" className="green-text underline expert-service-link">Follicular Unit Transplant (FUT)</Link> and <Link to="/service/follicular-unit-extraction" className="green-text underline expert-service-link">Follicular Unit Extraction (FUE)</Link>, a precise technique that transplants small groups of follicles.
          </p>

          <p className="expert-desc">
            At the Hair Transplant Institute Islamabad, we want our services to be accessible and affordable, which is why we make paying for treatment easy. We accept all major credit cards including Visa, Mastercard + online bank transfer.
          </p>

          <div className="expert-buttons">
            <Link to="/contact" className="btn-teal btn-call" onClick={() => window.scrollTo(0, 0)}>
              <PhoneCall size={18} aria-hidden="true" />
              <span>CALL OUR OFFICE</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertCare;