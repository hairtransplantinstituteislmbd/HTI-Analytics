import React from 'react';
import './Awards.css';
import logo1 from '../Images/opt/awards/Awardlogo1.webp';
import logo2 from '../Images/opt/awards/Awardlogo2.webp';
import logo3 from '../Images/opt/awards/Awardlogo3.webp';
import logo4 from '../Images/opt/awards/Awardlogo4.webp';
import logo5 from '../Images/opt/awards/Awardlogo5.webp';
import logo6 from '../Images/opt/awards/Awardlogo6.webp';
import logo7 from '../Images/opt/awards/Awardlogo7.webp';
import logo8 from '../Images/opt/awards/Awardlogo8.webp';

const logos = [
  { id: 1, src: logo1, width: 123, height: 70, alt: 'ABFVRS Certified' },
  { id: 2, src: logo2, width: 86, height: 70, alt: 'International Accreditation 2' },
  { id: 3, src: logo3, width: 98, height: 70, alt: 'International Accreditation 3' },
  { id: 4, src: logo4, width: 116, height: 70, alt: 'ISHRS Member Society' },
  { id: 5, src: logo5, width: 90, height: 70, alt: 'Global Surgical Society' },
  { id: 6, src: logo6, width: 126, height: 70, alt: 'ISAPS Recognition' },
  { id: 7, src: logo7, width: 75, height: 70, alt: 'Plastic Surgery Association' },
  { id: 8, src: logo8, width: 125, height: 70, alt: 'ABHRS Certification' },
];

const Awards = () => {
  return (
    <div className="awards-section">
      <div className="awards-track">
        {/* ORIGINAL */}
        <div className="awards-list">
          {logos.map((logo) => (
            <img
              key={logo.id}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="eager"
              decoding="async"
              className="award-logo"
            />
          ))}
        </div>

        {/* DUPLICATE (for infinite scroll) */}
        <div className="awards-list" aria-hidden="true">
          {logos.map((logo) => (
            <img
              key={logo.id + '-dup'}
              src={logo.src}
              alt=""
              width={logo.width}
              height={logo.height}
              loading="eager"
              decoding="async"
              className="award-logo"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Awards;
