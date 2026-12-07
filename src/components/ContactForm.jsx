import React, { useState, useRef } from 'react';
import { Phone, Smartphone, Mail, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './ContactForm.css';

const ContactForm = () => {
  const [status, setStatus] = useState('');
  const formRef = useRef(null);

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzvmR0kGHaBcdV9FnXu_SMn0WT9OY3RGPIGd4va4zJE6J2tdQ6rCh8dzYlluPWvA6GN/exec";

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');
    const formData = new FormData(formRef.current);

    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.result === 'success') {
          setStatus('Success! We received your message.');
          e.target.reset();
        } else {
          setStatus('Something went wrong.');
        }
      })
      .catch(() => {
        setStatus('Error! Please try again.');
      });
  };

  return (
    <div className="contact-body">
      <div className="contact-container">
        {/* --- LEFT PANEL (Info) --- */}
        <div className="contact-info">
          <div>
            <h2 className="info-heading">Contact Us</h2>
            <p className="info-sub">
              Not sure what you need? The team at Hair Transplant Institute will be happy to listen to you and suggest ideas you hadn&apos;t considered.
            </p>
          </div>

          <div className="info-details">
            <div className="info-row">
              <Phone size={15} className="info-row-icon" aria-hidden="true" />
              <span>Phone No: 051-8441444</span>
            </div>
            <div className="info-row">
              <Smartphone size={15} className="info-row-icon" aria-hidden="true" />
              <span>Cell No: 0321-5000242</span>
            </div>
            <div className="info-row">
              <FaWhatsapp size={15} className="info-row-icon" aria-hidden="true" />
              <span>WhatsApp: 0321-5000242</span>
            </div>
            <div className="info-row">
              <FaWhatsapp size={15} className="info-row-icon" aria-hidden="true" />
              <span>WhatsApp: +92-300-9558737</span>
            </div>
            <div className="info-row">
              <Mail size={15} className="info-row-icon" aria-hidden="true" />
              <span>Email Address: info@hti.com.pk</span>
            </div>
            <div className="info-row">
              <Mail size={15} className="info-row-icon" aria-hidden="true" />
              <span>hairtransplantinstituteislmbd@gmail.com</span>
            </div>
          </div>
        </div>

        {/* --- RIGHT PANEL (Form) --- */}
        <div className="contact-form-wrapper">
          <div className="form-header">
            <h3>We&apos;d love to hear from you!</h3>
            <p>Let&apos;s get in touch</p>
          </div>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="cf-first-name">First Name</label>
              <input id="cf-first-name" type="text" name="first_name" className="form-input" placeholder="John" required />
            </div>
            <div className="form-group">
              <label htmlFor="cf-last-name">Last Name</label>
              <input id="cf-last-name" type="text" name="last_name" className="form-input" placeholder="Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" type="email" name="user_email" className="form-input" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="cf-phone">Phone number</label>
              <input id="cf-phone" type="tel" name="phone" className="form-input" placeholder="+1 (555) 000-0000" />
            </div>

            <div className="form-group full-width">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" name="message" className="form-input textarea" placeholder="Type your message here..."></textarea>
            </div>

            <div className="consent-section">
              <div className="consent-box">
                <input type="checkbox" id="sms-consent" name="sms_consent" />
                <label htmlFor="sms-consent">I consent to receive texts. <span className="small-text">Standard rates may apply.</span></label>
              </div>
              <div className="consent-box">
                <input type="checkbox" id="email-consent" name="email_consent" />
                <label htmlFor="email-consent">I agree to receive emails regarding updates.</label>
              </div>
            </div>

            {status && <div className={`status-msg ${status.includes('Success') ? 'success' : 'error'}`}>{status}</div>}

            <button type="submit" className="submit-btn">
              <Send size={15} aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;