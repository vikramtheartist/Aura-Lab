import React from 'react';
import { ServicesFluidHero } from '../components/ServicesFluidHero';
import { ServicesPostHeroContent } from '../components/services/ServicesPostHeroContent';

export const ServicesPage: React.FC = () => {
  return (
    <main>
      {/* 1. Original WebGL Fluid Ink-in-Water Services Hero */}
      <ServicesFluidHero />

      {/* 2-5. Sticky Service Pillars, Capabilities Showcase, Works Carousel & Studio Quote */}
      <ServicesPostHeroContent />
    </main>
  );
};
