import React from 'react';
import { Link } from 'react-router-dom';
import { RippleButton } from '../components/RippleButton';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { ArrowRightSvg } from '../components/SvgIcons';
import { PRODUCT_DESIGN_FAQS } from '../seo/routeMeta';
import './SeoLandingPage.css';

const CAPABILITIES = [
  {
    num: '01',
    title: 'Product Strategy & Discovery',
    copy: 'Align business goals, user needs, and product direction before committing engineering investment.',
    tags: ['Opportunity mapping', 'UX audits', 'Product roadmap'],
  },
  {
    num: '02',
    title: 'UX Research & Journey Mapping',
    copy: 'Surface workflow bottlenecks, mental model mismatches, and usability friction backed by qualitative evidence.',
    tags: ['User interviews', 'Task analysis', 'Journey diagnostics'],
  },
  {
    num: '03',
    title: 'SaaS & Enterprise UX/UI Design',
    copy: 'Structure data-heavy interfaces, multi-role approvals, and core product flows so complex software feels effortless.',
    tags: ['Information architecture', 'Enterprise UX', 'SaaS workflows'],
  },
  {
    num: '04',
    title: 'Design Systems & Component Libraries',
    copy: 'Build coherent Figma token and component systems engineered for product velocity and seamless developer handoff.',
    tags: ['Design tokens', 'Figma libraries', 'Accessibility'],
  },
  {
    num: '05',
    title: 'Interactive Prototyping & Validation',
    copy: 'Test high-conviction interaction concepts and critical journeys with real stakeholders and users early.',
    tags: ['Clickable prototypes', 'Usability testing', 'Iteration sprints'],
  },
  {
    num: '06',
    title: 'Fractional Product Design Leadership',
    copy: 'Ongoing senior product design direction, design reviews, and engineering collaboration without full-time hiring overhead.',
    tags: ['Design direction', 'Team alignment', 'Continuous craft'],
  },
];

export const ProductDesignServicePage: React.FC = () => {
  return (
    <main className="seo-landing-page">
      <section className="seo-hero">
        <div className="seo-shell">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services/">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Product Design</span>
          </nav>

          <span className="seo-kicker">/ DIGITAL PRODUCTS PILLAR</span>
          <h1 className="seo-h1">
            <span className="seo-h1-line">From early ideas to</span>
            <em className="seo-h1-line">exceptional products.</em>
          </h1>
          <p className="seo-lead">
            AuraLab.Design partners with founders, SaaS teams and enterprise organisations to
            define, design and improve digital products alongside your engineering team.
          </p>

          <div className="seo-hero-actions">
            <RippleButton to="/contact/" className="btn seo-btn-lime">
              Let&apos;s talk
            </RippleButton>
            <Link to="/services/digital-products/" className="seo-link-arrow">
              <span>Full Digital Products scope</span>
              <ArrowRightSvg size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="seo-section" aria-labelledby="pd-capabilities-title">
        <div className="seo-shell">
          <div className="seo-section-head">
            <span className="seo-kicker">/ CORE CAPABILITIES</span>
            <h2 id="pd-capabilities-title" className="seo-h2">
              From early product discovery to scalable design systems.
            </h2>
            <p className="seo-body-copy">
              Every engagement is led directly by founder Vikram, bringing 18+ years across
              Microsoft, Google, McKinsey &amp; Company and Oracle directly to your roadmap.
              Engineering implementation remains with your team or technical build partner.
            </p>
          </div>

          <div className="seo-grid-3">
            {CAPABILITIES.map((cap) => (
              <article key={cap.num} className="seo-card">
                <div>
                  <span className="seo-card-num">{cap.num}</span>
                  <h3 style={{ marginTop: 10, marginBottom: 12 }}>{cap.title}</h3>
                  <p>{cap.copy}</p>
                </div>
                <div className="seo-tag-list">
                  {cap.tags.map((tag) => (
                    <span key={tag} className="seo-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seo-section seo-section-alt" aria-labelledby="pd-work-title">
        <div className="seo-shell">
          <div className="seo-section-head">
            <span className="seo-kicker">/ PROVEN PERSPECTIVE</span>
            <h2 id="pd-work-title" className="seo-h2">
              Selected founder case studies &amp; related services.
            </h2>
            <p className="seo-body-copy">
              Inspect how structured product thinking and UX clarity solve high-stakes enterprise
              challenges—or pair core product design with specialized AI UX.
            </p>
          </div>

          <div className="seo-related-grid">
            <Link to="/works/data-security/" className="seo-related-link">
              <div>
                <strong>Data Security UX (Google)</strong>
                <p style={{ marginTop: 8 }}>
                  <span>
                    Clarifying multi-cloud security posture and risk workflows for technical teams.
                  </span>
                </p>
              </div>
              <span className="seo-related-cta">
                Read case study <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/works/communication-plans/" className="seo-related-link">
              <div>
                <strong>Communication Plans (Microsoft)</strong>
                <p style={{ marginTop: 8 }}>
                  <span>
                    Unified enterprise campaign planning and aggregate analytics across Microsoft 365.
                  </span>
                </p>
              </div>
              <span className="seo-related-cta">
                Read case study <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/services/product-adoption/" className="seo-related-link">
              <div>
                <strong>Product Adoption (ADOPT)</strong>
                <p style={{ marginTop: 8 }}>
                  <span>
                    Turn product capability into everyday value through AI copilot UX and
                    behavioural adoption systems.
                  </span>
                </p>
              </div>
              <span className="seo-related-cta">
                Explore Product Adoption <ArrowRightSvg size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ PRODUCT DESIGN FAQ"
        heading="Questions about product design engagements."
        items={PRODUCT_DESIGN_FAQS}
      />
    </main>
  );
};
