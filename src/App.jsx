// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import PageBackBar from './components/PageBackBar';
import Home from './components/Home';
import DoctorsPage from './components/DoctorsPage';
import DoctorDetail from './components/DoctorDetail';
import Gallery from './components/Gallery';
import Fellowship from './components/Fellowship';
import ServiceDetail from './components/ServiceDetail';
import ServicesPage from './components/ServicesPage';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import VideoPage from './components/VideoPage';
import LocationSection from './components/LocationSection';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ScrollManager from './components/ScrollManager';
import WhatsAppWidget from './components/WhatsAppWidget';
import MobileAppBar from './components/MobileAppBar';
import AboutUs from './components/AboutUs';
import PrivacyPolicy from './components/PrivacyPolicy';
import PatientDetails from './components/PatientDetails';
import HairTransplantCostPage from './components/HairTransplantCostPage';
import NotFound from './components/NotFound';
import RouteSeo from './components/RouteSeo';
import { ThemeProvider } from './components/ThemeContext';
import './App.css';
import './themes.css';

function App() {
  const location = useLocation();
  return (
    <ThemeProvider>
      <ScrollManager />
      <RouteSeo />
      <Navbar />
      <PageBackBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctor/:id" element={<DoctorDetail />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
        <Route path="/fellowship" element={<Fellowship />} />
        <Route path="/videos" element={<VideoPage />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/location" element={<LocationSection />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/patient-details/:patientId" element={<PatientDetails />} />
        <Route path="/hair-transplant-cost-pakistan" element={<HairTransplantCostPage />} />

        {/* Legacy / short slug canonical redirects */}
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/service/fue" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/service/fut" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/service/hybrid" element={<Navigate to="/service/hybrid-combo-fut-fue" replace />} />
        <Route path="/service/prp" element={<Navigate to="/service/prp-prf" replace />} />
        <Route path="/service/stem-cells" element={<Navigate to="/service/hair-derived-stem-cells" replace />} />
        <Route path="/service/beard" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/service/eyebrow" element={<Navigate to="/service/eyebrow-beard-moustache-transplants" replace />} />
        <Route path="/fue" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/fut" element={<Navigate to="/service/linear-strip-excision-fut" replace />} />
        <Route path="/dhi" element={<Navigate to="/service/follicular-unit-extraction" replace />} />
        <Route path="/prp" element={<Navigate to="/service/prp-prf" replace />} />
        <Route path="/about" element={<Navigate to="/about-us" replace />} />
        <Route path="/about-hti" element={<Navigate to="/about-us" replace />} />
        <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
        <Route path="/book-consultation" element={<Navigate to="/contact" replace />} />
        <Route path="/team" element={<Navigate to="/doctors" replace />} />
        <Route path="/medical-team" element={<Navigate to="/doctors" replace />} />
        <Route path="/doctor/Humayun-Saeed" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-humayun" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/humayun" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-m-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-humayun-mohmand" element={<Navigate to="/doctor/m-humayun-mohmand" replace />} />
        <Route path="/doctor/dr-ali" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/shahrukh" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/dr-shahrukh-mohmand" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/doctor/shahrukh-mohmand" element={<Navigate to="/doctor/dr-shahrukh" replace />} />
        <Route path="/results" element={<Navigate to="/gallery" replace />} />
        <Route path="/before-and-after" element={<Navigate to="/gallery" replace />} />
        <Route path="/cost" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/pricing" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/hair-transplant-cost" element={<Navigate to="/hair-transplant-cost-pakistan" replace />} />
        <Route path="/video" element={<Navigate to="/videos" replace />} />
        <Route path="/locations" element={<Navigate to="/location" replace />} />
        <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {location.pathname.replace(/\/$/, '') !== '/contact' && (
        <ContactForm />
      )}
      <Footer />
      <WhatsAppWidget />
      <MobileAppBar />
    </ThemeProvider>
  );
}

export default App;