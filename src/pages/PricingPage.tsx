import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AURALAB_PRICING_SERVICES, PricingServiceOption } from '../data/siteData';
import { PricingHeroExperience } from '../components/PricingHeroExperience';
import { RippleButton } from '../components/RippleButton';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { PRICING_FAQS } from '../seo/routeMeta';
import './PricingPage.css';

const CapabilityIcon: React.FC<{ icon: PricingServiceOption['highlights'][number]['icon'] }> = ({
  icon,
}) => {
  switch (icon) {
    case 'scan':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M3 7V4.5C3 3.67 3.67 3 4.5 3H7M13 3H15.5C16.33 3 17 3.67 17 4.5V7M17 13V15.5C17 16.33 16.33 17 15.5 17H13M7 17H4.5C3.67 17 3 16.33 3 15.5V13"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'flow':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="4.5" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="15.5" cy="14.5" r="2" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M6.5 5.5H10.5C11.88 5.5 13 6.62 13 8V12C13 13.38 14.12 14.5 15.5 14.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'spark':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 2.5L11.7 8.3L17.5 10L11.7 11.7L10 17.5L8.3 11.7L2.5 10L8.3 8.3L10 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'layers':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 3.5L17 7L10 10.5L3 7L10 3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M3 10.5L10 14L17 10.5M3 13.8L10 17.3L17 13.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'compass':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M12.8 7.2L11.2 11.2L7.2 12.8L8.8 8.8L12.8 7.2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'target':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'prototype':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="14" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M8.5 8L12.5 10L8.5 12V8Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 3L16 5.5V9.8C16 13.4 13.4 16.3 10 17.3C6.6 16.3 4 13.4 4 9.8V5.5L10 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 10.2L9.2 11.9L12.7 8.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const PricingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const packagesRef = useRef<HTMLElement>(null);
  const serviceParam = searchParams.get('service');
  const initialIdx = Math.max(
    0,
    AURALAB_PRICING_SERVICES.findIndex((s) => s.id === serviceParam)
  );
  const [selectedIdx, setSelectedIdx] = useState(serviceParam ? initialIdx : 2);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('light-page', 'light-pricing');
    return () => {
      html.classList.remove('light-page', 'light-pricing');
    };
  }, []);

  useEffect(() => {
    if (!serviceParam) return;
    const matched = AURALAB_PRICING_SERVICES.findIndex((s) => s.id === serviceParam);
    if (matched >= 0) setSelectedIdx(matched);
  }, [serviceParam]);

  const selected = AURALAB_PRICING_SERVICES[selectedIdx];

  const handleSelectServiceId = (serviceId: string) => {
    const matched = AURALAB_PRICING_SERVICES.findIndex((s) => s.id === serviceId);
    if (matched >= 0) setSelectedIdx(matched);
  };

  const handleScrollToPackages = () => {
    packagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="pricing-page">
      <PricingHeroExperience
        onSelectServiceId={handleSelectServiceId}
        onScrollToPackages={handleScrollToPackages}
      />

      <section id="pricing-packages" ref={packagesRef} className="pricing-hero">
        <div className="pricing-studio-grid-bg" aria-hidden="true" />
        <div
          className="pricing-visual-glow"
          style={{
            background: `radial-gradient(circle, ${selected.accentHue} 0%, rgba(250,251,253,0) 70%)`,
          }}
          aria-hidden="true"
        />

        <div className="pricing-studio-canvas">
          {/* Top Row: Segmented Package Tabs + Bold Black Studio Pill */}
          <div className="pricing-controls-row">
            <div className="pricing-tabs" role="tablist" aria-label="Service categories">
              {AURALAB_PRICING_SERVICES.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedIdx === idx}
                  className={`pricing-tab-btn ${selectedIdx === idx ? 'active' : ''}`}
                  onClick={() => setSelectedIdx(idx)}
                >
                  {service.tabLabel}
                </button>
              ))}
            </div>

            <div className="pricing-studio-pill" aria-hidden="true">
              <span className="pricing-studio-bolt">⚡</span>
              <span>Founder-led · {selected.number} / 05</span>
            </div>
          </div>

          {/* Bold Editorial Studio Pricing Display */}
          <div key={selected.id} className="pricing-detail" role="tabpanel">
            <p className="pricing-service-name">{selected.title}</p>

            <div className="pricing-price">
              {selected.price}
              {selected.unit && <span>{selected.unit}</span>}
            </div>

            <p className="pricing-sub-note">{selected.description}</p>

            <ul className="pricing-checks" aria-label="Included highlights">
              {selected.highlights.map((item) => (
                <li key={item.label} className="pricing-check-item">
                  <span className="pricing-check-badge" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="pricing-actions">
              <RippleButton to="/contact/" className="pricing-cta-black">
                Book a call
              </RippleButton>
            </div>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ PRICING & ENGAGEMENT FAQ"
        heading="Questions about scopes & pricing."
        items={PRICING_FAQS}
        theme="light"
      />
    </main>
  );
};
