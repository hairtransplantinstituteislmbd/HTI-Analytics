import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Smartphone, Mail, Send, ChevronRight } from 'lucide-react';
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

const CONTACT_ITEMS = [
  {
    key: 'phone',
    icon: Phone,
    label: 'Phone No: 051-8441444',
    href: 'tel:+92518441444',
    external: false,
  },
  {
    key: 'cell',
    icon: Smartphone,
    label: 'Cell No: 0321-5000242',
    href: 'tel:+923215000242',
    external: false,
  },
  {
    key: 'whatsapp-primary',
    icon: FaWhatsapp,
    label: 'WhatsApp: 0321-5000242',
    href: 'https://wa.me/923215000242',
    external: true,
  },
  {
    key: 'whatsapp-secondary',
    icon: FaWhatsapp,
    label: 'WhatsApp: +92-300-9558737',
    href: 'https://wa.me/923009558737',
    external: true,
  },
  {
    key: 'email-primary',
    icon: Mail,
    label: 'Email Address: info@hti.com.pk',
    href: 'mailto:info@hti.com.pk',
    external: false,
  },
  {
    key: 'email-gmail',
    icon: Mail,
    label: 'hairtransplantinstituteislmbd@gmail.com',
    href: 'mailto:hairtransplantinstituteislmbd@gmail.com',
    external: false,
    compact: true,
  },
];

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
    trackGaEvent('contact_form_send_message', eventParams);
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
    <section
      className={`contact-body${isContactPage ? ' contact-body-page' : ''}`}
      aria-labelledby="contact-section-heading"
    >
      {/* Top ambient layered waves */}
      <svg
        className="contact-wave contact-wave-top"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="contact-wave-soft"
          d="M0,0 L460,0 C340,72 225,135 88,185 C46,200 18,214 0,224 Z"
        />
        <path
          className="contact-wave-sky"
          d="M0,0 L285,0 C205,54 128,108 0,152 Z"
        />
        <path
          className="contact-wave-mid"
          d="M0,0 L165,0 C112,38 56,74 0,104 Z"
        />
        <path
          className="contact-wave-soft"
          d="M1110,0 L1440,0 L1440,210 C1345,152 1245,86 1110,0 Z"
        />
        <path
          className="contact-wave-pale"
          d="M1265,0 L1440,0 L1440,145 C1378,96 1318,48 1265,0 Z"
        />
      </svg>

      {/* Subtle right-side ribbon accent matching mockup */}
      <svg
        className="contact-wave contact-wave-right"
        viewBox="0 0 260 520"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="contact-wave-soft"
          d="M260,115 C195,180 145,265 110,360 C72,462 42,498 0,520 L260,520 Z"
        />
        <path
          className="contact-wave-sky"
          d="M260,215 C208,288 164,375 118,450 C96,486 72,508 42,520 L260,520 Z"
        />
      </svg>

      {/* Bottom full-width layered waves */}
      <svg
        className="contact-wave contact-wave-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="contact-wave-mid"
          d="M0,48 C240,112 520,106 820,66 C1080,32 1290,26 1440,56 L1440,120 L0,120 Z"
        />
        <path
          className="contact-wave-deep"
          d="M0,76 C260,122 560,112 870,74 C1120,44 1310,42 1440,70 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="contact-inner">
        {/* Centered Header */}
        <header className="contact-section-header">
          <div className="contact-heading-row">
            <span
              className="contact-heading-line contact-heading-line-left"
              aria-hidden="true"
            />
            {isContactPage ? (
              <h1 id="contact-section-heading" className="contact-section-heading">
                Contact Us
              </h1>
            ) : (
              <h2 id="contact-section-heading" className="contact-section-heading">
                Contact Us
              </h2>
            )}
            <span
              className="contact-heading-line contact-heading-line-right"
              aria-hidden="true"
            />
          </div>
          <p className="contact-section-subtitle">
            We&apos;re here to help you on your hair restoration journey
          </p>
        </header>

        {/* Two-Column Elevated Card Layout */}
        <div className="contact-container">
          {/* --- LEFT PANEL (Deep Royal-Blue Info Card) --- */}
          <div className="contact-info-card">
            <svg
              className="contact-info-sheen"
              viewBox="0 0 360 220"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M160,0 L360,0 L360,190 C285,155 215,92 160,0 Z"
                fill="currentColor"
              />
            </svg>

            <div className="contact-info-content">
              <div className="contact-info-top">
                <h2 className="info-heading">
                  {isContactPage ? 'Book a Consultation' : 'Contact Us'}
                </h2>
                <span className="info-heading-bar" aria-hidden="true" />
                {isContactPage ? (
                  <p className="info-sub">
                    Schedule an in-person surgical evaluation at Plot No. 10, Street 25-A,
                    Sector F-6/2, Islamabad (Monday–Friday, 7:30 AM – 5:00 PM) or request a
                    remote photo review with Dr. Mohammad Humayun Mohmand and Dr. Shahrukh
                    Mohmand for FUE, FUT, or regenerative hair restoration.
                  </p>
                ) : (
                  <p className="info-sub">
                    Not sure what you need? The team at Hair Transplant Institute will be
                    happy to listen to you and suggest ideas you hadn&apos;t considered.
                  </p>
                )}
              </div>

              <ul className="info-details" aria-label="Clinic contact details">
                {CONTACT_ITEMS.map(({ key, icon: IconComponent, label, href, external, compact }) => (
                  <li key={key} className="info-row">
                    <a
                      href={href}
                      className={`info-row-link${compact ? ' is-compact' : ''}`}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
                      <span className="info-row-badge" aria-hidden="true">
                        <IconComponent size={16} />
                      </span>
                      <span className="info-row-text">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle Islamabad Faisal Mosque & Margalla Hills Line-Art Silhouette */}
            <svg
              className="contact-landmark-art"
              viewBox="0 0 420 112"
              fill="none"
              preserveAspectRatio="xMidYMax slice"
              aria-hidden="true"
            >
              {/* Margalla Hills ridges */}
              <path
                d="M-10,94 Q40,68 92,82 T185,78 Q228,60 278,80 T372,62 Q405,66 430,86"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.45"
              />
              <path
                d="M-10,104 Q55,82 115,94 Q158,86 210,96 Q275,78 340,94 Q385,84 430,98"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.32"
              />
              {/* Mosque base terrace */}
              <line x1="78" y1="98" x2="342" y2="98" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
              <rect x="108" y="88" width="204" height="10" stroke="currentColor" strokeWidth="1" opacity="0.52" />
              {/* Side courtyard wings */}
              <rect x="118" y="79" width="44" height="9" stroke="currentColor" strokeWidth="1" opacity="0.48" />
              <rect x="258" y="79" width="44" height="9" stroke="currentColor" strokeWidth="1" opacity="0.48" />
              <line x1="126" y1="88" x2="126" y2="79" stroke="currentColor" strokeWidth="0.9" opacity="0.42" />
              <line x1="138" y1="88" x2="138" y2="79" stroke="currentColor" strokeWidth="0.9" opacity="0.42" />
              <line x1="150" y1="88" x2="150" y2="79" stroke="currentColor" strokeWidth="0.9" opacity="0.42" />
              <line x1="270" y1="88" x2="270" y2="79" stroke="currentColor" strokeWidth="0.9" opacity="0.42" />
              <line x1="282" y1="88" x2="282" y2="79" stroke="currentColor" strokeWidth="0.9" opacity="0.42" />
              <line x1="294" y1="88" x2="294" y2="79" stroke="currentColor" strokeWidth="0.9" opacity="0.42" />
              {/* Inner minarets */}
              <path
                d="M167,88 L170,40 L172,26 L174,40 L177,88"
                stroke="currentColor"
                strokeWidth="1.15"
                opacity="0.72"
              />
              <path
                d="M243,88 L246,40 L248,26 L250,40 L253,88"
                stroke="currentColor"
                strokeWidth="1.15"
                opacity="0.72"
              />
              {/* Outer tall minarets */}
              <path
                d="M150,88 L153,30 L155,14 L157,30 L160,88"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.82"
              />
              <path
                d="M260,88 L263,30 L265,14 L267,30 L270,88"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.82"
              />
              {/* Faisal Mosque iconic triangular tent roof */}
              <path
                d="M168,88 L210,44 L252,88 Z"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.92"
              />
              <path
                d="M180,88 L210,56 L240,88"
                stroke="currentColor"
                strokeWidth="1.1"
                opacity="0.7"
              />
              <path
                d="M192,88 L210,69 L228,88"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.58"
              />
              <line x1="210" y1="36" x2="210" y2="88" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <circle cx="210" cy="34" r="2.2" stroke="currentColor" strokeWidth="1" opacity="0.8" />
            </svg>
          </div>

          {/* --- RIGHT PANEL (Elevated White Form Card) --- */}
          <div className="contact-form-wrapper">
            <svg
              className="contact-form-corner-wave"
              viewBox="0 0 260 180"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M260,55 C208,118 142,158 58,180 L260,180 Z"
                fill="currentColor"
                opacity="0.24"
              />
              <path
                d="M260,104 C218,144 168,168 110,180 L260,180 Z"
                fill="currentColor"
                opacity="0.34"
              />
            </svg>

            <div className="contact-form-content">
              <div className="form-header">
                <h3>We&apos;d love to hear from you!</h3>
                <p>Let&apos;s get in touch</p>
              </div>

              <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="cf-first-name">First Name</label>
                  <input
                    id="cf-first-name"
                    type="text"
                    name="first_name"
                    className="form-input"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cf-last-name">Last Name</label>
                  <input
                    id="cf-last-name"
                    type="text"
                    name="last_name"
                    className="form-input"
                    placeholder="Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    type="email"
                    name="user_email"
                    className="form-input"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cf-phone">Phone number</label>
                  <input
                    id="cf-phone"
                    type="tel"
                    name="phone"
                    className="form-input"
                    placeholder="+92 300 0000000"
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="cf-message">Message</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    className="form-input textarea"
                    placeholder="Type your message here..."
                  ></textarea>
                </div>

                <div className="consent-section">
                  <div className="consent-box">
                    <input type="checkbox" id="sms-consent" name="sms_consent" />
                    <label htmlFor="sms-consent">
                      I consent to receive texts.{' '}
                      <span className="small-text">Standard rates may apply.</span>
                    </label>
                  </div>
                  <div className="consent-box">
                    <input type="checkbox" id="email-consent" name="email_consent" />
                    <label htmlFor="email-consent">
                      I agree to receive emails regarding updates.
                    </label>
                  </div>
                </div>

                {status.text && (
                  <div className={`status-msg ${status.type}`} role="status" aria-live="polite">
                    {status.text}
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  <Send size={17} className="submit-btn-send" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <ChevronRight size={17} className="submit-btn-chevron" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;