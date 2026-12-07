import React, { useEffect, useRef, useState } from 'react';
import type { StickyPhase } from '../../data/servicesCatalogData';
import { RefScrollBlurReveal } from './RefScrollBlurReveal';
import { RefMediaRenderer } from './RefMediaRenderer';

interface RefStickyShowcaseProps {
  phases: StickyPhase[];
  mode: 'capabilities' | 'whatWeDo' | 'combined';
}

export const RefStickyShowcase: React.FC<RefStickyShowcaseProps> = ({ phases, mode }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setActiveIndex(0);
    setOpenKey(null);
  }, [phases]);

  useEffect(() => {
    let rafId = 0;
    const updateActivePhase = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;
      const targetLine = vh * 0.48;
      let bestIndex = 0;
      let bestDistance = Infinity;

      phaseRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - targetLine);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIndex = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActivePhase);
    };

    updateActivePhase();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [phases]);

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="ref-gallery-vertical">
      <div className="ref-gallery-vertical__grid">
        {/* Desktop sticky left media */}
        <div className="ref-gallery-vertical__sticky-col">
          <div className="ref-gallery-vertical__media-frame ref-radius-media">
            {phases.map((phase, idx) => (
              <div
                key={`${phase.number}-${phase.title}`}
                className={`ref-gallery-vertical__video-layer${idx === activeIndex ? ' is-active' : ''}`}
              >
                <RefMediaRenderer media={phase.media} />
              </div>
            ))}
          </div>
        </div>

        {/* Right scrolling phases (mobile stacks as full-bleed cards) */}
        <div className="ref-gallery-vertical__phases">
          {phases.map((phase, pIdx) => (
            <div
              key={`${phase.number}-${phase.title}`}
              ref={(el) => {
                phaseRefs.current[pIdx] = el;
              }}
              className="ref-gallery-vertical__phase"
            >
              <div className="ref-gallery-vertical__mobile-bg">
                <RefMediaRenderer
                  media={{
                    ...phase.media,
                    src: phase.media.mobileSrc ?? phase.media.src,
                  }}
                />
              </div>

              <RefScrollBlurReveal className="ref-gallery-vertical__phase-content" maxBlur={10}>
                <div className="ref-gallery-vertical__phase-num">{phase.number}</div>
                <h3 className="ref-h2-c ref-gallery-vertical__phase-title">{phase.title}</h3>

                {mode !== 'capabilities' && phase.description ? (
                  <p className="ref-body-normal ref-gallery-vertical__phase-desc">
                    {phase.description}
                  </p>
                ) : null}

                {mode !== 'whatWeDo' && phase.items && phase.items.length > 0 ? (
                  <div className="ref-list-dd-group">
                    {phase.items.map((item) => {
                      const key = `${phase.number}-${item.title}`;
                      const isOpen = openKey === key;
                      return (
                        <div
                          key={key}
                          className={`ref-list-dd__item${isOpen ? ' is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="ref-list-dd__trigger ref-body-normal"
                            onClick={() => toggleItem(key)}
                            aria-expanded={isOpen}
                          >
                            <span className="ref-list-dd__marker" aria-hidden="true">
                              <svg width="7" height="8" viewBox="0 0 7 8" fill="none">
                                <path d="M1 0.8L6.2 4L1 7.2V0.8Z" fill="currentColor" />
                              </svg>
                            </span>
                            <span>{item.title}</span>
                          </button>
                          <div className="ref-list-dd__body-wrap">
                            <div className="ref-list-dd__body-inner">
                              <p className="ref-list-dd__body-text ref-body-normal">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </RefScrollBlurReveal>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
