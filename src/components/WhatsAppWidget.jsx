import React from 'react';
import './WhatsAppWidget.css';

const WhatsAppWidget = () => {
  const phoneNumber = '923215000242';
  const message = 'Hello! I am interested in your services.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-floating-btn"
      aria-label="Contact HTI on WhatsApp"
    >
      <img
        src="/assets/whatsapp-icon-sm.webp"
        alt=""
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
        className="whatsapp-floating-icon"
        aria-hidden="true"
      />
      <span className="whatsapp-floating-text">CONTACT US</span>
    </a>
  );
};

export default WhatsAppWidget;