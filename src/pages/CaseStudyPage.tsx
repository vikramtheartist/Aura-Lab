import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FOUNDER_WORKS } from '../data/founderWorksData';
import { RippleButton } from '../components/RippleButton';
import { ArrowRightSvg } from '../components/SvgIcons';
import './CaseStudyPage.css';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const work = FOUNDER_WORKS.find((w) => w.slug === slug) ?? FOUNDER_WORKS[0];
  const moreWorks = FOUNDER_WORKS.filter((w) => w.slug !== work.slug).slice(0, 2);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('light-page', 'light-works');
    return () => {
      html.classList.remove('light-page', 'light-works');
    };
  }, []);

  return (
    <main className="fc-page">
      <article className="fc-article">
        <div className="fc-shell">
          <nav className="fc-breadcrumbs" aria-label="Breadcrumb" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b', marginBottom: 16 }}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/works/">Works</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{work.title}</span>
          </nav>

          <Link to="/works/" className="fc-back-link">
            ← Back to Selected Work
          </Link>

          {/* Discreet Founder Attribution Banner */}
          <aside className="fc-attribution-banner" aria-label="Founder Experience Attribution">
            <span className="fc-attribution-badge">FOUNDER EXPERIENCE</span>
            <p>
              This project was undertaken during my time at <strong>{work.organisation}</strong>. It
              reflects the founder’s professional experience and is not an engagement delivered by
              AuraLab.Design.
            </p>
          </aside>

          <header className="fc-header">
            <div className="fc-meta">
              <span>{work.number}</span>
              <span>/</span>
              <span>{work.category}</span>
              <span>/</span>
              <span>{work.attributionLine}</span>
            </div>
            <h1 className="fc-h1">{work.title}</h1>
            <p className="fc-summary">{work.summary}</p>

            {work.externalLinks && work.externalLinks.length > 0 && (
              <div className="fc-ext-links">
                {work.externalLinks.map((ext) => (
                  <a
                    key={ext.url}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fc-ext-link"
                  >
                    <span>{ext.label}</span>
                    <ArrowRightSvg size={14} />
                  </a>
                ))}
              </div>
            )}
          </header>

          {work.image && (
            <div className="fc-hero-media">
              <picture>
                <source type="image/webp" srcSet={work.image} />
                <img
                  src={work.fallbackImage || work.image}
                  alt={`${work.title} (${work.organisation}) — ${work.category} case study`}
                />
              </picture>
            </div>
          )}

          {work.confidentialityNote && (
            <div className="fc-nda-note" role="note">
              <strong>Confidentiality Note:</strong> {work.confidentialityNote}
            </div>
          )}

          <div className="fc-sections">
            <section className="fc-sec-row">
              <h2>01 / Project overview</h2>
              <p>{work.caseStudy.overview}</p>
            </section>

            <section className="fc-sec-row">
              <h2>02 / Organisation &amp; context</h2>
              <p>{work.caseStudy.context}</p>
            </section>

            <section className="fc-sec-row">
              <h2>03 / The challenge</h2>
              <p>{work.caseStudy.challenge}</p>
            </section>

            <section className="fc-sec-row">
              <h2>04 / Role &amp; contribution</h2>
              <p>{work.caseStudy.role}</p>
            </section>

            <section className="fc-sec-row">
              <h2>05 / Design approach</h2>
              <p>{work.caseStudy.approach}</p>
            </section>

            <section className="fc-sec-row">
              <h2>06 / Key decisions</h2>
              <ul className="fc-decisions-list">
                {work.caseStudy.keyDecisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="fc-sec-row">
              <h2>07 / Outcome &amp; impact</h2>
              <p>{work.caseStudy.outcome}</p>
            </section>

            <section className="fc-sec-row fc-sec-auralab">
              <h2>08 / What this brings to AuraLab today</h2>
              <div>
                <p className="fc-auralab-lead">{work.caseStudy.auraLabConnection}</p>
                <p className="fc-auralab-bridge">
                  The experience behind this work informs how AuraLab approaches complex product and
                  AI adoption challenges today.
                </p>
                <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                  <RippleButton to="/contact/" className="btn btn-dark">
                    Let’s shape what’s next
                  </RippleButton>
                  <Link to="/services/ai-product-design/" className="fc-ext-link">
                    <span>AI Product Design</span>
                    <ArrowRightSvg size={14} />
                  </Link>
                  <Link to="/services/product-design/" className="fc-ext-link">
                    <span>Digital Product Design</span>
                    <ArrowRightSvg size={14} />
                  </Link>
                  <Link to="/ai-adoption/" className="fc-ext-link">
                    <span>AI Adoption by Design</span>
                    <ArrowRightSvg size={14} />
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <section className="fc-more">
            <div className="fc-more-head">
              <h2>More from the founder archive</h2>
              <Link to="/works/" className="fc-ext-link">
                <span>View all works</span>
                <ArrowRightSvg size={14} />
              </Link>
            </div>

            <div className="fc-more-grid">
              {moreWorks.map((m) => (
                <Link key={m.slug} to={`/works/${m.slug}/`} className="fc-more-card">
                  <span className="fc-attribution-badge">FOUNDER EXPERIENCE</span>
                  <h3>{m.title}</h3>
                  <p>{m.attributionLine}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
};
