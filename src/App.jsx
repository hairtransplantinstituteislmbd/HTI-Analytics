// src/App.jsx
import React, { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import PageBackBar from './components/PageBackBar';
import Home from './components/Home';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import LocationSection from './components/LocationSection';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ScrollManager from './components/ScrollManager';
import WhatsAppWidget from './components/WhatsAppWidget';
import MobileAppBar from './components/MobileAppBar';
import RouteSeo from './components/RouteSeo';
import { ThemeProvider } from './components/ThemeContext';
import { AuthProvider } from './components/AuthContext';
import './App.css';
import './themes.css';

const DoctorsPage = lazy(() => import('./components/DoctorsPage'));
const DoctorDetail = lazy(() => import('./components/DoctorDetail'));
const Gallery = lazy(() => import('./components/Gallery'));
const Fellowship = lazy(() => import('./components/Fellowship'));
const ServiceDetail = lazy(() => import('./components/ServiceDetail'));
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const VideoPage = lazy(() => import('./components/VideoPage'));
const VideoDetailPage = lazy(() => import('./components/VideoDetailPage'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const PatientDetails = lazy(() => import('./components/PatientDetails'));
const HairTransplantCostPage = lazy(() => import('./components/HairTransplantCostPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const BlogPostPage = lazy(() => import('./components/BlogPostPage'));
const BlogAdminPage = lazy(() => import('./components/BlogAdminPage'));
const NotFound = lazy(() => import('./components/NotFound'));

function App() {
  const location = useLocation();
  const normalizedPathname = location.pathname.replace(/\/$/, '');
  return (
    <ThemeProvider>
      <AuthProvider>
        <ScrollManager />
      <RouteSeo />
      <Navbar />
      <PageBackBar />

      <main id="main-content">
        <Suspense fallback={null}>
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctor/:id" element={<DoctorDetail />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
        <Route path="/fellowship" element={<Fellowship />} />
        <Route path="/videos" element={<VideoPage />} />
        <Route path="/videos/:slug" element={<VideoDetailPage />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/location" element={<LocationSection />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/patient-details/:patientId" element={<PatientDetails />} />
        <Route path="/hair-transplant-cost-pakistan" element={<HairTransplantCostPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/admin/blog" element={<BlogAdminPage />} />
        <Route path="/admin" element={<Navigate to="/admin/blog" replace />} />

        {/* Legacy / short slug canonical redirects */}
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/index.php" element={<Navigate to="/" replace />} />

        {/* Services & procedure aliases */}
        <Route path="/service" element={<Navigate to="/services" replace />} />
        <Route path="/treatments" element={<Navigate to="/services" replace />} />
        <Route path="/procedures" element={<Navigate to="/services" replace />} />
        <Route path="/hair-transplant" element={<Navigate to="/services" replace />} />
        <Route path="/hair-transplant-islamabad" element={<Navigate to="/services" replace />} />
        <Route path="/hair-transplant-pakistan" element={<Navigate to="/services" replace />} />
        <Route path="/service/fue" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/service/fue-hair-transplant" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/service/fut" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/service/fut-hair-transplant" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/service/hybrid" element={<Navigate to="/service/hybrid-combo-fut-fue" replace />} />
        <Route path="/service/prp" element={<Navigate to="/service/prp-prf" replace />} />
        <Route path="/service/stem-cells" element={<Navigate to="/service/hair-derived-stem-cells" replace />} />
        <Route path="/service/bht" element={<Navigate to="/service/body-hair-fue" replace />} />
        <Route path="/service/beard" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/service/eyebrow" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/fue" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/fue-hair-transplant" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/fue-transplant" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/follicular-unit-extraction" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/fut" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/fut-hair-transplant" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/fut-transplant" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/linear-strip-excision-fut" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/dhi" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/hybrid-hair-transplant" element={<Navigate to="/service/hybrid-combo-fut-fue" replace />} />
        <Route path="/body-hair-fue" element={<Navigate to="/service/body-hair-fue" replace />} />
        <Route path="/body-hair-transplant" element={<Navigate to="/service/body-hair-fue" replace />} />
        <Route path="/long-hair-fue" element={<Navigate to="/service/long-hair-fue" replace />} />
        <Route path="/unshaven-fue" element={<Navigate to="/service/long-hair-fue" replace />} />
        <Route path="/corrective-hair-transplant" element={<Navigate to="/service/corrective-hair-transplant" replace />} />
        <Route path="/repair-hair-transplant" element={<Navigate to="/service/corrective-hair-transplant" replace />} />
        <Route path="/beard-transplant" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/eyebrow-transplant" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/facial-hair-transplant" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/prp" element={<Navigate to="/service/prp-prf" replace />} />
        <Route path="/prp-treatment" element={<Navigate to="/service/prp-prf" replace />} />
        <Route path="/prp-therapy" element={<Navigate to="/service/prp-prf" replace />} />
        <Route path="/exosomes" element={<Navigate to="/service/exosomes" replace />} />
        <Route path="/stem-cells" element={<Navigate to="/service/hair-derived-stem-cells" replace />} />
        <Route path="/regenera-activa" element={<Navigate to="/service/regenera-activa" replace />} />

        {/* Doctors & team aliases */}
        <Route path="/doctor" element={<Navigate to="/doctors" replace />} />
        <Route path="/team" element={<Navigate to="/doctors" replace />} />
        <Route path="/our-team" element={<Navigate to="/doctors" replace />} />
        <Route path="/our-doctors" element={<Navigate to="/doctors" replace />} />
        <Route path="/surgeons" element={<Navigate to="/doctors" replace />} />
        <Route path="/medical-team" element={<Navigate to="/doctors" replace />} />
        <Route path="/dr-humayun" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/dr-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/Humayun-Saeed" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-humayun" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/humayun" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-m-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/mohammad-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctors/Humayun-Saeed" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctors/m-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/dr-shahrukh" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/dr-shahrukh-mohmand" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/dr-ali" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/shahrukh" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/dr-shahrukh-mohmand" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/shahrukh-mohmand" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctors/dr-ali" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctors/dr-shahrukh" element={<Navigate to="/doctor/dr-shahrukh" replace />} />

        {/* Gallery & patient details aliases */}
        <Route path="/patient-details" element={<Navigate to="/gallery" replace />} />
        <Route path="/patient" element={<Navigate to="/gallery" replace />} />
        <Route path="/patients" element={<Navigate to="/gallery" replace />} />
        <Route path="/cases" element={<Navigate to="/gallery" replace />} />
        <Route path="/results" element={<Navigate to="/gallery" replace />} />
        <Route path="/testimonials" element={<Navigate to="/gallery" replace />} />
        <Route path="/reviews" element={<Navigate to="/gallery" replace />} />
        <Route path="/before-and-after" element={<Navigate to="/gallery" replace />} />
        <Route path="/before-after" element={<Navigate to="/gallery" replace />} />
        <Route path="/patient-details/newpat-7" element={<Navigate to="/patient-details/abdullah" replace />} />
        <Route path="/patient-details/naveed-malik" element={<Navigate to="/patient-details/patient-4" replace />} />
        <Route path="/patient-details/zubair" element={<Navigate to="/patient-details/newpat-1" replace />} />
        <Route path="/patient-details/shahid" element={<Navigate to="/patient-details/newpat-4" replace />} />
        <Route path="/patient-details/newpat-2" element={<Navigate to="/gallery" replace />} />
        <Route path="/patient-details/newpat-5" element={<Navigate to="/gallery" replace />} />

        {/* Clinic info & booking aliases */}
        <Route path="/about" element={<Navigate to="/about-us" replace />} />
        <Route path="/about-hti" element={<Navigate to="/about-us" replace />} />
        <Route path="/our-clinic" element={<Navigate to="/about-us" replace />} />
        <Route path="/clinic" element={<Navigate to="/about-us" replace />} />
        <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
        <Route path="/book-consultation" element={<Navigate to="/contact" replace />} />
        <Route path="/appointment" element={<Navigate to="/contact" replace />} />
        <Route path="/appointments" element={<Navigate to="/contact" replace />} />
        <Route path="/consultation" element={<Navigate to="/contact" replace />} />
        <Route path="/cost" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/pricing" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/price" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/hair-transplant-cost" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/hair-transplant-price" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/hair-transplant-cost-islamabad" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/video" element={<Navigate to="/videos" replace />} />
        <Route path="/locations" element={<Navigate to="/location" replace />} />
        <Route path="/islamabad" element={<Navigate to="/location" replace />} />
        <Route path="/peshawar" element={<Navigate to="/location" replace />} />
        <Route path="/ishrs-fellowship" element={<Navigate to="/fellowship" replace />} />
        <Route path="/fellowship-training" element={<Navigate to="/fellowship" replace />} />
        <Route path="/articles" element={<Navigate to="/blog" replace />} />
        <Route path="/news" element={<Navigate to="/blog" replace />} />
        <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="/terms" element={<Navigate to="/privacy-policy" replace />} />

        <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        {normalizedPathname !== '/contact' && !normalizedPathname.startsWith('/admin') && (
          <ContactForm />
        )}
      </main>
      <Footer />
      <WhatsAppWidget />
      <MobileAppBar />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;