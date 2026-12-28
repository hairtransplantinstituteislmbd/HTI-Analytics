import React, { useState, useRef, useEffect } from 'react';
import './ExpertCare.css';
import { Link } from 'react-router-dom';
import { PhoneCall, ArrowRight } from 'lucide-react';

const ExpertCare = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === undefined) return;

    const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPosition(percent);
    });
  };

  const imgBefore = 'https://einstein-clients.imgix.net/3094/482385/original_before-Hair-Loss-Surgery-2249-Frontal-Midscalp-Restoration.jpg?1750452083=&auto=format&fit=max&auto=format&w=540&h=420';
  const imgAfter = 'https://einstein-clients.imgix.net/3094/482384/original_after-Hair-Loss-Surgery-2249-Frontal-Midscalp-Restoration.jpg?1750452083=&auto=format&fit=max&auto=format&w=540&h=420';

  return (
    <section className="expert-section" aria-label="Expert Care with Convenient Payment Options">
      {/* Ambient top-left & top-right waves */}
      <svg
        className="expert-wave expert-wave-top"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,104 C200,32 390,10 560,0 L0,0 Z"
          className="expert-wave-soft"
        />
        <path
          d="M0,62 C130,18 250,8 370,0 L0,0 Z"
          className="expert-wave-mid"
        />
        <path
          d="M1440,86 C1280,58 1110,24 960,0 L1440,0 Z"
          className="expert-wave-soft"
        />
      </svg>

      {/* Layered bottom blue wave edge matching mockup */}
      <svg
        className="expert-wave expert-wave-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,58 C240,118 520,106 860,64 C1130,30 1310,16 1440,34 L1440,120 L0,120 Z"
          className="expert-wave-mid"
        />
        <path
          d="M0,84 C310,124 660,112 1010,76 C1220,54 1350,52 1440,68 L1440,120 L0,120 Z"
          className="expert-wave-deep"
        />
      </svg>

      <div className="expert-container">
        {/* --- LEFT COLUMN: Framed Slider & Elevated Quote Card --- */}
        <div className="expert-left">
          <div
            className="expert-slider-container"
            ref={containerRef}
            onMouseMove={handleMove}
            onTouchStart={handleMove}
            onTouchMove={handleMove}
            onClick={handleMove}
            role="img"
            aria-label="Hair transplant before and after comparison"
          >
            <div className="expert-img-layer">
              <img
                loading="lazy"
                decoding="async"
                width={540}
                height={420}
                src={imgAfter}
                alt="After hair transplant"
              />
              <span className="expert-slider-label expert-label-after">AFTER</span>
            </div>

            <div
              className="expert-img-layer expert-before-layer"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                loading="lazy"
                decoding="async"
                width={540}
                height={420}
                src={imgBefore}
                alt="Before hair transplant"
              />
              <span className="expert-slider-label expert-label-before">BEFORE</span>
            </div>

            <div className="expert-slider-handle" style={{ left: `${sliderPosition}%` }} aria-hidden="true">
              <div className="expert-handle-circle">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m10 17-5-5 5-5" />
                  <path d="m14 7 5 5-5 5" />
                </svg>
              </div>
            </div>
          </div>

          <div className="expert-testimonial-card">
            <span className="expert-quote-mark" aria-hidden="true">
              “
            </span>
            <div className="expert-quote-body">
              <p className="quote-text">
                “I give the highest marks possible to Dr. Humayun and his staff. The surgery I received was an FUE hair restoration... My experience at the Hair Transplant Institute Clinic was A+++, and I would highly recommend this clinic to anyone. Thank you.”
              </p>
              <p className="quote-author">
                <span className="quote-author-name">— Ahmed Raza</span>
                <span className="expert-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: Heading, Linked Copy & CTA --- */}
        <div className="expert-right">
          <span className="expert-heading-bar" aria-hidden="true" />
          <h2 className="expert-heading">
            Expert Care with <br /> Convenient Payment <br /> Options
          </h2>

          <p className="expert-desc">
            Dr. Humayun and Dr. Shahrukh provide advanced hair restoration care to patients from around the world. Their expertise includes{' '}
            <Link to="/service/linear-strip-excision-fut" className="expert-service-link">
              Follicular Unit Transplant (FUT)
            </Link>{' '}
            and{' '}
            <Link to="/service/follicular-unit-extraction" className="expert-service-link">
              Follicular Unit Extraction (FUE)
            </Link>
            , a precise technique that transplants small groups of follicles.
          </p>

          <p className="expert-desc">
            At the Hair Transplant Institute Islamabad, we want our services to be accessible and affordable, which is why we make paying for treatment easy. We accept all major credit cards including Visa, Mastercard + online bank transfer.
          </p>

          <div className="expert-buttons">
            <Link to="/contact" className="expert-call-btn" onClick={() => window.scrollTo(0, 0)}>
              <PhoneCall size={19} strokeWidth={2.2} aria-hidden="true" />
              <span>CALL OUR OFFICE</span>
              <ArrowRight size={17} strokeWidth={2.2} className="expert-btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertCare;