import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { getLenis, useGlobalScrollObservers } from './utils/scrollEffects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { FloatingCallCTA } from './components/FloatingCallCTA';
import { SeoHead } from './components/SeoHead';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceCategoryPage } from './pages/ServiceCategoryPage';
import { ProductDesignServicePage } from './pages/ProductDesignServicePage';
import { AiProductDesignServicePage } from './pages/AiProductDesignServicePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PricingPage } from './pages/PricingPage';
import { WorksPage } from './pages/WorksPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AiAdoptionPage } from './pages/AiAdoptionPage';
import { DubaiLocationPage } from './pages/DubaiLocationPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/digital-products" element={<ServiceCategoryPage slug="digital-products" />} />
      <Route path="/services/branding-experiences" element={<ServiceCategoryPage slug="branding-experiences" />} />
      <Route path="/services/product-adoption" element={<ServiceCategoryPage slug="product-adoption" />} />
      <Route path="/services/digital-marketing" element={<ServiceCategoryPage slug="digital-marketing" />} />
      <Route path="/services/product-design" element={<ProductDesignServicePage />} />
      <Route path="/services/ai-product-design" element={<AiProductDesignServicePage />} />
      <Route path="/services/:slug" element={<ServiceDetailPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/works" element={<WorksPage />} />
      <Route path="/works/:slug" element={<CaseStudyPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/ai-adoption" element={<AiAdoptionPage />} />
      <Route path="/locations/dubai" element={<DubaiLocationPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
};

export const AppShell: React.FC = () => {
  useGlobalScrollObservers();

  return (
    <>
      <SeoHead />
      <ScrollToTop />
      <CustomCursor />
      <Header />
      <AppRoutes />
      <FloatingCallCTA />
      <Footer />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
};

export default App;
