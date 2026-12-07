import React from 'react';
import { Link } from 'react-router-dom';
import {
  SERVICE_CATEGORY_DETAILS,
  type ServiceCategorySlug,
} from '../data/servicesCatalogData';
import { RefSplitText } from '../components/services/RefSplitText';
import { RefScrollBlurReveal } from '../components/services/RefScrollBlurReveal';
import { RefMediaRenderer } from '../components/services/RefMediaRenderer';
import { RefStickyShowcase } from '../components/services/RefStickyShowcase';
import { RefIndustriesCarousel } from '../components/services/RefIndustriesCarousel';
import { RefTestimonialSection } from '../components/services/RefTestimonialSection';
import '../styles/refServices.css';

interface ServiceCategoryPageProps {
  slug: ServiceCategorySlug;
}

const DownArrowIcon: React.FC = () => (
  <svg width="16" height="18" viewBox="0 0 16 18" fill="none" aria-hidden="true">
    <path
      d="M8 1V16.5M8 16.5L1.5 10M8 16.5L14.5 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ServiceCategoryPage: React.FC<ServiceCategoryPageProps> = ({ slug }) => {
  const data = SERVICE_CATEGORY_DETAILS[slug];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main key={data.slug}>
      <div className="ref-svc-root">
        {/* 1. Practice Hero */}
        <section className="ref-media-hero" aria-label={data.title}>
          <div className="ref-media-hero__video-wrap">
            <RefMediaRenderer
              media={data.heroMedia}
              className="ref-media-hero__video"
              priority
            />
          </div>
          <div className="ref-media-hero__scrim" aria-hidden="true" />

          <div className="ref-site-max ref-media-hero__content">
            <div className="ref-media-hero__title-block">
              <Link to="/services/" className="ref-body-normal ref-media-hero__breadcrumb">
                Services /
              </Link>
              <RefSplitText as="h1" text={data.title} className="ref-h2" />
              <p className="ref-body-large ref-media-hero__subtitle">
                <span>{data.introWhite}</span>{' '}
                <span className="ref-opacity-70">{data.introMuted}</span>
              </p>
            </div>

            <button
              type="button"
              className="ref-media-hero__scroll-btn"
              onClick={() => scrollToSection('what-we-do')}
              aria-label={`Scroll into ${data.title}`}
            >
              <DownArrowIcon />
            </button>
          </div>
        </section>

        {/* 2. Practice Value Proposition & Core Breakdown */}
        <section id="what-we-do" className="ref-site-max ref-space-large">
          <div className="ref-what-we-do-intro">
            <div>
              <h2 className="ref-eyebrow ref-opacity-70">WHAT WE DO</h2>
            </div>

            <div className="ref-what-we-do-intro__body">
              <RefScrollBlurReveal maxBlur={10}>
                <p className="ref-h4">{data.whatWeDoHeading}</p>
              </RefScrollBlurReveal>
              <p
                className="ref-body-normal ref-opacity-60"
                style={{ maxWidth: 'calc(54 * var(--u))' }}
              >
                {data.whatWeDoBody}
              </p>
            </div>
          </div>

          <RefStickyShowcase phases={data.whatWeDoPhases} mode="combined" />
        </section>

        {/* 3. Challenges Addressed & Tangible Deliverables */}
        <section className="ref-site-max ref-space-medium">
          <div className="ref-service-brief">
            <div className="ref-service-brief__col">
              <div className="ref-eyebrow ref-opacity-70">PROBLEMS WE SOLVE</div>
              <ul className="ref-service-brief__list">
                {data.problemsSolved.map((item) => (
                  <li key={item} className="ref-body-normal">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="ref-service-brief__col">
              <div className="ref-eyebrow ref-opacity-70">CORE DELIVERABLES</div>
              <ul className="ref-service-brief__list">
                {data.deliverables.map((item) => (
                  <li key={item} className="ref-body-normal">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {data.engagementNote ? (
            <p className="ref-body-normal ref-opacity-60 ref-service-brief__note">
              {data.engagementNote}
            </p>
          ) : null}
        </section>

        {/* Optional ADOPT Methodology Band (Product Adoption Pillar) */}
        {data.adoptFramework ? (
          <section className="ref-site-max ref-space-large" aria-labelledby="service-adopt-title">
            <div className="ref-adopt-band">
              <div className="ref-adopt-band__header">
                <div className="ref-eyebrow ref-opacity-70">{data.adoptFramework.eyebrow}</div>
                <h2 id="service-adopt-title" className="ref-h4">
                  {data.adoptFramework.heading}
                </h2>
                <p className="ref-body-normal ref-adopt-band__sequence">
                  {data.adoptFramework.sequence}
                </p>
              </div>

              <div className="ref-adopt-band__grid">
                {data.adoptFramework.stages.map((stage) => (
                  <div key={stage.letter} className="ref-adopt-band__card">
                    <span className="ref-adopt-band__letter">{stage.letter}</span>
                    <h3 className="ref-body-large">{stage.label}</h3>
                    <p className="ref-body-normal ref-opacity-60">{stage.description}</p>
                  </div>
                ))}
              </div>

              <div className="ref-adopt-band__footer">
                <p className="ref-body-normal ref-opacity-60">{data.adoptFramework.note}</p>
                <Link to="/ai-adoption/" className="ref-btn ref-btn--outline">
                  <span className="ref-btn__inner">Explore AI Adoption by Design</span>
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        {/* 4. Curated Works Carousel */}
        <RefIndustriesCarousel
          industryIds={data.industries}
          relevantWorkSlugs={data.relevantWorkSlugs}
          headingWhite={data.industriesHeadingWhite}
          headingMuted={data.industriesHeadingMuted}
          asideDescription={data.industriesDescription}
          showImpactCta
          ctaHref={data.impactCtaHref}
          ctaLabel={data.impactCtaLabel}
        />

        {/* 5. Studio Leadership Statement */}
        <RefTestimonialSection data={data.quote} />

        {/* 6. Focused Engagement CTA */}
        <section className="ref-site-max ref-space-medium ref-service-cta">
          <div className="ref-service-cta__box">
            <div>
              <div className="ref-eyebrow ref-opacity-70">/ START AN ENGAGEMENT</div>
              <h2 className="ref-h4" style={{ marginTop: 'calc(1.2 * var(--u))' }}>
                Ready to shape your {data.title.toLowerCase()} scope?
              </h2>
            </div>

            <div className="ref-service-cta__actions">
              <Link to="/contact/" className="ref-btn ref-btn--outline">
                <span className="ref-btn__inner">Let&apos;s talk</span>
              </Link>
              <Link to="/pricing/" className="ref-btn ref-btn--outline">
                <span className="ref-btn__inner">View pricing &amp; scopes</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
