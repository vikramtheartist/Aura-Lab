import React, { useEffect, useRef, useState } from 'react';
import { BENEFIT_CARDS, ServiceCardItem } from '../data/siteData';
import { clamp } from '../utils/scrollEffects';
import { assetUrl } from '../utils/assetUrl';
import './ServiceShowcaseSection.css';

const StageIconSvg: React.FC<{ motif: ServiceCardItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'early-stage':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M14.5 3.5C17.5 3.5 20.5 6.5 20.5 9.5C18 12.5 14 15 11 16L8 13C9 10 11.5 6 14.5 3.5Z"
            stroke="#c4b5fd"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9.5 14.5L5.5 18.5M7 11.5L4.5 12.5L6 15M12.5 17L11.5 19.5L9 18" stroke="#c4b5fd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="9" r="1.5" fill="#DFFC53" />
        </svg>
      );
    case 'growth':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 18.5H20" stroke="#f0abfc" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.5 18.5V14.5M10.5 18.5V12M14.5 18.5V9.5M18.5 18.5V6.5" stroke="#f0abfc" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 10.5L11.5 7L15 8.5L19 4.5" stroke="#DFFC53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'enterprise':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="9" height="15" rx="1.5" stroke="#fde047" strokeWidth="1.5" />
          <path d="M13 10H19.5C20.05 10 20.5 10.45 20.5 11V20H13" stroke="#fde047" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M7 9H10M7 12.5H10M7 16H10M16 13.5H17.5M16 16.5H17.5" stroke="#fde047" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'digital-marketing':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 13.5V10.5C4 9.95 4.45 9.5 5 9.5H8.5L16.5 5.2V18.8L8.5 14.5H5C4.45 14.5 4 14.05 4 13.5Z"
            stroke="#5eead4"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M8 14.5L9.5 19" stroke="#5eead4" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M19.5 9.5C20.2 10.2 20.6 11.1 20.6 12C20.6 12.9 20.2 13.8 19.5 14.5" stroke="#DFFC53" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
};

const CapabilityIconSvg: React.FC<{
  icon: ServiceCardItem['capabilities'][number]['icon'];
}> = ({ icon }) => {
  switch (icon) {
    case 'sparkle':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M9 2L10.4 6.6L15 8L10.4 9.4L9 14L7.6 9.4L3 8L7.6 6.6L9 2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <circle cx="14.5" cy="13.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'layers':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M9 3L15.5 6.5L9 10L2.5 6.5L9 3Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M2.5 9.5L9 13L15.5 9.5M2.5 12.5L9 16L15.5 12.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pen':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M12.5 3.5L14.5 5.5L6 14H4V12L12.5 3.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        </svg>
      );
    case 'launch':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
          <path d="M2 14.5H16" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case 'cube':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M9 2.5L14.8 5.8V12.2L9 15.5L3.2 12.2V5.8L9 2.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M3.2 5.8L9 9L14.8 5.8M9 9V15.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'trend':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M2.5 12.5L7 8L10 10.5L15.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11.5 5H15.5V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'users':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="7" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="12" cy="7.5" r="1.7" stroke="currentColor" strokeWidth="1.25" />
          <path d="M3 14.2C3 11.9 4.8 10.5 7 10.5C9.2 10.5 11 11.9 11 14.2M11 14.2H15C15 12.4 13.7 11.2 12 11.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'code':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M6 5.5L2.8 9L6 12.5M12 5.5L15.2 9L12 12.5M10 4.5L8 13.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'megaphone':
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M3 10.2V7.8C3 7.36 3.36 7 3.8 7H6.5L12.8 3.8V14.2L6.5 11H3.8C3.36 11 3 10.64 3 10.2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M6 11L7.2 14.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
  }
};

export const ServiceShowcaseSection: React.FC = () => {
  const benefitsRef = useRef<HTMLElement>(null);
  const skaterStageRef = useRef<HTMLDivElement>(null);
  const cardsRunwayRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const totalCards = BENEFIT_CARDS.length;

  useEffect(() => {
    const benEl = benefitsRef.current;
    if (!benEl) return;
    const benefitCards = Array.from(benEl.querySelectorAll<HTMLElement>('.benefit-card'));
    const cardCenters = [0.24, 0.41, 0.58, 0.75];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isRunning = false;
    let targetTrain = 0;
    let currentTrain = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const updateSkate = () => {
      const skaterStage = skaterStageRef.current;
      if (!skaterStage) {
        isRunning = false;
        return;
      }

      if (prefersReducedMotion || window.innerWidth <= 767) {
        skaterStage.style.transform = '';
        skaterStage.style.opacity = '';
        skaterStage.style.visibility = '';
        benEl.style.setProperty('--exit-fade', '0');
        currentTrain = targetTrain;
        isRunning = false;
        return;
      }

      currentTrain += (targetTrain - currentTrain) * 0.12;
      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      // Subtle in-place cursor depth without flying away on scroll
      const cursorX = currentMouseX * 14;
      const cursorY = currentMouseY * 10;

      // Fade out in place together with the "Zero to Hero. Idea to Impact." title after Digital Marketing
      const fadeRaw = clamp((currentTrain - 0.7) / 0.26, 0, 1);
      const exitFade = Number(Math.pow(fadeRaw, 1.35).toFixed(3));
      const astroOpacity = Number((1 - exitFade).toFixed(3));

      benEl.style.setProperty('--exit-fade', String(exitFade));

      if (astroOpacity <= 0.01) {
        skaterStage.style.opacity = '0';
        skaterStage.style.visibility = 'hidden';
      } else {
        skaterStage.style.visibility = 'visible';
        skaterStage.style.opacity = String(astroOpacity);
        skaterStage.style.transform = `translate3d(${cursorX.toFixed(2)}px, ${cursorY.toFixed(2)}px, 0)`;
      }

      const isScrollMoving = Math.abs(targetTrain - currentTrain) >= 0.0005;
      const isMouseMoving =
        Math.abs(targetMouseX - currentMouseX) >= 0.001 ||
        Math.abs(targetMouseY - currentMouseY) >= 0.001;

      if (isScrollMoving || isMouseMoving) {
        rafId = requestAnimationFrame(updateSkate);
      } else {
        isRunning = false;
      }
    };

    const scheduleSkate = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(updateSkate);
      }
    };

    const onScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const winH = window.innerHeight;
      const isMobile = window.innerWidth <= 767;
      const runwayEl = isMobile && cardsRunwayRef.current ? cardsRunwayRef.current : benEl;
      const rect = runwayEl.getBoundingClientRect();
      const elTop = scrollTop + rect.top;
      const denom = Math.max(1, runwayEl.offsetHeight - winH);
      const p = ((scrollTop - elTop) / denom) * totalCards;
      const overall = p <= 0 ? 0 : p < totalCards ? p / totalCards : 1;
      const trainProgress = clamp((p - 0.1) / (totalCards - 0.1), 0, 1);

      benEl.style.setProperty('--percent', overall.toFixed(4));
      benEl.style.setProperty('--train-progress', trainProgress.toFixed(4));
      benEl.style.setProperty('--percent1', clamp(p, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent2', clamp(p - 1, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent3', clamp(p - 2, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent4', clamp(p - 3, 0, 1).toFixed(4));

      benefitCards.forEach((card, idx) => {
        const centerT = cardCenters[idx] ?? 0.5;
        const dist = (trainProgress - centerT) / 0.28;
        const clampedAbs = Math.min(1.3, Math.abs(dist));
        const arcY = Math.pow(clampedAbs, 2) * 22;
        const scale = 1.02 - Math.min(1, Math.abs(dist)) * 0.048;
        const baseAngle = BENEFIT_CARDS[idx]?.angle ?? 0;
        const fanAngle = baseAngle * (0.45 + 0.55 * Math.min(1, Math.abs(dist))) - dist * 2.1;

        card.style.setProperty('--arc-y', `${arcY.toFixed(2)}px`);
        card.style.setProperty('--card-scale', scale.toFixed(4));
        card.style.setProperty('--card-rot', `${fanAngle.toFixed(2)}deg`);
      });

      const closestIdx = Math.min(
        totalCards - 1,
        Math.max(0, Math.floor(trainProgress * totalCards))
      );
      setActiveServiceIdx((prev) => (prev === closestIdx ? prev : closestIdx));

      targetTrain = trainProgress;
      scheduleSkate();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = benEl.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      targetMouseX = Math.max(-1, Math.min(1, (e.clientX - cx) / cx));
      targetMouseY = Math.max(-1, Math.min(1, (e.clientY - cy) / cy));
      scheduleSkate();
    };

    onScroll();
    updateSkate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [totalCards]);

  return (
    <section ref={benefitsRef} id="product-design-ai-innovation" className="startups-benefits">
      <div className="startups-benefits-sticky">
        <div className="startups-benefits-rocket">
          <div ref={skaterStageRef} className="startups-benefits-skater-stage">
            <picture>
              <source
                type="image/avif"
                srcSet={`${assetUrl('sunflower-astronaut-480.avif')} 480w, ${assetUrl('sunflower-astronaut.avif')} 1024w`}
                sizes="(max-width: 767px) 78vw, 28vw"
              />
              <source
                type="image/webp"
                srcSet={`${assetUrl('sunflower-astronaut-480.webp')} 480w, ${assetUrl('sunflower-astronaut.webp')} 1024w`}
                sizes="(max-width: 767px) 78vw, 28vw"
              />
              <img
                src={assetUrl('Sunflower%20Astronaut.png')}
                alt=""
                aria-hidden="true"
                className="startups-benefits-skater"
                width={1024}
                height={1536}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>

        <div className="startups-benefits-head">
          <h2>
            <span className="startups-benefits-line">Every stage has a</span>
            <span className="startups-benefits-line startups-benefits-accent">design story.</span>
          </h2>
          <p className="startups-benefits-lead">
            Big ambitions deserve thoughtful design.
          </p>
          <p className="startups-benefits-desc">
            From first ideas to established products, we turn business challenges into meaningful
            digital experiences.
          </p>
          <div className="service-progress-indicator" aria-live="polite">
            <span>{String(activeServiceIdx + 1).padStart(2, '0')}</span>
            <span className="service-progress-sep">/</span>
            <span className="service-progress-total">{String(totalCards).padStart(2, '0')}</span>
          </div>
        </div>

        <div ref={cardsRunwayRef} className="startups-benefits-cards-runway">
          <div className="startups-benefits-cards-pin">
            <div className="service-progress-indicator service-progress-indicator--mobile" aria-live="polite">
              <span>{String(activeServiceIdx + 1).padStart(2, '0')}</span>
              <span className="service-progress-sep">/</span>
              <span className="service-progress-total">{String(totalCards).padStart(2, '0')}</span>
            </div>

            <div className="startups-benefits-cards">
              {BENEFIT_CARDS.map((card, idx) => (
                <article
                  key={card.id}
                  className={`benefit-card ${card.id}`}
                  style={{
                    background: card.bg,
                    border: card.border,
                    color: card.color,
                    boxShadow: `0 28px 80px rgba(0, 0, 0, 0.52), 0 0 42px ${card.glow}`,
                    ['--angle' as string]: `${card.angle}deg`,
                    ['--yOffset' as string]: `${(idx % 2 === 0 ? -1 : 1) * 18}px`,
                    ['--cardIdx' as string]: idx,
                    zIndex: idx + 1,
                  }}
                >
                  <div className="stage-card-header">
                    <div className="stage-card-badge">
                      <StageIconSvg motif={card.motif} />
                    </div>
                    <span className="stage-card-label">{card.stage}</span>
                  </div>

                  <div className="stage-card-ruler" aria-hidden="true" />

                  <h3 className="stage-card-headline">
                    {card.headlineLine1}
                    <br />
                    <em className="stage-card-emphasis">{card.headlineLine2}</em>
                  </h3>

                  <ul className="stage-card-capabilities">
                    {card.capabilities.map((cap) => (
                      <li key={cap.label} className="stage-card-cap-row">
                        <span className="stage-card-cap-icon">
                          <CapabilityIconSvg icon={cap.icon} />
                        </span>
                        <span>{cap.label}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
