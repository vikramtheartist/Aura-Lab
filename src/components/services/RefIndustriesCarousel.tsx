import React, { useCallback, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FOUNDER_WORKS } from '../../data/founderWorksData';
import '../../styles/refServices.css';

interface RefIndustriesCarouselProps {
  industryIds?: string[];
  relevantWorkSlugs?: string[];
  headingWhite: string;
  headingMuted?: string;
  asideDescription?: string;
  showImpactCta?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
}

export const RefIndustriesCarousel: React.FC<RefIndustriesCarouselProps> = ({
  relevantWorkSlugs,
  headingWhite,
  headingMuted,
  asideDescription,
  showImpactCta = false,
  ctaHref = '/works/',
  ctaLabel = 'Selected Work',
}) => {
  const orderedWorks = relevantWorkSlugs?.length
    ? [
        ...relevantWorkSlugs
          .map((slug) => FOUNDER_WORKS.find((w) => w.slug === slug))
          .filter((w): w is (typeof FOUNDER_WORKS)[number] => Boolean(w)),
        ...FOUNDER_WORKS.filter((w) => !relevantWorkSlugs.includes(w.slug)),
      ]
    : FOUNDER_WORKS;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const currentX = useRef(0);
  const targetX = useRef(0);
  const isPointerDown = useRef(false);
  const didDrag = useRef(false);
  const startPointerX = useRef(0);
  const startOffsetX = useRef(0);
  const lastPointerX = useRef(0);
  const velocity = useRef(0);
  const lastTime = useRef(0);

  const getMinX = useCallback(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return 0;
    const overflow = track.scrollWidth - container.clientWidth;
    return overflow > 0 ? -overflow : 0;
  }, []);

  const clampX = useCallback(
    (val: number) => {
      const minX = getMinX();
      return Math.max(minX, Math.min(0, val));
    },
    [getMinX]
  );

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      if (!isPointerDown.current && Math.abs(velocity.current) > 0.05) {
        targetX.current = clampX(targetX.current + velocity.current * 16);
        velocity.current *= 0.92;
      } else if (!isPointerDown.current) {
        velocity.current = 0;
      }

      currentX.current += (targetX.current - currentX.current) * 0.14;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${currentX.current.toFixed(2)}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const onResize = () => {
      targetX.current = clampX(targetX.current);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [clampX]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isPointerDown.current = true;
    didDrag.current = false;
    startPointerX.current = e.clientX;
    lastPointerX.current = e.clientX;
    startOffsetX.current = targetX.current;
    velocity.current = 0;
    lastTime.current = performance.now();
    containerRef.current?.classList.add('is-dragging');
    containerRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastTime.current);
    const delta = e.clientX - lastPointerX.current;
    velocity.current = delta / dt;
    lastPointerX.current = e.clientX;
    lastTime.current = now;

    const totalDelta = e.clientX - startPointerX.current;
    if (Math.abs(totalDelta) > 6) {
      didDrag.current = true;
    }
    targetX.current = clampX(startOffsetX.current + totalDelta);
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current) return;
    isPointerDown.current = false;
    containerRef.current?.classList.remove('is-dragging');
    if (e && containerRef.current?.hasPointerCapture(e.pointerId)) {
      containerRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      targetX.current = clampX(targetX.current - e.deltaX);
    }
  };

  const scrollToTrack = () => {
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleCardClick = (slug: string) => {
    if (didDrag.current) return;
    navigate(`/works/${slug}/`);
  };

  return (
    <section className="ref-space-large">
      <div className="ref-site-max">
        <div
          className={`ref-industries-header${showImpactCta ? ' ref-industries-header--split' : ''}`}
        >
          <div>
            <h2 className="ref-h4 ref-industries-header__title">
              <span>{headingWhite}</span>
              {headingMuted ? (
                <>
                  {' '}
                  <span className="ref-industries-header__muted">{headingMuted}</span>
                </>
              ) : null}
            </h2>
            {!showImpactCta ? (
              <button
                type="button"
                className="ref-industries-header__arrow"
                onClick={scrollToTrack}
                aria-label="Scroll to selected works"
              >
                <svg width="16" height="18" viewBox="0 0 16 18" fill="none" aria-hidden="true">
                  <path
                    d="M8 1V16.5M8 16.5L1.5 10M8 16.5L14.5 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ) : null}
          </div>

          {showImpactCta && asideDescription ? (
            <div className="ref-industries-header__aside">
              <p className="ref-body-normal ref-opacity-60">{asideDescription}</p>
              <Link to={ctaHref} className="ref-btn ref-btn--outline">
                <span className="ref-btn__inner">{ctaLabel}</span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>

      <div
        ref={containerRef}
        className="ref-industries-carousel"
        data-hover-text="← →"
        onMouseLeave={() => endDrag()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={handleWheel}
      >
        <div ref={trackRef} className="ref-industries-carousel__track">
          {orderedWorks.map((work) => (
            <article
              key={work.slug}
              className="ref-industries-carousel__slide"
              onClick={() => handleCardClick(work.slug)}
              style={{ cursor: 'pointer' }}
            >
              <div className="ref-industries-carousel__img-wrap ref-radius-media">
                {work.customVisual === 'communication-plans' ? (
                  <div className="ref-industries-carousel__comm-bg" aria-hidden="true">
                    <svg
                      viewBox="0 0 200 60"
                      className="ref-industries-carousel__comm-spark"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,44 C16,52 30,20 46,30 C62,40 78,50 94,36 C110,22 126,18 142,26 C158,34 174,44 200,12"
                        fill="none"
                        stroke="#59a6ff"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                ) : (
                  <img
                    src={work.image || work.fallbackImage}
                    alt={`${work.title} (${work.organisation})`}
                    loading="lazy"
                    draggable={false}
                  />
                )}
              </div>
              <div className="ref-industries-carousel__meta">
                <div className="ref-body-normal ref-industries-carousel__eyebrow">
                  {work.number} · {work.organisation}
                </div>
                <h3 className="ref-h3-c ref-industries-carousel__title">{work.title}</h3>
                <p className="ref-body-normal ref-industries-carousel__desc">{work.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
