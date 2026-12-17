import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { galleryData } from '../galleryData';
import './Gallery.css';

import ZaeemBefore from '../Images/Cricketerdata/1.webp';
import ZaeemAfter from '../Images/Cricketerdata/2.webp';

import MasabBefore from '../Images/Masab Anwar FUE Before.webp';
import MasabAfter from '../Images/Masab Anwar FUE After.webp';

import SaadBefore from '../Images/Muhammad Saad Before.webp';
import SaadAfter from '../Images/Muhammad Saad After.webp';

import NaveedBefore from '../Images/Naveed Malik Before.webp';
import NaveedAfter from '../Images/Naveed Malik After.webp';

import ChWajahatBefore from '../Images/Ch Wajahat FUE After.webp';
import ChWajahatAfter from '../Images/Ch Wajahat FUE Before.webp';

import RashidBefore from '../Images/Rashid Janjua FUE Before.webp';
import RashidAfter from '../Images/Rashid Janjua FUE After.webp';


const ComparisonSlider = ({ item, detailLink }) => {

  const [sliderPos, setSliderPos] = useState(50);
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
    const x = e.type.includes('touch')
      ? e.touches[0]?.clientX
      : e.clientX;
    if (x === undefined) return;

    const offsetX = x - rect.left;
    const percentage = Math.max(
      0,
      Math.min(100, (offsetX / rect.width) * 100)
    );

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPos(percentage);
    });
  };


  return (
    <div className="gallery-card">

      <div className="card-tag">
        {item.type}
      </div>


      <div
        className="slider-container"
        ref={containerRef}
        onMouseMove={handleMove}
        onTouchStart={handleMove}
        onTouchMove={handleMove}
        onClick={handleMove}
      >

        <div className="img-wrapper after">

          <img
            src={item.after}
            alt="After hair transplant"
            width={560}
            height={560}
            loading="lazy"
            decoding="async"
          />

          <div className="img-label after">
            AFTER
          </div>

        </div>


        <div
          className="img-wrapper before"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
          }}
        >

          <img
            src={item.before}
            alt="Before hair transplant"
            width={560}
            height={560}
            loading="lazy"
            decoding="async"
          />

          <div className="img-label before">
            BEFORE
          </div>

        </div>


        <div
          className="slider-bar"
          style={{
            left: `${sliderPos}%`
          }}
        >

          <div className="slider-button">

            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>

            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>

          </div>

        </div>

      </div>


      <div className="card-meta">

        <h4>
          H.T.I Clinical Result
        </h4>

        <Link
          to={detailLink}
          className="see-more-link"
          aria-label={`View ${item.type} hair transplant case details (${item.id})`}
        >
          <span>View Case</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>

      </div>

    </div>
  );
};

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Results' },
  { id: 'fue', label: 'FUE' },
  { id: 'fut', label: 'FUT' },
  { id: 'combo', label: 'Combo (FUE + FUT)' },
];

const Gallery = () => {
  const { hash } = useLocation();
  const [searchParams] = useSearchParams();
  const hashFilter = hash ? hash.replace('#', '').toLowerCase() : '';
  const rawProc = (hashFilter || searchParams.get('procedure') || 'all').toLowerCase();
  const initialFilter = ['all', 'fue', 'fut', 'combo'].includes(rawProc) ? rawProc : 'all';
  const [activeFilter, setActiveFilter] = useState(initialFilter);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };

  const firstSixPatients = [

    {
      id: 'zaeem',
      before: ZaeemBefore,
      after: ZaeemAfter,
      type: 'FUE',
      detailLink: '/patient-details/zaeem-ahmed'
    },

    {
      id: 'masab',
      before: MasabBefore,
      after: MasabAfter,
      type: 'FUE',
      detailLink: '/patient-details/masab-anwar'
    },

    {
      id: 'saad',
      before: SaadBefore,
      after: SaadAfter,
      type: 'Combo(FUE+FUT)',
      detailLink: '/patient-details/muhammad-saad'
    },

    {
      id: 'naveed',
      before: NaveedBefore,
      after: NaveedAfter,
      type: 'Combo(FUE+FUT)',
      detailLink: '/patient-details/patient-4'
    },

    {
      id: 'wajahat',
      before: ChWajahatBefore,
      after: ChWajahatAfter,
      type: 'FUT',
      detailLink: '/patient-details/wajahat-ch'
    },

    {
      id: 'rashid',
      before: RashidBefore,
      after: RashidAfter,
      type: 'FUE',
      detailLink: '/patient-details/rashid-janjua'
    }

  ];


  const remainingGalleryImages = [

    {
      ...galleryData['hair-loss'].images[4],
      id: 'newpat-1',
      type: 'FUE',
      detailLink: '/patient-details/newpat-1'
    },

    {
      ...galleryData['hair-loss'].images[6],
      id: 'newpat-3',
      type: 'FUE',
      detailLink: '/patient-details/newpat-3'
    },

    {
      ...galleryData['hairline-lowering'].images[2],
      id: 'sufian-naeem',
      type: 'Combo(FUE+FUT)',
      detailLink: '/patient-details/sufian-naeem'
    },

    {
      ...galleryData['hairline-lowering'].images[3],
      id: 'zain-ul-abdin',
      type: 'FUE',
      detailLink: '/patient-details/zain-ul-abdin'
    },

    {
      ...galleryData['hairline-lowering'].images[4],
      id: 'newpat-4',
      type: 'FUE',
      detailLink: '/patient-details/newpat-4'
    },

    {
      ...galleryData['hairline-lowering'].images[6],
      id: 'newpat-6',
      type: 'FUE',
      detailLink: '/patient-details/newpat-6'
    },

    {
      ...galleryData['hairline-lowering'].images[7],
      id: 'abdullah',
      type: 'FUT',
      detailLink: '/patient-details/abdullah'
    }

  ];


  const allGalleryImages = [
    ...firstSixPatients,
    ...remainingGalleryImages
  ];

  const filteredGalleryImages = allGalleryImages.filter((item) => {
    if (activeFilter === 'all') return true;
    const typeLower = (item.type || '').toLowerCase();
    if (activeFilter === 'combo') return typeLower.includes('combo');
    if (activeFilter === 'fut') return typeLower === 'fut' || typeLower.includes('combo');
    if (activeFilter === 'fue') return typeLower === 'fue' || typeLower.includes('combo');
    return true;
  });


  return (
    <section className="gallery-section">

      <div className="gallery-container">

        <header className="gallery-intro">
          <h1>Transformation Gallery</h1>
          <div className="gold-divider center"></div>

          <div className="gallery-filter-bar" role="tablist" aria-label="Filter results by procedure">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`gallery-filter-btn ${activeFilter === f.id ? 'active' : ''}`}
                onClick={() => handleFilterChange(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>

        <div className="gallery-grid">

          {filteredGalleryImages.map((item, index) => (

            <ComparisonSlider
              key={item.id || `gallery-${index}`}
              item={item}
              detailLink={item.detailLink}
            />

          ))}

        </div>

      </div>

    </section>
  );
};

export default Gallery;