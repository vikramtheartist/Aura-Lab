import React from 'react';
import { Link } from 'react-router-dom';
import { PHILOSOPHY_PRINCIPLES, PROCESS_STAGES } from '../data/aboutData';
import { RippleButton } from '../components/RippleButton';
import { ArrowRightSvg } from '../components/SvgIcons';
import { assetUrl } from '../utils/assetUrl';
import './AboutPage.css';

export const AboutPage: React.FC = () => {

  return (
    <div className="about-page">
      <main>
        <section className="about-intro" aria-labelledby="about-studio-title">
          {/* Left Sticky Column — Founder Portrait & Studio Attribution */}
          <aside className="about-portrait-wrap">
            <div className="about-portrait">
              <img
                src={assetUrl('IMG/Vikram.png')}
                alt="Portrait of Vikram, Founder of AuraLab.Design"
              />
            </div>

            <div className="about-person-card">
              <h2>Vikram</h2>
              <p>Founder, AuraLab.Design</p>
              <span className="about-founder-note">
                18+ years across Microsoft, Google, McKinsey &amp; Oracle. Featured portfolio work
                reflects founder experience prior to AuraLab.
              </span>
              <div className="about-person-links">
                <a
                  href="https://www.linkedin.com/in/vikramtheartist"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>LinkedIn</span>
                  <ArrowRightSvg size={13} />
                </a>
                <Link to="/works">
                  <span>Selected work</span>
                  <ArrowRightSvg size={13} />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Editorial Column — Studio Story */}
          <div className="about-copy-column">
            {/* Section 01 — The Studio */}
            <p className="about-eyebrow">THE STUDIO BEHIND THE WORK</p>
            <h1 id="about-studio-title" className="about-identity-title">
              <span>Founder-led design</span>
              <em>for meaningful adoption.</em>
            </h1>

            <p>
              AuraLab.Design is a founder-led Product Design &amp; AI Innovation Studio helping
              ambitious companies transform complex technology into clear, useful and adopted
              experiences.
            </p>
            <p>
              Vikram leads strategy, creative direction and high-value client engagements directly,
              supported by a lean specialist delivery network—without bloated agency layers or
              in-house engineering overhead.
            </p>
            <p className="about-lead-accent">
              We believe innovation only matters when people understand it, trust it and use it in
              everyday life.
            </p>

            {/* Section 02 — The Founder */}
            <div className="about-section-block" aria-labelledby="about-founder-title">
              <p className="about-facts-label">THE FOUNDER</p>
              <h2 id="about-founder-title" className="about-subhead">
                Built through experience.
                <br />
                <span>Shaped for what&apos;s next.</span>
              </h2>
              <p>
                AuraLab is founded on a perspective shaped by more than 18 years of designing digital
                products, leading teams and solving complex challenges across global organisations.
              </p>
              <p>
                My experience spans Microsoft, Google, McKinsey and Oracle — working across
                enterprise products, AI experiences, collaboration, security and digital
                transformation.
              </p>
              <p>
                That experience informs how AuraLab approaches every engagement: with strategic
                clarity, design craft and a deep understanding of how products succeed in the real
                world.
              </p>

              <p className="about-facts-label about-exp-label">FOUNDER EXPERIENCE ACROSS</p>
              <div className="about-companies" aria-label="Founder previous experience">
                <span>
                  <svg viewBox="0 0 30 30" aria-label="Microsoft" role="img">
                    <rect x="0" y="0" width="13.5" height="13.5" />
                    <rect x="16.5" y="0" width="13.5" height="13.5" />
                    <rect x="0" y="16.5" width="13.5" height="13.5" />
                    <rect x="16.5" y="16.5" width="13.5" height="13.5" />
                  </svg>
                </span>
                <span className="about-company-wordmark">Google</span>
                <span className="about-company-wordmark">McKinsey &amp; Company</span>
                <span className="about-company-wordmark">Oracle</span>
              </div>

              <div className="about-fact-grid">
                <div>
                  <strong>18+ years</strong>
                  <small>Product design &amp; leadership</small>
                </div>
                <div>
                  <strong>Dubai · UAE · GCC · UK · Europe</strong>
                  <small>International founder-led studio reach</small>
                </div>
              </div>
            </div>

            {/* Section 03 — Our Philosophy */}
            <div className="about-section-block" aria-labelledby="about-philosophy-title">
              <p className="about-facts-label">OUR PHILOSOPHY</p>
              <h2 id="about-philosophy-title" className="about-subhead">
                Better technology should make better lives.
              </h2>
              <p className="about-philosophy-intro">
                Our philosophy is simple: technology should create possibility, empower people and
                make meaningful progress accessible.
              </p>

              <div className="about-principles">
                {PHILOSOPHY_PRINCIPLES.map((item) => (
                  <div className="about-principle" key={item.number}>
                    <span>{item.number}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.copy}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 04 — Our Point of View */}
            <div className="about-section-block" aria-labelledby="about-pov-title">
              <p className="about-facts-label">OUR POINT OF VIEW</p>
              <h2 id="about-pov-title" className="about-pov-title">
                AI is getting smarter.
                <br />
                <em className="about-lime">Adoption isn&apos;t.</em>
              </h2>
              <p>
                AI capabilities are advancing rapidly. But many products, teams and organisations
                are still struggling to translate that intelligence into everyday value.
              </p>
              <p>
                The challenge is no longer only what AI can do. It is whether people understand it,
                trust it, know when to use it and build new habits around it.
              </p>
              <p>
                AuraLab exists to help close that gap. We design the human adoption layer between
                intelligent technology and meaningful impact.
              </p>
              <p className="about-lead-accent">
                This is our distinctive perspective — and the foundation of our work.
              </p>
            </div>

            {/* Section 05 — How We Work */}
            <div className="about-section-block" aria-labelledby="about-process-title">
              <p className="about-facts-label">HOW WE WORK</p>
              <h2 id="about-process-title" className="about-subhead">
                From possibility to progress.
              </h2>

              <div className="about-principles">
                {PROCESS_STAGES.map((stage) => (
                  <div className="about-principle" key={stage.number}>
                    <span>{stage.number}</span>
                    <div>
                      <strong>{stage.title}</strong>
                      <small>{stage.copy}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 06 — Closing Statement */}
        <section className="about-closing" aria-labelledby="about-closing-title">
          <div className="about-closing-content">
            <h2 id="about-closing-title">Make intelligence matter.</h2>
            <p className="about-closing-subtitle">
              We help ambitious teams create products that are understood, trusted and used. Because
              the future of AI will not be defined by intelligence alone — it will be defined by the
              people who adopt it and the progress they make with it.
            </p>
            <p className="about-closing-prompt">Let&apos;s build what comes next.</p>
            <div className="about-closing-cta" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
              <RippleButton to="/contact/" className="btn about-btn-lime">
                Let&apos;s talk
              </RippleButton>
              <RippleButton to="/services/digital-products/" className="btn btn-dark">
                Digital Products
              </RippleButton>
              <RippleButton to="/services/product-adoption/" className="btn btn-dark">
                Product Adoption
              </RippleButton>
              <RippleButton to="/locations/dubai/" className="btn btn-dark">
                Dubai &amp; UAE
              </RippleButton>
            </div>
          </div>

          <div className="about-closing-rule">
            <span>PRODUCT THINKING · HUMAN BEHAVIOUR · INTELLIGENT TECHNOLOGY · ADOPTION</span>
          </div>
        </section>
      </main>
    </div>
  );
};
