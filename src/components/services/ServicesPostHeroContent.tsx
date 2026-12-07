import React from 'react';
import {
  SERVICES_CAPABILITIES_PHASES,
  SERVICES_INDUSTRIES_ORDER,
  SERVICES_STUDIO_QUOTE,
} from '../../data/servicesCatalogData';
import { RefScrollBlurReveal } from './RefScrollBlurReveal';
import { RefServicePillarsShowcase } from './RefServicePillarsShowcase';
import { RefStickyShowcase } from './RefStickyShowcase';
import { RefIndustriesCarousel } from './RefIndustriesCarousel';
import { RefTestimonialSection } from './RefTestimonialSection';
import '../../styles/refServices.css';

export const ServicesPostHeroContent: React.FC = () => {
  return (
    <div className="ref-svc-root">
      {/* Four ways to create meaningful impact — Pillars */}
      <div id="services-pillars">
        <RefServicePillarsShowcase />
      </div>

      {/* Capabilities Split-Screen Showcase */}
      <section id="capabilities" className="ref-site-max ref-space-large">
        <div className="ref-capabilities-intro">
          <div className="ref-body-large ref-capabilities-intro__eyebrow">Capabilities</div>
          <RefScrollBlurReveal maxBlur={10}>
            <h2 className="ref-h4 ref-capabilities-intro__heading">
              Strategic thinking, experience design and adoption craft built for real outcomes.
            </h2>
          </RefScrollBlurReveal>
        </div>

        <RefStickyShowcase phases={SERVICES_CAPABILITIES_PHASES} mode="capabilities" />
      </section>

      {/* Selected Work Carousel */}
      <RefIndustriesCarousel
        industryIds={SERVICES_INDUSTRIES_ORDER}
        headingWhite="Experience built around real challenges."
        headingMuted="Product and adoption work across enterprise AI, platforms and complex workflows."
      />

      {/* Studio Leadership Statement */}
      <RefTestimonialSection data={SERVICES_STUDIO_QUOTE} />
    </div>
  );
};
