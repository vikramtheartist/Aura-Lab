import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { FOUNDER_WORKS } from '../data/founderWorksData';
import { RippleButton } from '../components/RippleButton';
import { ArrowRightSvg } from '../components/SvgIcons';
import { WorkMediaVisual } from '../components/works/WorkMediaVisual';
import { assetUrl } from '../utils/assetUrl';
import './WorksPage.css';

const LazyWorks3DArchive = lazy(() => import('../components/works/Works3DArchive'));

export const WorksPage: React.FC = () => {
  const archiveHostRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [canUse3D, setCanUse3D] = useState(false);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const archiveDesktopMq = window.matchMedia('(min-width: 900px)');

    const syncCapabilities = () => {
      const has3D =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('transform-style', 'preserve-3d');
      const isReduced = motionMq.matches;

      setReducedMotion(isReduced);
      setCanUse3D(archiveDesktopMq.matches && !isReduced && has3D);
    };

    syncCapabilities();
    motionMq.addEventListener('change', syncCapabilities);
    archiveDesktopMq.addEventListener('change', syncCapabilities);

    return () => {
      motionMq.removeEventListener('change', syncCapabilities);
      archiveDesktopMq.removeEventListener('change', syncCapabilities);
    };
  }, []);

  // Pause hero video when hero section leaves viewport
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(heroEl);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    if (heroInView && !reducedMotion) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      videoEl.pause();
    }
  }, [heroInView, reducedMotion]);

  useEffect(() => {
    if (!canUse3D) {
      setShouldMount3D(false);
      return;
    }

    const host = archiveHostRef.current;
    if (!host) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: '320px 0px', threshold: 0.01 }
    );

    io.observe(host);
    return () => io.disconnect();
  }, [canUse3D]);

  const scrollToSection = (id: string) => {
    if (id === 'works-3d-archive' && canUse3D) {
      setShouldMount3D(true);
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <main className="cyl-works-main">
      <section ref={heroRef} className="wrk-hero" aria-label="Founder Portfolio Archive Overview">
        <div className="wrk-hero-media" aria-hidden="true">
          <video
            ref={heroVideoRef}
            className="wrk-hero-video"
            src={assetUrl('Aura%20cards.mp4')}
            autoPlay={!reducedMotion}
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>
        <div className="wrk-hero-scrim" aria-hidden="true" />

        <div className="wrk-hero-inner">
          <div className="wrk-hero-copy">
            <div className="wrk-hero-eyebrow">
              <span className="wrk-hero-eyebrow-bar" aria-hidden="true" />
              <span>FOUNDER PORTFOLIO ARCHIVE</span>
            </div>

            <h1 className="wrk-hero-h1">
              <span className="wrk-hero-line">Selected work across</span>
              <span className="wrk-hero-line wrk-hero-h1-accent">
                AI, UX &amp; complex systems.
              </span>
            </h1>

            <p className="wrk-hero-sub">
              Selected work from Vikram’s experience at Microsoft, Google and McKinsey &amp;
              Company, showcasing the design of enterprise AI, digital products and complex user
              experiences.
            </p>

            <div className="wrk-hero-actions">
              <RippleButton
                type="button"
                onClick={() => scrollToSection('works-3d-archive')}
                className="btn wrk-btn-lime"
              >
                <span>{canUse3D ? 'Explore 3D archive' : 'Explore archive'}</span>
                <ArrowRightSvg size={15} />
              </RippleButton>
            </div>
          </div>
        </div>
      </section>

      <section
        id="works-3d-archive"
        ref={archiveHostRef}
        aria-labelledby="works-3d-heading"
        className="works-showcase-region"
      >
        <h2 id="works-3d-heading" className="sr-only">
          Featured Founder Case Studies Showcase
        </h2>

        {canUse3D ? (
          shouldMount3D ? (
            <Suspense fallback={<div className="works-3d-fallback-space" aria-hidden="true" />}>
              <LazyWorks3DArchive />
            </Suspense>
          ) : (
            <div className="works-3d-fallback-space" aria-hidden="true" />
          )
        ) : (
          <div className="works-mobile-showcase">
            <div className="works-mobile-showcase-head">
              <span className="works-editorial-kicker">/ FEATURED ARCHIVE (01–07)</span>
              <p className="works-mobile-showcase-hint">
                Swipe through selected founder product, AI and UX work.
              </p>
            </div>

            <div className="works-mobile-rail" role="list" aria-label="Founder work carousel">
              {FOUNDER_WORKS.map((work) => (
                <article key={work.slug} className="works-mobile-slide" role="listitem">
                  <div className="works-mobile-card">
                    <div className="works-mobile-thumb">
                      <WorkMediaVisual
                        work={work}
                        className="works-thumb-img"
                        sizes="(max-width: 767px) 84vw, 420px"
                      />
                    </div>
                    <div className="works-mobile-body">
                      <div className="works-mobile-meta">
                        <span>{work.attributionLine}</span>
                        <span className="works-mobile-num">{work.number}</span>
                      </div>
                      <h3>{work.title}</h3>
                      <p>{work.summary}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
};
