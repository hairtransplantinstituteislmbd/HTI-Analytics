import React, { useEffect } from 'react';
import { ShieldCheck, Camera, Share2, Lock, Phone, Mail } from 'lucide-react';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-page">
      <section className="privacy-hero">
        <div className="hero-content">
          <h1>Privacy Policy</h1>
          <div className="yellow-accent center"></div>
          <p>Hair Transplant Institute Islamabad | Peshawar | UAE</p>
        </div>
      </section>

      <main className="privacy-main">
        <div className="policy-container">
          <div className="policy-section">
            <h2>
              <ShieldCheck size={22} aria-hidden="true" />
              <span>01. Patient Data Protection</span>
            </h2>
            <p>
              At <strong>HTI</strong>, we prioritize the confidentiality of our patients.
              Any personal data collected—including medical history, scalp images, and contact
              details—is strictly used for clinical assessment and surgical planning.
            </p>
          </div>

          <div className="policy-section">
            <h2>
              <Camera size={22} aria-hidden="true" />
              <span>02. Use of Medical Media</span>
            </h2>
            <p>
              Digital imaging and "Before &amp; After" photographs are a core part of our
              consultation process. These images are stored in a secure encrypted environment
              and are never published without your explicit written consent.
            </p>
          </div>

          <div className="policy-section highlight-teal">
            <h2>
              <Share2 size={22} aria-hidden="true" />
              <span>03. Information Sharing</span>
            </h2>
            <p>
              We do not sell, trade, or otherwise transfer your personally identifiable
              information to outside parties. This does not include trusted medical staff
              who assist us in conducting your surgery and providing care.
            </p>
          </div>

          <div className="policy-section">
            <h2>
              <Lock size={22} aria-hidden="true" />
              <span>04. Security Protocols</span>
            </h2>
            <p>
              We implement a variety of security measures to maintain the safety of your
              personal information. All digital consultation forms are processed through
              secure networks accessible only by authorized personnel.
            </p>
          </div>

          <div className="contact-box">
            <h3>Questions regarding your privacy?</h3>
            <p>Contact our Islamabad Head Office at:</p>
            <div className="contact-info">
              <a href="https://wa.me/923215000242" target="_blank" rel="noopener noreferrer" className="privacy-contact-link">
                <Phone size={16} aria-hidden="true" />
                <span><strong>WhatsApp:</strong> +92-321-5000242</span>
              </a>
              <a href="mailto:hairtransplantinstituteislmbd@gmail.com" className="privacy-contact-link">
                <Mail size={16} aria-hidden="true" />
                <span><strong>Email:</strong> hairtransplantinstituteislmbd@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;