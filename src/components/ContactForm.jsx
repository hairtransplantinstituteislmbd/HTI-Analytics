import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Smartphone, Mail, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './ContactForm.css';

const DEFAULT_GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzvmR0kGHaBcdV9FnXu_SMn0WT9OY3RGPIGd4va4zJE6J2tdQ6rCh8dzYlluPWvA6GN/exec';

function formatSheetDate(date = new Date()) {
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

function trackGaEvent(eventName, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

const ContactForm = () => {
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const hasTrackedContactViewRef = useRef(false);
  const { pathname } = useLocation();

  const GOOGLE_SCRIPT_URL =
    import.meta.env.VITE_GOOGLE_SCRIPT_URL || DEFAULT_GOOGLE_SCRIPT_URL;
  const normalizedPath = pathname.replace(/\/$/, '') || '/';
  const isContactPage = normalizedPath === '/contact';

  useEffect(() => {
    if (isContactPage) {
      window.scrollTo(0, 0);
      if (!hasTrackedContactViewRef.current) {
        hasTrackedContactViewRef.current = true;
        trackGaEvent('contact_form_view', {
          form_name: 'consultation_contact_form',
          form_location: 'contact_page',
          page_path: normalizedPath,
        });
      }
    } else {
      hasTrackedContactViewRef.current = false;
    }
  }, [isContactPage, normalizedPath]);

  const buildPayload = (formEl) => {
    const raw = new FormData(formEl);
    const params = new URLSearchParams();
    const today = formatSheetDate(new Date());
    params.append('Date', today);
    params.append('Timestamp', today);
    params.append('first_name', String(raw.get('first_name') || '').trim());
    params.append('last_name', String(raw.get('last_name') || '').trim());
    params.append('user_email', String(raw.get('user_email') || '').trim());
    params.append('phone', String(raw.get('phone') || '').trim());
    params.append('message', String(raw.get('message') || '').trim());
    params.append('sms_consent', formEl.sms_consent?.checked ? 'Yes' : 'No');
    params.append('email_consent', formEl.email_consent?.checked ? 'Yes' : 'No');
    return params;
  };

  const trackSendMessageSuccess = (params, deliveryMode) => {
    const eventParams = {
      form_name: 'consultation_contact_form',
      form_location: isContactPage ? 'contact_page' : 'embedded_footer',
      page_path: normalizedPath,
      method: 'contact_form',
      delivery_mode: deliveryMode,
      sms_consent: params.get('sms_consent') === 'Yes' ? 'yes' : 'no',
      email_consent: params.get('email_consent') === 'Yes' ? 'yes' : 'no',
    };
    // Custom event matching the "Send Message" action for easy viewing in GA4 Events
    trackGaEvent('contact_form_send_message', eventParams);
    // Standard GA4 recommended conversion/key event for lead reporting & funnels
    trackGaEvent('generate_lead', eventParams);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !formRef.current) return;

    const formEl = formRef.current;
    const params = buildPayload(formEl);

    setIsSubmitting(true);
    setStatus({ type: 'sending', text: 'Sending your consultation request...' });

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: params,
        redirect: 'follow',
      });

      const rawText = await response.text();
      let parsed = null;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = null;
      }

      if (parsed?.result === 'success' || response.ok) {
        setStatus({
          type: 'success',
          text: 'Success! Your consultation request has been sent.',
        });
        trackSendMessageSuccess(params, 'cors');
        formEl.reset();
        return;
      }

      trackGaEvent('contact_form_send_error', {
        form_name: 'consultation_contact_form',
        form_location: isContactPage ? 'contact_page' : 'embedded_footer',
        page_path: normalizedPath,
        reason: 'unconfirmed_response',
      });
      setStatus({
        type: 'error',
        text: 'Could not confirm submission. Please try again or message us on WhatsApp.',
      });
    } catch {
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          body: params,
        });
        setStatus({
          type: 'success',
          text: 'Success! Your consultation request has been sent.',
        });
        trackSendMessageSuccess(params, 'no_cors_fallback');
        formEl.reset();
      } catch {
        trackGaEvent('contact_form_send_error', {
          form_name: 'consultation_contact_form',
          form_location: isContactPage ? 'contact_page' : 'embedded_footer',
          page_path: normalizedPath,
          reason: 'network_error',
        });
        setStatus({
          type: 'error',
          text: 'Network error while sending. Please try again or reach us on WhatsApp.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-body">
      <div className="contact-container">
        {/* --- LEFT PANEL (Info) --- */}
        <div className="contact-info">
          <div>
            {isContactPage ? (
              <>
                <h1 className="info-heading">Book a Hair Transplant Consultation</h1>
                <p className="info-sub">
                  Schedule an in-person surgical evaluation at Plot No. 10, Street 25-A, Sector F-6/2, Islamabad (Monday–Friday, 7:30 AM – 5:00 PM) or request a remote photo review with Dr. Mohammad Humayun Mohmand and Dr. Shahrukh Mohmand for FUE, FUT, or regenerative hair restoration.
                </p>
              </>
            ) : (
              <>
                <h2 className="info-heading">Contact Us</h2>
                <p className="info-sub">
                  Not sure what you need? The team at Hair Transplant Institute will be happy to listen to you and suggest ideas you hadn&apos;t considered.
                </p>
              </>
            )}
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
              <input id="cf-phone" type="tel" name="phone" className="form-input" placeholder="+92 300 0000000" />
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

            {status.text && (
              <div className={`status-msg ${status.type}`} role="status" aria-live="polite">
                {status.text}
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              <Send size={15} aria-hidden="true" />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;