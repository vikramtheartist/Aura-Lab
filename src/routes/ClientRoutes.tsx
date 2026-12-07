import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useGlobalScrollObservers } from '../utils/scrollEffects';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CustomCursor } from '../components/CustomCursor';
import { FloatingCallCTA } from '../components/FloatingCallCTA';
import { SeoHead } from '../components/SeoHead';

const loadHomePage = () =>
  import('../pages/HomePage').then((m) => ({ default: m.HomePage }));
const loadServicesPage = () =>
  import('../pages/ServicesPage').then((m) => ({ default: m.ServicesPage }));
const loadServiceCategoryPage = () =>
  import('../pages/ServiceCategoryPage').then((m) => ({ default: m.ServiceCategoryPage }));
const loadProductDesignServicePage = () =>
  import('../pages/ProductDesignServicePage').then((m) => ({
    default: m.ProductDesignServicePage,
  }));
const loadAiProductDesignServicePage = () =>
  import('../pages/AiProductDesignServicePage').then((m) => ({
    default: m.AiProductDesignServicePage,
  }));
const loadServiceDetailPage = () =>
  import('../pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }));
const loadPricingPage = () =>
  import('../pages/PricingPage').then((m) => ({ default: m.PricingPage }));
const loadWorksPage = () =>
  import('../pages/WorksPage').then((m) => ({ default: m.WorksPage }));
const loadCaseStudyPage = () =>
  import('../pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }));
const loadAboutPage = () =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }));
const loadAiAdoptionPage = () =>
  import('../pages/AiAdoptionPage').then((m) => ({ default: m.AiAdoptionPage }));
const loadDubaiLocationPage = () =>
  import('../pages/DubaiLocationPage').then((m) => ({ default: m.DubaiLocationPage }));
const loadContactPage = () =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }));

const HomePage = lazy(loadHomePage);
const ServicesPage = lazy(loadServicesPage);
const ServiceCategoryPage = lazy(loadServiceCategoryPage);
const ProductDesignServicePage = lazy(loadProductDesignServicePage);
const AiProductDesignServicePage = lazy(loadAiProductDesignServicePage);
const ServiceDetailPage = lazy(loadServiceDetailPage);
const PricingPage = lazy(loadPricingPage);
const WorksPage = lazy(loadWorksPage);
const CaseStudyPage = lazy(loadCaseStudyPage);
const AboutPage = lazy(loadAboutPage);
const AiAdoptionPage = lazy(loadAiAdoptionPage);
const DubaiLocationPage = lazy(loadDubaiLocationPage);
const ContactPage = lazy(loadContactPage);

/**
 * Resolves the active route chunk before React hydrates SSR HTML so initial
 * render stays synchronous (no Suspense flash or hydration mismatch) while
 * non-visited routes stay split out of the initial network payload.
 */
export async function preloadRouteForPath(pathname: string): Promise<void> {
  const norm = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (norm === '/') {
    await loadHomePage();
  } else if (norm === '/services/') {
    await loadServicesPage();
  } else if (
    norm === '/services/digital-products/' ||
    norm === '/services/branding-experiences/' ||
    norm === '/services/product-adoption/' ||
    norm === '/services/digital-marketing/'
  ) {
    await loadServiceCategoryPage();
  } else if (norm === '/services/product-design/') {
    await loadProductDesignServicePage();
  } else if (norm === '/services/ai-product-design/') {
    await loadAiProductDesignServicePage();
  } else if (norm.startsWith('/services/')) {
    await loadServiceDetailPage();
  } else if (norm === '/pricing/') {
    await loadPricingPage();
  } else if (norm === '/works/') {
    await loadWorksPage();
  } else if (norm.startsWith('/works/')) {
    await loadCaseStudyPage();
  } else if (norm === '/about/') {
    await loadAboutPage();
  } else if (norm === '/ai-adoption/') {
    await loadAiAdoptionPage();
  } else if (norm === '/locations/dubai/') {
    await loadDubaiLocationPage();
  } else if (norm === '/contact/') {
    await loadContactPage();
  } else {
    await loadHomePage();
  }
}

export const ClientAppShell: React.FC<{ scrollToTopNode: React.ReactNode }> = ({
  scrollToTopNode,
}) => {
  useGlobalScrollObservers();

  return (
    <>
      <SeoHead />
      {scrollToTopNode}
      <CustomCursor />
      <Header />
      <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/services/digital-products"
            element={<ServiceCategoryPage slug="digital-products" />}
          />
          <Route
            path="/services/branding-experiences"
            element={<ServiceCategoryPage slug="branding-experiences" />}
          />
          <Route
            path="/services/product-adoption"
            element={<ServiceCategoryPage slug="product-adoption" />}
          />
          <Route
            path="/services/digital-marketing"
            element={<ServiceCategoryPage slug="digital-marketing" />}
          />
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
      </Suspense>
      <FloatingCallCTA />
      <Footer />
    </>
  );
};
