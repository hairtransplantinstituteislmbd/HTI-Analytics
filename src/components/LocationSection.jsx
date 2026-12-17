// src/components/LocationSection.jsx
import React from 'react';
import './LocationSection.css';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Smartphone, Mail, Clock, Info, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const LocationSection = () => {
  const { pathname } = useLocation();
  const isLocationPage = pathname.replace(/\/$/, '') === '/location';

  return (
    <div className="location-section">
      <div className="loc-container">
        {/* --- LEFT COLUMN: INFO --- */}
        <div className="loc-info-col">
          {isLocationPage ? (
            <>
              <h1 className="loc-city">Hair Transplant Institute — Islamabad</h1>
              <p className="loc-subnote">
                Surgeon-led hair restoration clinic located in Sector F-6/2, Islamabad with consultations and follow-up care also offered at our Peshawar surgical wing.
              </p>
            </>
          ) : (
            <h2 className="loc-city">Hair Transplant Institute</h2>
          )}

          <div className="loc-address">
            <p><MapPin size={15} aria-hidden="true" /> <span>Plot No. 10, Street 25-A, Sector F-6/2, Islamabad</span></p>
            <p><Phone size={15} aria-hidden="true" /> <span>Phone No: 051-8441444</span></p>
            <p><Smartphone size={15} aria-hidden="true" /> <span>Cell No: 0321-5000242</span></p>
            <p><FaWhatsapp size={15} aria-hidden="true" /> <span>WhatsApp: +92-300-9558737</span></p>
            <p><FaWhatsapp size={15} aria-hidden="true" /> <span>WhatsApp: 0321-5000242</span></p>
            <p><Mail size={15} aria-hidden="true" /> <span>Email Address: info@hti.com.pk</span></p>
          </div>

          <h2 className="loc-city">PESHAWAR</h2>

          <div className="loc-address">
            <p><MapPin size={15} aria-hidden="true" /> <span>Peshawar Consultation &amp; Surgical Wing, KP</span></p>
            <p><Phone size={15} aria-hidden="true" /> <span>Phone No: 051-8441444</span></p>
            <p><Smartphone size={15} aria-hidden="true" /> <span>Cell No: +92-321-5321974</span></p>
            <p><FaWhatsapp size={15} aria-hidden="true" /> <span>Whatsapp: +92-321-5321974</span></p>
            <p><Mail size={15} aria-hidden="true" /> <span>Email: htipeshawar@gmail.com</span></p>
          </div>

          <p className="loc-hours">
            <Clock size={15} aria-hidden="true" />
            <span>Open Monday To Friday 7:30 AM - 5:00 PM</span>
          </p>

          <div className="loc-buttons">
            <Link to="/about-us" className="loc-btn-link">
              <button type="button" className="loc-btn">
                <Info size={16} aria-hidden="true" />
                <span>ABOUT OUR INSTITUTE</span>
              </button>
            </Link>
            <a href="tel:+923215000242" className="loc-btn-link">
              <button type="button" className="loc-btn">
                <Phone size={16} aria-hidden="true" />
                <span>+92-321-5000242</span>
              </button>
            </a>
          </div>
        </div>

        {/* --- RIGHT COLUMN: MAP --- */}
        <div className="loc-map-col">
          <iframe
            title="Hair Transplant Institute Islamabad Map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1659.0746743723475!2d73.069267!3d33.730954!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfae5741bff3%3A0xb3b0a4d6f4a8fa9d!2sAcademy%20of%20aesthetic%20medicines%20and%20surgery!5e0!3m2!1sen!2sus!4v1768841505192!5m2!1sen!2sus"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default LocationSection;