import React from 'react';
import { Link } from 'react-router-dom';
import { RippleButton } from '../components/RippleButton';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { ArrowRightSvg } from '../components/SvgIcons';
import { AI_PRODUCT_DESIGN_FAQS } from '../seo/routeMeta';
import './SeoLandingPage.css';

const AI_PILLARS = [
  {
    num: '01',
    title: 'Copilot & Assistant UX',
    copy: 'Design contextual AI copilots embedded inside real workflows—replacing blank chat boxes with guided intent framing and instant utility.',
    tags: ['Copilot UX', 'Contextual starters', 'Inline suggestions'],
  },
  {
    num: '02',
    title: 'Agentic AI Experience Design',
    copy: 'Structure multi-step autonomous workflows with legible reasoning traces, approval checkpoints, exception handling, and reversible actions.',
    tags: ['Human-in-the-loop', 'Agent supervision', 'Safe rollback'],
  },
  {
    num: '03',
    title: 'Trust & Confidence Calibration',
    copy: 'Surface source citations, editable assumptions, and uncertainty indicators so professionals know when to rely on AI outputs.',
    tags: ['Transparency UX', 'Source traceability', 'Calibrated trust'],
  },
  {
    num: '04',
    title: 'Enterprise AI Workflow Integration',
    copy: 'Connect intelligence directly to existing enterprise data, permissions, and handoffs so teams never abandon AI under deadline pressure.',
    tags: ['Enterprise AI', 'Workflow mapping', 'Zero context switch'],
  },
  {
    num: '05',
    title: 'AI Onboarding & Habit Loops',
    copy: 'Guide teams from first curiosity to repeatable daily fluency using our ADOPT behavioral framework.',
    tags: ['Activation design', 'First meaningful win', 'ADOPT lens'],
  },
  {
    num: '06',
    title: 'Interactive AI Prototyping',
    copy: 'Validate interaction models, latency states, and edge-case failure modes rapidly before heavy model or engineering commitment.',
    tags: ['AI prototypes', 'Concept testing', 'Edge-case UX'],
  },
];

export const AiProductDesignServicePage: React.FC = () => {
  return (
    <main className="seo-landing-page">
      <section className="seo-hero">
        <div className="seo-shell">
          <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services/">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">AI Product Design</span>
          </nav>

          <span className="seo-kicker">/ AI EXPERIENCES · DIGITAL PRODUCTS &amp; ADOPTION</span>
          <h1 className="seo-h1">
            <span className="seo-h1-line">Human-centred AI</span>
            <em className="seo-h1-line">built for real trust.</em>
          </h1>
          <p className="seo-lead">
            We design AI interfaces, copilots and enterprise workflows within our Digital Products
            and Product Adoption pillars so complex AI is understood, trusted and used daily.
          </p>

          <div className="seo-hero-actions">
            <RippleButton to="/contact/" className="btn seo-btn-lime">
              Let&apos;s talk
            </RippleButton>
            <Link to="/services/product-adoption/" className="seo-link-arrow">
              <span>Explore Product Adoption</span>
              <ArrowRightSvg size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="seo-section" aria-labelledby="ai-pd-pillars">
        <div className="seo-shell">
          <div className="seo-section-head">
            <span className="seo-kicker">/ AI EXPERIENCE ARCHITECTURE</span>
            <h2 id="ai-pd-pillars" className="seo-h2">
              Designing the human adoption layer around intelligent systems.
            </h2>
            <p className="seo-body-copy">
              Shipping an LLM wrapper rarely changes how teams work. AuraLab designs the interaction
              patterns, trust cues, and behavioral workflows that bridge raw AI capability and
              confident everyday usage.
            </p>
          </div>

          <div className="seo-grid-3">
            {AI_PILLARS.map((item) => (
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

      <section className="seo-section seo-section-alt" aria-labelledby="ai-pd-evidence">
        <div className="seo-shell">
          <div className="seo-section-head">
            <span className="seo-kicker">/ FOUNDER AI EXPERIENCE</span>
            <h2 id="ai-pd-evidence" className="seo-h2">
              Grounded in enterprise AI &amp; Copilot UX.
            </h2>
          </div>

          <div className="seo-related-grid">
            <Link to="/works/driving-copilot-adoption/" className="seo-related-link">
              <div>
                <strong>Driving Copilot Adoption (Microsoft)</strong>
                <p style={{ marginTop: 8 }}>
                  <span>
                    The behavioral ADOPT playbook behind AuraLab’s human-centered AI approach.
                  </span>
                </p>
              </div>
              <span className="seo-related-cta">
                View case study <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/works/ai-powered-helpdesk/" className="seo-related-link">
              <div>
                <strong>AI-Powered Help-desk (McKinsey)</strong>
                <p style={{ marginTop: 8 }}>
                  <span>
                    Predictive self-service guidance with transparent escalation and user control.
                  </span>
                </p>
              </div>
              <span className="seo-related-cta">
                View case study <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/works/notification-experience-design/" className="seo-related-link">
              <div>
                <strong>Notification XD Playbook (Microsoft)</strong>
                <p style={{ marginTop: 8 }}>
                  <span>
                    Proactive, high-signal system recommendations timed to earn user attention.
                  </span>
                </p>
              </div>
              <span className="seo-related-cta">
                View case study <ArrowRightSvg size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ AI UX FAQ"
        heading="Questions about AI product design."
        items={AI_PRODUCT_DESIGN_FAQS}
      />
    </main>
  );
};
