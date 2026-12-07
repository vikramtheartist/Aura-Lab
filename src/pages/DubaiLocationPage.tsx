import React from 'react';
import { Link } from 'react-router-dom';
import { RippleButton } from '../components/RippleButton';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { ArrowRightSvg } from '../components/SvgIcons';
import { DUBAI_FAQS } from '../seo/routeMeta';
import './SeoLandingPage.css';

const REGIONAL_FOCUS = [
  {
    num: '01',
    title: 'AI-First Ventures & Copilots',
    copy: 'Helping founders and innovation teams in Dubai and the UAE design intuitive AI products, enterprise copilots, and trust-led interfaces that users understand immediately.',
    tags: ['AI Product Design', 'UAE AI Strategy', 'Interactive Prototypes'],
  },
  {
    num: '02',
    title: 'Enterprise Digital Transformation',
    copy: 'Simplifying high-density operational portals, internal employee platforms, and regional service journeys across finance, logistics, real estate, and public-sector ecosystems.',
    tags: ['Enterprise UX', 'Workflow Clarity', 'System Modernization'],
  },
  {
    num: '03',
    title: 'SaaS & Digital Product Launches',
    copy: 'Product discovery, UX/UI architecture, and scalable Figma design systems engineered to help GCC startups and growth teams ship credible products quickly.',
    tags: ['SaaS UX/UI', 'Design Systems', 'Product Discovery'],
  },
];

export const DubaiLocationPage: React.FC = () => {
  return (
    <main className="seo-landing-page">
      <section className="seo-hero">
        <div className="seo-shell">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Dubai &amp; UAE</span>
          </nav>

          <span className="seo-kicker">/ DUBAI · UAE · GCC &amp; MIDDLE EAST</span>
          <h1 className="seo-h1">
            <span className="seo-h1-line">Product design &amp; AI</span>
            <em className="seo-h1-line">for Dubai and the UAE.</em>
          </h1>
          <p className="seo-lead">
            AuraLab.Design partners with founders, product leaders, and enterprise innovation teams
            across Dubai, Abu Dhabi, the UAE, and the wider GCC to design digital products and AI
            experiences people trust and adopt.
          </p>

          <div className="seo-hero-actions">
            <RippleButton to="/contact/" className="btn seo-btn-lime">
              Let&apos;s talk
            </RippleButton>
            <Link to="/pricing/" className="seo-link-arrow">
              <span>View engagement pricing in AED</span>
              <ArrowRightSvg size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="seo-section" aria-labelledby="dubai-services-title">
        <div className="seo-shell">
          <div className="seo-section-head">
            <span className="seo-kicker">/ HOW WE SUPPORT TEAMS IN THE REGION</span>
            <h2 id="dubai-services-title" className="seo-h2">
              Senior product craft aligned with Gulf ambition.
            </h2>
            <p className="seo-body-copy">
              Organizations across Dubai and the UAE are moving rapidly from ambition to AI
              execution. We bring 18+ years of founder-led product design experience across
              Microsoft, Google, McKinsey &amp; Company, and Oracle directly to your product
              roadmap.
            </p>
          </div>

          <div className="seo-grid-3">
            {REGIONAL_FOCUS.map((item) => (
              <article key={item.num} className="seo-card">
                <div>
                  <span className="seo-card-num">{item.num}</span>
                  <h3 style={{ marginTop: 10, marginBottom: 12 }}>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
                <div className="seo-tag-list">
                  {item.tags.map((tag) => (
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

      <section className="seo-section seo-section-alt" aria-labelledby="dubai-model-title">
        <div className="seo-shell">
          <div className="seo-split">
            <div>
              <span className="seo-kicker">/ INTERNATIONAL OPERATING MODEL</span>
              <h2 id="dubai-model-title" className="seo-h2">
                Direct founder partnership without traditional agency layers.
              </h2>
              <p className="seo-body-copy">
                AuraLab.Design operates as an agile international product design consultancy serving
                Dubai, UAE, GCC, UK, Europe, India, and global clients. Rather than passing your
                project to junior account teams, you collaborate directly with founder Vikram across
                Gulf Standard Time (UTC+4) working hours.
              </p>
              <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                <Link to="/services/digital-products/" className="seo-link-arrow">
                  <span>Digital Products</span>
                  <ArrowRightSvg size={15} />
                </Link>
                <Link to="/services/product-adoption/" className="seo-link-arrow">
                  <span>Product Adoption</span>
                  <ArrowRightSvg size={15} />
                </Link>
                <Link to="/about/" className="seo-link-arrow">
                  <span>About Vikram</span>
                  <ArrowRightSvg size={15} />
                </Link>
              </div>
            </div>

            <div className="seo-note-panel">
              <h3>Built for transparent UAE collaboration</h3>
              <p>
                Our engagement formats and commercial structure are designed specifically for fast
                executive alignment and clear milestone delivery:
              </p>
              <ul>
                <li>Fixed-range diagnostics and design sprints quoted transparently in AED</li>
                <li>Live workshop cadence aligned with Dubai &amp; Abu Dhabi schedules (GST)</li>
                <li>Seamless handoff with engineering teams in the UAE, Europe, India, or remote</li>
                <li>Focused AI Adoption by Design engagements for enterprise Copilot rollouts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ DUBAI & UAE FAQ"
        heading="Working with AuraLab.Design in Dubai & the GCC."
        items={DUBAI_FAQS}
      />
    </main>
  );
};
