// src/components/LocationSection.jsx
import React from 'react';
import './LocationSection.css';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Smartphone, Mail, Clock, Info, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const CLINIC_BUILDING_IMAGE = '/assets/aistudio/1232121321321_b103141f.png';

const LOCATIONS = [
  {
    id: 'islamabad',
    title: 'Hair Transplant Institute (HTI)',
    image: CLINIC_BUILDING_IMAGE,
    imageAlt: 'Hair Transplant Institute Islamabad clinic building exterior',
    details: [
      {
        key: 'isb-address',
        icon: MapPin,
        label: 'Plot No. 10, Street 25-A, Sector F-6/2, Islamabad',
      },
      {
        key: 'isb-phone',
        icon: Phone,
        label: 'Phone No: 051-8441444',
        href: 'tel:+92518441444',
      },
      {
        key: 'isb-cell',
        icon: Smartphone,
        label: 'Cell No: 0321-5000242',
        href: 'tel:+923215000242',
      },
      {
        key: 'isb-wa-1',
        icon: FaWhatsapp,
        label: 'WhatsApp: +92-300-9558737',
        href: 'https://wa.me/923009558737',
        external: true,
      },
      {
        key: 'isb-wa-2',
        icon: FaWhatsapp,
        label: 'WhatsApp: 0321-5000242',
        href: 'https://wa.me/923215000242',
        external: true,
      },
      {
        key: 'isb-email',
        icon: Mail,
        label: 'Email Address: info@hti.com.pk',
        href: 'mailto:info@hti.com.pk',
      },
    ],
  },
  {
    id: 'peshawar',
    title: 'Peshawar',
    image: CLINIC_BUILDING_IMAGE,
    imageAlt: 'Hair Transplant Institute Peshawar clinic building exterior',
    details: [
      {
        key: 'psh-address',
        icon: MapPin,
        label: 'Peshawar Consultation & Surgical Wing, KP',
      },
      {
        key: 'psh-phone',
        icon: Phone,
        label: 'Phone No: 051-8441444',
        href: 'tel:+92518441444',
      },
      {
        key: 'psh-cell',
        icon: Smartphone,
        label: 'Cell No: +92-321-5321974',
        href: 'tel:+923215321974',
      },
      {
        key: 'psh-wa',
        icon: FaWhatsapp,
        label: 'WhatsApp: +92-321-5321974',
        href: 'https://wa.me/923215321974',
        external: true,
      },
      {
        key: 'psh-email',
        icon: Mail,
        label: 'Email: htipeshawar@gmail.com',
        href: 'mailto:htipeshawar@gmail.com',
      },
    ],
  },
];

const LocationSection = () => {
  const { pathname } = useLocation();
  const isLocationPage = pathname.replace(/\/$/, '') === '/location';

  return (
    <section
      className={`location-section${isLocationPage ? ' location-section-page' : ''}`}
      aria-labelledby="locations-section-heading"
    >
      {/* Top ambient layered waves */}
      <svg
        className="loc-wave loc-wave-top"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="loc-wave-soft"
          d="M0,0 L480,0 C360,64 240,124 98,176 C50,194 20,206 0,214 Z"
        />
        <path
          className="loc-wave-sky"
          d="M0,0 L295,0 C215,52 135,104 0,148 Z"
        />
        <path
          className="loc-wave-mid"
          d="M0,0 L165,0 C110,38 56,74 0,104 Z"
        />
        <path
          className="loc-wave-soft"
          d="M1130,0 L1440,0 L1440,175 C1352,126 1255,68 1130,0 Z"
        />
        <path
          className="loc-wave-pale"
          d="M1275,0 L1440,0 L1440,122 C1382,82 1325,40 1275,0 Z"
        />
      </svg>

      {/* Bottom full-width layered waves */}
      <svg
        className="loc-wave loc-wave-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="loc-wave-mid"
          d="M0,48 C260,110 540,104 830,66 C1090,32 1295,26 1440,58 L1440,120 L0,120 Z"
        />
        <path
          className="loc-wave-deep"
          d="M0,78 C275,122 575,112 885,74 C1130,44 1315,42 1440,70 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="loc-inner">
        {/* Centered Header */}
        <header className="loc-section-header">
          <div className="loc-heading-row">
            <span
              className="loc-heading-line loc-heading-line-left"
              aria-hidden="true"
            />
            {isLocationPage ? (
              <h1 id="locations-section-heading" className="loc-section-heading">
                Our Locations
              </h1>
            ) : (
              <h2 id="locations-section-heading" className="loc-section-heading">
                Our Locations
              </h2>
            )}
            <span
              className="loc-heading-line loc-heading-line-right"
              aria-hidden="true"
            />
          </div>
          <p className="loc-section-subtitle">
            Visit our clinics in Islamabad and Peshawar
          </p>
          {isLocationPage && (
            <p className="loc-subnote">
              Surgeon-led hair restoration clinic located in Sector F-6/2, Islamabad with
              consultations and follow-up care also offered at our Peshawar surgical wing.
            </p>
          )}
        </header>

        {/* Main 2-Column Layout */}
        <div className="loc-container">
          {/* --- LEFT COLUMN: CLINIC CARDS + ACTIONS + HOURS --- */}
          <div className="loc-info-col">
            {LOCATIONS.map((clinic) => (
              <article key={clinic.id} className="loc-card">
                <div className="loc-card-badge">
                  <MapPin size={18} aria-hidden="true" />
                  <h3 className="loc-card-title">{clinic.title}</h3>
                </div>

                <div className="loc-card-body">
                  <div className="loc-card-photo-wrap">
                    <img
                      src={clinic.image}
                      alt={clinic.imageAlt}
                      className="loc-card-photo"
                      loading="lazy"
                    />
                  </div>

                  <span className="loc-card-divider" aria-hidden="true" />

                  <ul className="loc-address" aria-label={`${clinic.title} contact details`}>
                    {clinic.details.map(({ key, icon: IconComponent, label, href, external }) => (
                      <li key={key} className="loc-detail-row">
                        <span className="loc-detail-icon" aria-hidden="true">
                          <IconComponent size={14} />
                        </span>
                        {href ? (
                          <a
                            href={href}
                            className="loc-detail-link"
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}
                          >
                            {label}
                          </a>
                        ) : (
                          <span className="loc-detail-text">{label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

            <div className="loc-actions-group">
              <div className="loc-buttons">
                <Link to="/about-us" className="loc-btn">
                  <Info size={17} aria-hidden="true" />
                  <span>About Our Institute</span>
                </Link>
                <a href="tel:+923215000242" className="loc-btn">
                  <Phone size={17} aria-hidden="true" />
                  <span>+92-321-5000242</span>
                </a>
              </div>

              <p className="loc-hours">
                <Clock size={16} aria-hidden="true" />
                <span>Open Monday To Friday 7:30 AM - 5:00 PM</span>
              </p>
            </div>
          </div>

          {/* --- RIGHT COLUMN: FRAMED GOOGLE MAP --- */}
          <div className="loc-map-col">
            <div className="loc-map-frame">
              <iframe
                title="Hair Transplant Institute Islamabad Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1659.0746743723475!2d73.069267!3d33.730954!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfae5741bff3%3A0xb3b0a4d6f4a8fa9d!2sAcademy%20of%20aesthetic%20medicines%20and%20surgery!5e0!3m2!1sen!2sus!4v1768841505192!5m2!1sen!2sus"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;