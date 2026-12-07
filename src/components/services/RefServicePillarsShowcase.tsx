import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SERVICE_PILLARS } from '../../data/servicesCatalogData';
import { RefSplitText } from './RefSplitText';
import { RefMediaRenderer } from './RefMediaRenderer';

export const RefServicePillarsShowcase: React.FC = () => {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const travel = Math.max(1, rect.height - vh);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));

      if (progress < 0.25) {
        setActiveIndex(0);
      } else if (progress < 0.5) {
        setActiveIndex(1);
      } else if (progress < 0.75) {
        setActiveIndex(2);
      } else {
        setActiveIndex(3);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const activePillar = SERVICE_PILLARS[activeIndex];

  const handleCardClick = () => {
    navigate(activePillar.route);
  };

  const jumpToSlide = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const el = runwayRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const vh = window.innerHeight || 900;
    const travel = Math.max(1, el.offsetHeight - vh);
    const targetFrac = (idx + 0.35) / SERVICE_PILLARS.length;
    window.scrollTo({ top: top + travel * targetFrac, behavior: 'smooth' });
  };

  return (
    <section className="ref-case-list" aria-label="Core service practices">
      <div ref={runwayRef} className="ref-case-list__runway">
        <div
          className="ref-case-list__sticky"
          data-hover-text="VIEW"
          onClick={handleCardClick}
        >
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={pillar.slug}
                className={`ref-case-list__slide${isActive ? ' is-active' : ''}`}
                aria-hidden={!isActive}
              >
                <div className="ref-case-list__media">
                  <div className="ref-case-list__scale">
                    <RefMediaRenderer media={pillar.media} />
                  </div>
                </div>

                <div className="ref-site-max ref-case-list__overlay">
                  <div className="ref-body-normal ref-case-list__index">{pillar.index}</div>
                  <RefSplitText
                    as="h2"
                    text={pillar.title}
                    className="ref-h2-alt ref-case-list__title"
                    active={isActive}
                    delayOffset={40}
                    charStepMs={18}
                  />
                  <p className="ref-body-large ref-case-list__subtitle">{pillar.subtitle}</p>
                  <div>
                    <Link
                      to={pillar.route}
                      className="ref-btn ref-btn--solid-blurred"
                      tabIndex={isActive ? undefined : -1}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="ref-btn__inner">
                        <span>Explore</span>
                        <span className="ref-btn__arrow" aria-hidden="true">
                          <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
                            <path
                              d="M1 6.5H13.5M13.5 6.5L8.25 1.25M13.5 6.5L8.25 11.75"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="ref-case-list__progress" aria-label="Service category progress">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.slug}
                type="button"
                aria-label={`Jump to ${pillar.title}`}
                onClick={(e) => jumpToSlide(idx, e)}
                className={`ref-case-list__dot${idx === activeIndex ? ' is-active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
