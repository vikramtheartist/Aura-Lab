import React from 'react';
import { Link } from 'react-router-dom';
import {
  AURALAB_APPROACH_STEPS,
  AURALAB_SERVICE_PILLARS,
} from '../data/siteData';
import { RippleButton } from '../components/RippleButton';
import { ServiceShowcaseSection } from '../components/ServiceShowcaseSection';
import { ServicesFluidHero } from '../components/ServicesFluidHero';
import { ArrowRightSvg } from '../components/SvgIcons';
import './ServicesPage.css';

export const ServicesPage: React.FC = () => {
  return (
    <main className="services-page">
      {/* Immersive WebGL Fluid Hero */}
      <ServicesFluidHero />

      {/* Section 1 — Core Capabilities */}
      <section id="capabilities" className="srv-index-section">
        <div className="srv-section-bar js_detect-scroll">
          <span className="srv-kicker-note">
            Six focused capability areas across strategy, AI, product UX, enterprise scale, branding and motion.
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 14 }}>
            <Link to="/services/product-design/" className="srv-outcome-link">
              <span>Digital Product Design Studio</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/services/ai-product-design/" className="srv-outcome-link">
              <span>AI Product &amp; UX Design</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/ai-adoption/" className="srv-outcome-link">
              <span>AI Adoption by Design</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/locations/dubai/" className="srv-outcome-link">
              <span>Dubai &amp; UAE Consultancy</span>
              <ArrowRightSvg size={14} />
            </Link>
          </div>
        </div>

        <div className="srv-index-list">
          {AURALAB_SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className={`srv-pillar-panel js_detect-scroll ${pillar.isSignature ? 'signature' : ''}`}
            >
              <header className="srv-pillar-head">
                <div className="srv-pillar-meta">
                  <span className="srv-pillar-num">{pillar.number}</span>
                  {pillar.isSignature && (
                    <span className="srv-signature-dot">Signature</span>
                  )}
                </div>
                <h2 className="srv-pillar-title">{pillar.title}</h2>
              </header>

              <div className="srv-pillar-body">
                <div className="srv-pillar-left">
                  <p className="srv-pillar-desc">{pillar.description}</p>

                  <div className="srv-pillar-outcome">
                    <span className="srv-outcome-label">Outcome</span>
                    <p>{pillar.outcome}</p>
                    <Link to="/contact" className="srv-outcome-link">
                      <span>Discuss this capability</span>
                      <ArrowRightSvg size={15} />
                    </Link>
                  </div>
                </div>

                <ol className="srv-pillar-table" aria-label={`${pillar.title} offerings`}>
                  {pillar.tags.map((tag, tagIdx) => (
                    <li key={tag} className="srv-pillar-row">
                      <span className="srv-pillar-row-num">
                        {String(tagIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="srv-pillar-row-label">{tag}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Product Design & AI Innovation (Rocket + 5 Floating Service Cards) */}
      <ServiceShowcaseSection />

      {/* Section 3 — Pricing Connection */}
      <section className="srv-pricing-connect">
        <div className="srv-pricing-box js_detect-scroll">
          <div>
            <span className="srv-kicker">/ 03 · COMMERCIAL MODEL</span>
            <h2 className="srv-pricing-h2">Flexible ways to engage.</h2>
            <p className="srv-pricing-p">
              Depending on your product stage and complexity, AuraLab.Design structures work
              through fixed-scope engagements, custom project proposals, or ongoing monthly product
              design partnerships.
            </p>
          </div>

          <div className="srv-pricing-models">
            <div className="srv-pricing-model-item">
              <strong>Fixed-scope engagements</strong>
              <span>Clear scope &amp; proposed launch ranges for diagnostics and sprints.</span>
            </div>
            <div className="srv-pricing-model-item">
              <strong>Custom project proposals</strong>
              <span>Tailored scope for complex enterprise platforms and transformations.</span>
            </div>
            <div className="srv-pricing-model-item">
              <strong>Monthly product design partnerships</strong>
              <span>Senior design leadership and continuous product momentum.</span>
            </div>
          </div>

          <div className="srv-pricing-cta">
            <RippleButton to="/pricing" className="btn btn-white">
              View pricing
            </RippleButton>
          </div>
        </div>
      </section>

      {/* Our Approach (ADOPT) */}
      <section className="srv-approach-section">
        <div className="srv-approach-head js_detect-scroll">
          <span className="srv-kicker">/ OUR APPROACH · ADOPT FRAMEWORK</span>
          <h2 className="srv-section-h2">From complexity to confident adoption.</h2>
        </div>

        <div className="srv-approach-grid">
          {AURALAB_APPROACH_STEPS.map((step) => (
            <div key={step.number} className="srv-approach-step js_detect-scroll">
              <div className="srv-approach-num">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
