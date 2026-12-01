import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ADOPTION_PRINCIPLES,
  ADOPTION_STAGES,
  FRICTION_POINTS,
  SCROLL_TRUTH_PHRASES,
  STUDIO_ARTIFACTS,
} from '../data/aiAdoptionData';
import {
  AdoptionSystemCanvas,
  FrictionSystemDiagram,
  StudioArtifactPreview,
} from '../components/AdoptionVisuals';
import { RippleButton } from '../components/RippleButton';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { ArrowRightSvg } from '../components/SvgIcons';
import { AI_ADOPTION_FAQS } from '../seo/routeMeta';
import './AiAdoptionPage.css';

const ADOPT_MODEL_PILLARS = [
  { letter: 'A', label: 'Aware', desc: 'Make AI value tangible inside daily work instead of abstract demos.' },
  { letter: 'D', label: 'Desire', desc: 'Lower first-step friction with contextual entry points and immediate wins.' },
  { letter: 'O', label: 'Open', desc: 'Earn calibrated trust through transparent sources, controls, and reversibility.' },
  { letter: 'P', label: 'Proficient', desc: 'Build repeatable fluency inside existing enterprise workflows and tools.' },
  { letter: 'T', label: 'Transform', desc: 'Turn individual habit into sustained organizational leverage.' },
];

gsap.registerPlugin(ScrollTrigger);

const STAGE_LABELS = ['Capability', 'Friction', 'Design', 'Adoption', 'Transformation'];

export const AiAdoptionPage: React.FC = () => {
  const pageRef = useRef<HTMLElement>(null);
  const stageProgressRef = useRef<number>(0);
  const frictionSectionRef = useRef<HTMLElement>(null);
  const studioSectionRef = useRef<HTMLElement>(null);

  const [activeStageLabel, setActiveStageLabel] = useState<number>(0);
  const [selectedFrictionIdx, setSelectedFrictionIdx] = useState<number>(0);
  const [showDesignResponse, setShowDesignResponse] = useState<boolean>(false);
  const [selectedArtifactIdx, setSelectedArtifactIdx] = useState<number>(0);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);

  const activeFriction = FRICTION_POINTS[selectedFrictionIdx] ?? FRICTION_POINTS[0];
  const activeArtifact = STUDIO_ARTIFACTS[selectedArtifactIdx] ?? STUDIO_ARTIFACTS[0];

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Scroll-reactive phrase-by-phrase illumination (grey -> white / lime)
      const phrases = gsap.utils.toArray<HTMLElement>('.adopt-scroll-phrase', root);
      phrases.forEach((phrase) => {
        const isLime = phrase.classList.contains('is-lime');
        gsap.fromTo(
          phrase,
          { color: 'rgba(255, 255, 255, 0.22)' },
          {
            color: isLime ? '#DFFC53' : '#FFFFFF',
            ease: 'none',
            scrollTrigger: {
              trigger: phrase,
              start: 'top 82%',
              end: 'top 46%',
              scrub: true,
            },
          }
        );
      });

      // 2. Masked headline clip-path reveals
      const maskedHeadlines = gsap.utils.toArray<HTMLElement>('.adopt-mask-reveal', root);
      maskedHeadlines.forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0.2 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // 3. Evolving 5-stage system progress across the entire page scroll
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const val = self.progress * 4;
          stageProgressRef.current = val;
          const idx = Math.min(4, Math.max(0, Math.round(val)));
          setActiveStageLabel((prev) => (prev !== idx ? idx : prev));
        },
      });

      // 4. Desktop sticky scroll-rolling ticker for Section 03 (Friction Points)
      const frictionEl = frictionSectionRef.current;
      if (frictionEl && window.innerWidth > 1023) {
        const maxIdx = FRICTION_POINTS.length - 1;
        ScrollTrigger.create({
          trigger: frictionEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            const rollPos = p * maxIdx;
            frictionEl.style.setProperty('--roll-pos', rollPos.toFixed(4));
            frictionEl.style.setProperty('--roll-pct', `${(p * 100).toFixed(2)}%`);
            const nextIdx = Math.min(maxIdx, Math.max(0, Math.round(rollPos)));
            setSelectedFrictionIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        });
      }

      // 5. Desktop sticky scroll-rolling ticker for Section 04 (Studio Artifacts)
      const studioEl = studioSectionRef.current;
      if (studioEl && window.innerWidth > 1023) {
        const maxIdx = STUDIO_ARTIFACTS.length - 1;
        ScrollTrigger.create({
          trigger: studioEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            const rollPos = p * maxIdx;
            studioEl.style.setProperty('--roll-pos', rollPos.toFixed(4));
            studioEl.style.setProperty('--roll-pct', `${(p * 100).toFixed(2)}%`);
            const nextIdx = Math.min(maxIdx, Math.max(0, Math.round(rollPos)));
            setSelectedArtifactIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const handleSelectFriction = (idx: number) => {
    setSelectedFrictionIdx(idx);
    setShowDesignResponse(false);
    const el = frictionSectionRef.current;
    if (el) {
      el.style.setProperty('--roll-pos', String(idx));
      el.style.setProperty('--roll-pct', `${((idx / (FRICTION_POINTS.length - 1)) * 100).toFixed(2)}%`);
    }
  };

  const handleSelectArtifact = (idx: number) => {
    setSelectedArtifactIdx(idx);
    const el = studioSectionRef.current;
    if (el) {
      el.style.setProperty('--roll-pos', String(idx));
      el.style.setProperty('--roll-pct', `${((idx / (STUDIO_ARTIFACTS.length - 1)) * 100).toFixed(2)}%`);
    }
  };

  return (
    <main ref={pageRef} className="adopt-page">
      {/* Continuous evolving visual system behind the story */}
      <AdoptionSystemCanvas stageProgressRef={stageProgressRef} />

      {/* Subtle stage indicator */}
      <aside className="adopt-stage-hud" aria-label="Story Progression">
        <span className="adopt-stage-hud-dot" />
        <span className="adopt-stage-hud-num">0{activeStageLabel + 1}</span>
        <span className="adopt-stage-hud-name">{STAGE_LABELS[activeStageLabel]}</span>
      </aside>

      {/* =========================================================
          01 — Quiet Introduction & Manifesto (Stage 01: Capability)
         ========================================================= */}
      <section className="adopt-hero" aria-labelledby="adopt-hero-title">
        <div className="adopt-shell adopt-hero-inner">
          <span className="adopt-kicker">/ 01 · AI ADOPTION BY DESIGN</span>

          <h1 id="adopt-hero-title" className="adopt-hero-h1">
            AI is getting smarter.
            <br />
            <span className="adopt-lime">Adoption isn&apos;t.</span>
          </h1>

          <div className="adopt-manifesto-lines">
            <p>Shipped the feature. Launched the platform.</p>
            <p className="adopt-dim">Yet workflows haven&apos;t changed.</p>
          </div>

          <p className="adopt-hero-thesis">
            The problem isn&apos;t whether AI can do more.
            <br />
            <span>It&apos;s whether people will do more with it.</span>
          </p>
        </div>
      </section>

      {/* =========================================================
          02 — Scroll-Reactive Truth (Stage 02: Friction)
         ========================================================= */}
      <section className="adopt-truth-section" aria-label="The Human Side of AI">
        <div className="adopt-shell">
          <span className="adopt-kicker">/ 02 · THE REAL PROBLEM</span>

          <div className="adopt-truth-flow">
            {SCROLL_TRUTH_PHRASES.map((phrase, i) => (
              <React.Fragment key={i}>
                <span className={`adopt-scroll-phrase ${phrase.lime ? 'is-lime' : ''}`}>
                  {phrase.text}
                </span>{' '}
                {phrase.breakAfter && <span className="adopt-phrase-break" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          03 — Scroll-Rolling Interactive Friction Experiment
         ========================================================= */}
      <section
        ref={frictionSectionRef}
        className="adopt-roll-section adopt-friction-roll"
        aria-labelledby="adopt-friction-title"
      >
        <div className="adopt-roll-sticky">
          <div className="adopt-shell">
            <div className="adopt-roll-grid">
              {/* Left: Rolling Ticker (like HomePage Our Priorities) */}
              <div className="adopt-roll-left">
                <span className="adopt-kicker">/ 03 · DIAGNOSTIC EXPERIMENT</span>
                <h2 id="adopt-friction-title" className="adopt-h2 adopt-mask-reveal">
                  Where does AI adoption get stuck?
                </h2>

                <div className="adopt-ticker-window" aria-live="polite">
                  <div className="adopt-ticker-track">
                    {FRICTION_POINTS.map((point) => (
                      <div key={point.id} className="adopt-ticker-item">
                        <span className="adopt-ticker-num">{point.index}</span>
                        <span className="adopt-ticker-title">{point.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="adopt-roll-progress">
                  <div className="adopt-roll-progress-bar" />
                </div>

                <div className="adopt-roll-pills" role="tablist" aria-label="Adoption Friction Points">
                  {FRICTION_POINTS.map((point, idx) => (
                    <button
                      key={point.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedFrictionIdx === idx}
                      className={`adopt-roll-pill ${selectedFrictionIdx === idx ? 'active' : ''}`}
                      onClick={() => handleSelectFriction(idx)}
                    >
                      {point.index}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Synced Friction System Diagram & Response */}
              <div className="adopt-friction-stage">
                <FrictionSystemDiagram point={activeFriction} bridged={showDesignResponse} />

                <div className="adopt-friction-copy">
                  <p className="adopt-friction-symptom">
                    {showDesignResponse ? activeFriction.bridgedOutcome : activeFriction.symptom}
                  </p>

                  <div className="adopt-friction-response-box">
                    <span className="adopt-mini-label">
                      {showDesignResponse ? 'AURALAB DESIGN RESPONSE' : 'WHY IT STALLS'}
                    </span>
                    <p>
                      {showDesignResponse
                        ? activeFriction.designResponse
                        : 'Capability exists, but the human path remains broken.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    className={`adopt-bridge-toggle ${showDesignResponse ? 'bridged' : ''}`}
                    onClick={() => setShowDesignResponse((v) => !v)}
                  >
                    {showDesignResponse ? 'Inspect friction state' : 'Preview AuraLab design response'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          04 — Scroll-Rolling Prompt-to-Design Studio Canvas
         ========================================================= */}
      <section
        ref={studioSectionRef}
        className="adopt-roll-section adopt-studio-roll"
        aria-labelledby="adopt-studio-title"
      >
        <div className="adopt-roll-sticky">
          <div className="adopt-shell">
            <div className="adopt-studio-top">
              <div>
                <span className="adopt-kicker">/ 04 · STUDIO PROCESS</span>
                <h2 id="adopt-studio-title" className="adopt-h2 adopt-mask-reveal">
                  We turn complex AI adoption challenges into{' '}
                  <span className="adopt-lime">tangible product experiences.</span>
                </h2>
              </div>

              <div className="adopt-prompt-bar">
                <span className="adopt-mini-label">STUDIO INQUIRY</span>
                <p className="adopt-prompt-text">
                  &ldquo;How might we help people confidently adopt AI in their everyday workflow?&rdquo;
                </p>
              </div>
            </div>

            <div className="adopt-roll-grid">
              {/* Left: Rolling Artifact Ticker (01..06) */}
              <div className="adopt-roll-left">
                <div className="adopt-ticker-window" aria-live="polite">
                  <div className="adopt-ticker-track">
                    {STUDIO_ARTIFACTS.map((art) => (
                      <div key={art.id} className="adopt-ticker-item">
                        <span className="adopt-ticker-num">{art.index}</span>
                        <span className="adopt-ticker-title">{art.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="adopt-roll-progress">
                  <div className="adopt-roll-progress-bar" />
                </div>

                <div className="adopt-roll-pills" role="tablist" aria-label="Design Artifacts">
                  {STUDIO_ARTIFACTS.map((art, idx) => (
                    <button
                      key={art.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedArtifactIdx === idx}
                      className={`adopt-roll-pill ${selectedArtifactIdx === idx ? 'active' : ''}`}
                      onClick={() => handleSelectArtifact(idx)}
                    >
                      {art.index} · {art.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Synced Studio Artifact Preview */}
              <StudioArtifactPreview artifact={activeArtifact} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05 — Guided Journey (Stages 03–05: Design -> Adoption -> Transform)
         ========================================================= */}
      <section className="adopt-section" aria-labelledby="adopt-journey-title">
        <div className="adopt-shell">
          <div className="adopt-section-head">
            <span className="adopt-kicker">/ 05 · HOW WE MOVE ADOPTION FORWARD</span>
            <h2 id="adopt-journey-title" className="adopt-h2 adopt-mask-reveal">
              From capability to confident adoption.
            </h2>
          </div>

          <div className="adopt-journey-strip">
            {ADOPTION_STAGES.map((stage, idx) => {
              const isActive = activeJourneyIdx === idx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  className={`adopt-journey-step ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveJourneyIdx(idx)}
                >
                  <span className="adopt-journey-num">{stage.number}</span>
                  <h3 className="adopt-journey-name">{stage.title}</h3>
                  <p className="adopt-journey-summary">{stage.summary}</p>
                </button>
              );
            })}
          </div>

          <div className="adopt-framework-wrap" aria-label="The ADOPT Behavioral Framework">
            <div className="adopt-framework-head">
              <span className="adopt-kicker">/ THE ADOPT BEHAVIORAL LENS</span>
              <p className="adopt-framework-note">
                Our ADOPT methodology complements AuraLab&apos;s{' '}
                <Link to="/services/product-design/">Product Design</Link> and{' '}
                <Link to="/services/ai-product-design/">AI Product UX</Link> services—helping
                organizations diagnose where adoption stalls and design experiences built to stick.
              </p>
            </div>
            <div className="adopt-framework-grid">
              {ADOPT_MODEL_PILLARS.map((item) => (
                <div key={item.letter} className="adopt-framework-card">
                  <span className="adopt-framework-letter">{item.letter}</span>
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          06 — Calm Principles
         ========================================================= */}
      <section className="adopt-section" aria-labelledby="adopt-principles-title">
        <div className="adopt-shell">
          <span className="adopt-kicker">/ 06 · OUR PHILOSOPHY</span>
          <h2 id="adopt-principles-title" className="adopt-h2 adopt-mask-reveal">
            Adoption doesn&apos;t happen because we ask people to change.
            <br />
            <span className="adopt-lime">It happens when we design a better reason to.</span>
          </h2>

          <ol className="adopt-principles-grid">
            {ADOPTION_PRINCIPLES.map((item, idx) => (
              <li key={item} className="adopt-principle-cell">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =========================================================
          07 — Founder Perspective & Credibility
         ========================================================= */}
      <section className="adopt-section" aria-labelledby="adopt-founder-title">
        <div className="adopt-shell adopt-founder-split">
          <div>
            <span className="adopt-kicker">/ 07 · FOUNDER PERSPECTIVE</span>
            <h2 id="adopt-founder-title" className="adopt-h2 adopt-mask-reveal">
              Designed from the inside.
              <br />
              Built for what comes next.
            </h2>
          </div>

          <div className="adopt-founder-body">
            <p className="adopt-founder-lead">
              AuraLab.Design is a founder-led product design and AI innovation studio built on
              experience across <strong>Microsoft</strong>, <strong>Google</strong>, and{' '}
              <strong>McKinsey</strong>.
            </p>
            <p>
              We&apos;ve seen firsthand that adoption isn&apos;t solved by a launch announcement. It
              is earned through useful experiences, human clarity, and continuous craft.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          08 — Closing Invitation
         ========================================================= */}
      <section className="adopt-closing" aria-labelledby="adopt-closing-title">
        <div className="adopt-shell">
          <span className="adopt-kicker">/ 08 · THE NEXT CHAPTER</span>
          <h2 id="adopt-closing-title" className="adopt-closing-h2 adopt-mask-reveal">
            The future of AI isn&apos;t just what it can do.
            <br />
            <span className="adopt-lime">It&apos;s what people can do with it.</span>
          </h2>

          <div className="adopt-closing-actions">
            <RippleButton to="/contact/" className="btn adopt-btn-lime">
              Let&apos;s make AI adoption happen.
            </RippleButton>
            <Link to="/services/ai-product-design/" className="adopt-closing-secondary">
              <span>Explore AI Product Design</span>
              <ArrowRightSvg size={16} />
            </Link>
            <Link to="/services/" className="adopt-closing-secondary">
              <span>Explore all engagements</span>
              <ArrowRightSvg size={16} />
            </Link>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ AI ADOPTION FAQ"
        heading="Questions on AI adoption & ADOPT."
        items={AI_ADOPTION_FAQS}
      />
    </main>
  );
};
