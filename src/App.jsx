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
import { Routes, Route, useLocation } from 'react-router-dom';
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