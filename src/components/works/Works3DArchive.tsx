import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FOUNDER_WORKS } from '../../data/founderWorksData';
import { WorkMediaVisual } from './WorkMediaVisual';

const THICKNESS_LAYERS = [-1.47, -0.73, 0, 0.73, 1.47];

export const Works3DArchive: React.FC = () => {
  const cardCount = FOUNDER_WORKS.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const frameId = useRef<number>(0);

  const progress = useRef<number>(0);
  const targetProgress = useRef<number>(0);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isInView = useRef<boolean>(true);
  const isRunning = useRef<boolean>(false);

  const [metrics, setMetrics] = useState({
    cardW: 420,
    cardH: 264,
  });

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
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const trackEl = trackRef.current;

    const renderFrame = () => {
      frameId.current = 0;
      if (!isInView.current) {
        isRunning.current = false;
        return;
      }

      const dProg = targetProgress.current - progress.current;
      const dMx = mouse.current.targetX - mouse.current.x;
      const dMy = mouse.current.targetY - mouse.current.y;

      progress.current += dProg * (prefersReducedMotion ? 1 : 0.12);
      mouse.current.x += dMx * 0.08;
      mouse.current.y += dMy * 0.08;

      const cards = cardsRefs.current;
      const h = window.innerHeight;
      const { cardH } = metrics;

      const continuousProgress = progress.current;
      const roundedIndex = Math.round(continuousProgress);
      const diffFromRound = continuousProgress - roundedIndex;
      const easedDiff =
        (Math.sign(diffFromRound) * Math.pow(Math.abs(diffFromRound) * 2, 4.2)) / 2;
      const virtualActiveIndex = roundedIndex + easedDiff;

      for (let i = 0; i < cardCount; i++) {
        const card = cards[i];
        if (!card) continue;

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

      const settled =
        Math.abs(targetProgress.current - progress.current) < 0.0005 &&
        Math.abs(mouse.current.targetX - mouse.current.x) < 0.0005 &&
        Math.abs(mouse.current.targetY - mouse.current.y) < 0.0005;

      if (!settled && isInView.current) {
        frameId.current = requestAnimationFrame(renderFrame);
      } else {
        isRunning.current = false;
      }
    };

    const scheduleRender = () => {
      if (!isInView.current) return;
      if (!isRunning.current) {
        isRunning.current = true;
        frameId.current = requestAnimationFrame(renderFrame);
      }
    };

    const updateTargetFromScroll = () => {
      if (!trackEl) return;
      const rect = trackEl.getBoundingClientRect();
      const denom = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const frac = Math.min(1, Math.max(0, -rect.top / denom));
      targetProgress.current = frac * (cardCount - 1);
      scheduleRender();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isInView.current) return;
      const rx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ry = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
      scheduleRender();
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
      scheduleRender();
    };

    let io: IntersectionObserver | null = null;
    if (trackEl) {
      io = new IntersectionObserver(
        ([entry]) => {
          isInView.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            updateTargetFromScroll();
          } else if (frameId.current) {
            cancelAnimationFrame(frameId.current);
            frameId.current = 0;
            isRunning.current = false;
          }
        },
        { threshold: 0, rootMargin: '120px 0px' }
      );
      io.observe(trackEl);
    }

    updateTargetFromScroll();
    scheduleRender();

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      io?.disconnect();
      if (frameId.current) cancelAnimationFrame(frameId.current);
      isRunning.current = false;
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cardCount, metrics]);

  return (
    <div ref={trackRef} className="cyl-scroll-track">
      <div className="cyl-stage">
        <div className="cyl-camera" style={{ perspective: '1350px' }}>
          <div
            className="cyl-viewport"
            style={{
              width: `${metrics.cardW}px`,
              height: `${metrics.cardH}px`,
              transformStyle: 'preserve-3d',
            }}
          >
            {FOUNDER_WORKS.map((work, i) => (
              <Link
                key={work.slug}
                ref={(el) => {
                  cardsRefs.current[i] = el;
                }}
                to={`/works/${work.slug}/`}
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

                  if (!isFrontFace && !isBackFace) {
                    return (
                      <div
                        key={layerIdx}
                        className="cyl-slice-mid"
                        style={{ transform: `translateZ(${zOffset}px)` }}
                      />
                    );
                  }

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
                        <WorkMediaVisual
                          work={work}
                          sizes="(max-width: 1024px) 360px, 440px"
                        />
                        <div className="cyl-front-scrim" />

                        <div className="cyl-front-content">
                          <div className="cyl-front-top">
                            <span className="cyl-provenance">{work.attributionLine}</span>
                            <span className="cyl-num">{work.number}</span>
                          </div>

                          <div className="cyl-front-mid">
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

                            <h3 className="cyl-title">{work.title}</h3>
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
                        <WorkMediaVisual
                          work={work}
                          sizes="360px"
                        />
                      </div>
                      <div className="cyl-mag-stripe" />
                      <div className="cyl-back-meta">
                        <div className="cyl-back-line1">
                          {work.number} · {work.category}
                        </div>
                        <div className="cyl-back-line2">
                          <span>{work.attributionLine}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Works3DArchive;
