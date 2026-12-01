import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FOUNDER_WORKS, FounderWorkItem } from '../data/founderWorksData';
import { ArrowRightSvg } from '../components/SvgIcons';
import './WorksPage.css';

const THICKNESS_LAYERS = [-1.47, -0.73, 0, 0.73, 1.47];

const CommunicationPlansBg: React.FC = () => (
  <div className="cyl-comms-bg" aria-hidden="true">
    <svg viewBox="0 0 200 60" className="cyl-comms-spark" preserveAspectRatio="none">
      <path
        d="M0,44 C16,52 30,20 46,30 C62,40 78,50 94,36 C110,22 126,18 142,26 C158,34 174,44 200,12"
        fill="none"
        stroke="#59a6ff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

const CardBackgroundMedia: React.FC<{ work: FounderWorkItem }> = ({ work }) => {
  if (work.customVisual === 'communication-plans') {
    return <CommunicationPlansBg />;
  }
  if (!work.image) return null;
  return (
    <picture>
      <source type="image/webp" srcSet={work.image} />
      <img
        src={work.fallbackImage || work.image}
        alt={`${work.title} (${work.organisation}) — ${work.category} case study`}
        className="cyl-bg-img"
        loading="eager"
        decoding="async"
      />
    </picture>
  );
};

export const WorksPage: React.FC = () => {
  const navigate = useNavigate();
  const cardCount = FOUNDER_WORKS.length;
  const trackRef = useRef<HTMLElement>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);

  // Scroll-driven circular carousel progress (target + smoothed)
  const progress = useRef<number>(0);
  const targetProgress = useRef<number>(0);

  // Track mouse coordinates for interactive 3D parallax tilt with inertia damping
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const [metrics, setMetrics] = useState({
    cardW: 420,
    cardH: 264, // 1.5925 volumetric card ratio
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ry = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const heightFactor = Math.min(1.0, Math.max(0.65, h / 850));
      let cardW = Math.round((w * 0.22 + 150) * heightFactor);
      cardW = Math.min(440, Math.max(240, cardW));
      const cardH = Math.round(cardW / 1.5925);
      setMetrics({ cardW, cardH });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateTargetFromScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const denom = Math.max(1, track.offsetHeight - window.innerHeight);
      const frac = Math.min(1, Math.max(0, -rect.top / denom));
      targetProgress.current = frac * (cardCount - 1);
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });

    const renderLoop = () => {
      // Smoothly interpolate carousel progress towards scroll position
      progress.current +=
        (targetProgress.current - progress.current) * (prefersReducedMotion ? 1 : 0.12);

      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

      const cards = cardsRefs.current;
      const h = window.innerHeight;
      const { cardH } = metrics;

      const continuousProgress = progress.current;
      const roundedIndex = Math.round(continuousProgress);
      const diffFromRound = continuousProgress - roundedIndex;

      // Magnetic dwell curve: brief calm pause at front center before accelerating to next card
      const easedDiff =
        (Math.sign(diffFromRound) * Math.pow(Math.abs(diffFromRound) * 2, 4.2)) / 2;
      const virtualActiveIndex = roundedIndex + easedDiff;

      for (let i = 0; i < cardCount; i++) {
        const card = cards[i];
        if (!card) continue;

        // Linear sequence: 01 at focus initially, 02..07 floating below in order
        const offset = i - virtualActiveIndex;
        const absOffset = Math.abs(offset);
        const sign = Math.sign(offset);

        if (absOffset > 3.0) {
          card.style.visibility = 'hidden';
          continue;
        }
        card.style.visibility = 'visible';

        const gap = 36;
        const peekAmount = -55;
        const D = 1350;

        let y = 0;
        let z = 0;
        let rot = 0;

        if (absOffset <= 1) {
          const t = absOffset;
          const easedT = t * t * (3 - 2 * t);
          const targetY = cardH + gap;
          y = sign * (easedT * targetY);
          z = 400 + easedT * (220 - 400);
          rot = easedT * 132;
        } else if (absOffset <= 2) {
          const t = absOffset - 1;
          const easedT = t * t * (3 - 2 * t);
          const yStart = cardH + gap;
          const zStart = 220;
          const rotStart = 132;
          const zEnd = -60;
          const rotEnd = 175;
          const sEnd = D / (D - zEnd);
          const yEnd = (h / 2 - peekAmount) / sEnd - cardH / 2;
          y = sign * (yStart + easedT * (yEnd - yStart));
          z = zStart + easedT * (zEnd - zStart);
          rot = rotStart + easedT * (rotEnd - rotStart);
        } else {
          const t = Math.min(absOffset - 2, 1);
          const easedT = t * t * (3 - 2 * t);
          const zStart = -60;
          const rotStart = 175;
          const zEnd3 = -250;
          const rotEnd3 = 195;
          const sEnd2 = D / (D - zStart);
          const yEnd2 = (h / 2 - peekAmount) / sEnd2 - cardH / 2;
          const sEnd3 = D / (D - zEnd3);
          const yEnd3 = (h / 2 + 100) / sEnd3 + cardH / 2;
          y = sign * (yEnd2 + easedT * (yEnd3 - yEnd2));
          z = zStart + easedT * (zEnd3 - zStart);
          rot = rotStart + easedT * (rotEnd3 - rotStart);
        }

        const localCardRotation = sign * rot;
        const centerFactor = Math.max(0, 1 - absOffset);

        const maxTiltY = 15;
        const maxTiltX = 12;
        const activeTiltX = prefersReducedMotion ? 0 : -mouse.current.y * maxTiltX * centerFactor;
        const activeTiltY = prefersReducedMotion ? 0 : mouse.current.x * maxTiltY * centerFactor;

        const totalRotX = localCardRotation + activeTiltX;
        const totalRotY = activeTiltY;

        card.style.zIndex = Math.round(z).toString();
        card.style.opacity = '1';
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(
          2
        )}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(
          2
        )}deg) rotateZ(-3deg)`;
      }
    };

    const tick = () => {
      renderLoop();
      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId.current);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
    };
  }, [cardCount, metrics]);

  return (
    <main className="cyl-works-main">
      <header className="works-editorial-header">
        <div className="works-editorial-shell">
          <span className="works-editorial-kicker">/ FOUNDER PORTFOLIO ARCHIVE</span>
          <h1 className="works-editorial-h1">
            Selected work across enterprise AI, product UX, and complex systems.
          </h1>
          <p className="works-editorial-sub">
            Prior founder engagements by Vikram across Microsoft, Google, and McKinsey &amp;
            Company. Scroll the 3D archive or browse the indexed case studies below.
          </p>
        </div>
      </header>

      <section
        ref={trackRef}
        className="cyl-scroll-track"
        aria-label="Selected Founder Work 3D Carousel"
      >
        <div className="cyl-stage">
          {/* 3D perspective camera space */}
        <div className="cyl-camera" style={{ perspective: '1350px' }}>
          {/* Dynamic 3D coordinate viewport */}
          <div
            className="cyl-viewport"
            style={{
              width: `${metrics.cardW}px`,
              height: `${metrics.cardH}px`,
              transformStyle: 'preserve-3d',
            }}
          >
            {FOUNDER_WORKS.map((work, i) => (
              <div
                key={work.slug}
                ref={(el) => {
                  cardsRefs.current[i] = el;
                }}
                onClick={() => navigate(`/works/${work.slug}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/works/${work.slug}`);
                  }
                }}
                aria-label={`${work.title} — ${work.attributionLine}. Open case study`}
                className="cyl-card-root"
                style={{
                  width: `${metrics.cardW}px`,
                  height: `${metrics.cardH}px`,
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'visible',
                }}
              >
                {THICKNESS_LAYERS.map((zOffset, layerIdx) => {
                  const isFrontFace = layerIdx === THICKNESS_LAYERS.length - 1;
                  const isBackFace = layerIdx === 0;

                  // Middle structural slices for volumetric 3D thickness
                  if (!isFrontFace && !isBackFace) {
                    return (
                      <div
                        key={layerIdx}
                        className="cyl-slice-mid"
                        style={{ transform: `translateZ(${zOffset}px)` }}
                      />
                    );
                  }

                  // Front face: Authentic AuraLab Founder Work content
                  if (isFrontFace) {
                    return (
                      <div
                        key={layerIdx}
                        className="cyl-face cyl-face-front"
                        style={{
                          transform: `translateZ(${zOffset}px)`,
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        <CardBackgroundMedia work={work} />
                        <div className="cyl-front-scrim" />

                        <div className="cyl-front-content">
                          <div className="cyl-front-top">
                            <span className="cyl-provenance">
                              FOUNDER EXPERIENCE · {work.organisation}
                            </span>
                            <span className="cyl-num">{work.number}</span>
                          </div>

                          <div className="cyl-front-mid">
                            {/* Metallic Chip Accent (reference motif) */}
                            <svg
                              className="cyl-chip-svg"
                              viewBox="0 0 60 60"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M20 8H40V14C40.0016 14.5299 40.2128 15.0377 40.5875 15.4125C40.9623 15.7872 41.4701 15.9984 42 16H59V24H42C41.4701 24.0016 40.9623 24.2128 40.5875 24.5875C40.2128 24.9623 40.0016 25.4701 40 26V52H20V8ZM18 8H8.00039C4.47435 8 1.56576 10.6083 1.08 14H18V8ZM1 16V24V26V34V36V44H18V36H1V34H18V26H1V24H18V16H1ZM1.08 46C1.56576 49.3917 4.47435 52 8.00039 52H18V46H1.08ZM42 14V8H52.0004C55.5264 8 58.4342 10.6084 58.92 14H42ZM59 26H42V34H59V26ZM59 36H42V44H59V36ZM52.0004 52H42V46H58.92C58.4342 49.3916 55.5264 52 52.0004 52Z"
                                fill={`url(#cylChip_${i})`}
                              />
                              <defs>
                                <linearGradient
                                  id={`cylChip_${i}`}
                                  x1="30"
                                  y1="8"
                                  x2="30"
                                  y2="52"
                                  gradientUnits="userSpaceOnUse"
                                >
                                  <stop stopColor="white" />
                                  <stop offset="1" stopColor="#999999" />
                                </linearGradient>
                              </defs>
                            </svg>

                            <h2 className="cyl-title">{work.title}</h2>
                            <p className="cyl-summary">{work.summary}</p>
                          </div>

                          <div className="cyl-front-bottom">
                            <span className="cyl-cta">Explore case study →</span>
                            <div className="cyl-circles" aria-hidden="true">
                              <span />
                              <span />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Back face: blurred project visual + magnetic stripe + monospace provenance
                  return (
                    <div
                      key={layerIdx}
                      className="cyl-face cyl-face-back"
                      style={{
                        transform: `translateZ(${zOffset}px) rotateX(180deg)`,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <div className="cyl-back-blur">
                        <CardBackgroundMedia work={work} />
                      </div>
                      <div className="cyl-mag-stripe" />
                      <div className="cyl-back-meta">
                        <div className="cyl-back-line1">
                          {work.number} · {work.category}
                        </div>
                        <div className="cyl-back-line2">
                          <span>{work.attributionLine}</span>
                          <span>•</span>
                          <span>NOT AN AURALAB CLIENT ENGAGEMENT</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      <section className="works-archive-index" aria-labelledby="works-index-heading">
        <div className="works-archive-shell">
          <div className="works-archive-head">
            <span className="works-editorial-kicker">/ COMPLETE ARCHIVE INDEX</span>
            <h2 id="works-index-heading" className="works-archive-h2">
              All founder case studies
            </h2>
          </div>

          <div className="works-archive-grid">
            {FOUNDER_WORKS.map((work) => (
              <Link key={work.slug} to={`/works/${work.slug}/`} className="works-archive-card">
                <div className="works-archive-card-top">
                  <span>{work.number} · {work.organisation}</span>
                  <span>{work.category}</span>
                </div>
                <h3>{work.title}</h3>
                <p>{work.summary}</p>
                <span className="works-archive-cta">
                  Read case study <ArrowRightSvg size={14} />
                </span>
              </Link>
            ))}
          </div>

          <div className="works-archive-services">
            <p>Looking to apply this experience to your current product?</p>
            <div className="works-archive-links">
              <Link to="/services/product-design/">
                Digital Product Design <ArrowRightSvg size={14} />
              </Link>
              <Link to="/services/ai-product-design/">
                AI Product Design <ArrowRightSvg size={14} />
              </Link>
              <Link to="/ai-adoption/">
                AI Adoption by Design <ArrowRightSvg size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
