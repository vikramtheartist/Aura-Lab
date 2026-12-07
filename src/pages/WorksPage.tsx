import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FOUNDER_WORKS } from '../data/founderWorksData';
import { RippleButton } from '../components/RippleButton';
import { ArrowRightSvg } from '../components/SvgIcons';
import { WorkMediaVisual } from '../components/works/WorkMediaVisual';
import { assetUrl } from '../utils/assetUrl';
import './WorksPage.css';

const LazyWorks3DArchive = lazy(() => import('../components/works/Works3DArchive'));

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

export const WorksPage: React.FC = () => {
  const archiveHostRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [canUse3D, setCanUse3D] = useState(false);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [autoAllowVideo, setAutoAllowVideo] = useState(false);
  const [autoVideoArmed, setAutoVideoArmed] = useState(false);
  const [manualVideoRequested, setManualVideoRequested] = useState(false);
  const [manualPlaying, setManualPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const archiveDesktopMq = window.matchMedia('(min-width: 900px)');
    const heroDesktopMq = window.matchMedia('(min-width: 1024px)');
    const heroTabletMq = window.matchMedia('(min-width: 768px)');
    const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;

    const syncCapabilities = () => {
      const has3D =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('transform-style', 'preserve-3d');
      const isReduced = motionMq.matches;
      const saveData = Boolean(conn?.saveData);

      setReducedMotion(isReduced);
      setCanUse3D(archiveDesktopMq.matches && !isReduced && has3D);

      if (isReduced || saveData) {
        setAutoAllowVideo(false);
        return;
      }

      if (heroDesktopMq.matches) {
        setAutoAllowVideo(true);
        return;
      }

      if (heroTabletMq.matches) {
        // Tablet (768px-1023px): prefer lightweight poster by default;
        // allow video only when fast connection and capable device justify it.
        const fastConnection = Boolean(
          conn &&
          conn.effectiveType === '4g' &&
          (conn.downlink === undefined || conn.downlink >= 5)
        );
        const hwCores = navigator.hardwareConcurrency ?? 0;
        const devMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
        setAutoAllowVideo(fastConnection && hwCores >= 4 && devMem >= 4);
        return;
      }

      // Mobile (< 768px): never auto-download or autoplay the hero video
      setAutoAllowVideo(false);
    };

    syncCapabilities();
    motionMq.addEventListener('change', syncCapabilities);
    archiveDesktopMq.addEventListener('change', syncCapabilities);
    heroDesktopMq.addEventListener('change', syncCapabilities);
    heroTabletMq.addEventListener('change', syncCapabilities);
    conn?.addEventListener?.('change', syncCapabilities);

    return () => {
      motionMq.removeEventListener('change', syncCapabilities);
      archiveDesktopMq.removeEventListener('change', syncCapabilities);
      heroDesktopMq.removeEventListener('change', syncCapabilities);
      heroTabletMq.removeEventListener('change', syncCapabilities);
      conn?.removeEventListener?.('change', syncCapabilities);
    };
  }, []);

  // Defer automatic video loading until after initial paint / load so it never competes with the LCP poster
  useEffect(() => {
    if (!autoAllowVideo) {
      setAutoVideoArmed(false);
      return;
    }

    let cancelled = false;
    let rafId: number | undefined;
    let fallbackTimerId: number | undefined;
    let timerId: number | undefined;
    let idleId: number | undefined;
    let armed = false;

    const armAfterPaint = () => {
      if (cancelled || armed) return;
      armed = true;
      if (fallbackTimerId !== undefined) {
        window.clearTimeout(fallbackTimerId);
        fallbackTimerId = undefined;
      }
      const ric = (window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }).requestIdleCallback;

      if (typeof ric === 'function') {
        idleId = ric(
          () => {
            if (!cancelled) setAutoVideoArmed(true);
          },
          { timeout: 600 }
        );
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) setAutoVideoArmed(true);
        }, 200);
      }
    };

    if (document.readyState === 'complete') {
      rafId = requestAnimationFrame(armAfterPaint);
    } else {
      window.addEventListener('load', armAfterPaint, { once: true });
      fallbackTimerId = window.setTimeout(armAfterPaint, 1500);
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', armAfterPaint);
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      if (fallbackTimerId !== undefined) window.clearTimeout(fallbackTimerId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleId !== undefined && typeof cic === 'function') {
        cic(idleId);
      }
    };
  }, [autoAllowVideo]);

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

  const shouldMountVideo = (autoAllowVideo && autoVideoArmed) || manualVideoRequested;
  const shouldPlayVideo =
    shouldMountVideo &&
    heroInView &&
    ((autoAllowVideo && !reducedMotion) || (manualVideoRequested && manualPlaying));

  useEffect(() => {
    if (!shouldMountVideo) {
      setVideoReady(false);
      return;
    }

    const videoEl = heroVideoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const tryPlay = () => {
      if (!shouldPlayVideo) return;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    const onFrameReady = () => {
      setVideoReady(true);
      if (shouldPlayVideo && videoEl.paused) {
        tryPlay();
      }
    };

    if (videoEl.readyState >= 2) {
      setVideoReady(true);
    }

    videoEl.addEventListener('loadeddata', onFrameReady);
    videoEl.addEventListener('canplay', onFrameReady);

    if (shouldPlayVideo) {
      tryPlay();
    } else {
      videoEl.pause();
    }

    return () => {
      videoEl.removeEventListener('loadeddata', onFrameReady);
      videoEl.removeEventListener('canplay', onFrameReady);
    };
  }, [shouldPlayVideo, shouldMountVideo]);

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

  const handleToggleManualVideo = () => {
    if (!manualVideoRequested) {
      setManualVideoRequested(true);
      setManualPlaying(true);
      return;
    }
    setManualPlaying((prev) => !prev);
  };

  const showManualPlayControl = !autoAllowVideo && !reducedMotion;

  return (
    <main className="cyl-works-main">
      <section ref={heroRef} className="wrk-hero" aria-label="Founder Portfolio Archive Overview">
        <div className="wrk-hero-media" aria-hidden="true">
          <picture className="wrk-hero-picture">
            <source
              type="image/avif"
              srcSet={`${assetUrl('aura-cards-poster-480.avif')} 480w, ${assetUrl('aura-cards-poster.avif')} 640w`}
              sizes="(max-width: 767px) 100vw, 78vw"
            />
            <source
              type="image/webp"
              srcSet={`${assetUrl('aura-cards-poster-480.webp')} 480w, ${assetUrl('aura-cards-poster.webp')} 640w`}
              sizes="(max-width: 767px) 100vw, 78vw"
            />
            <img
              className="wrk-hero-poster"
              src={assetUrl('aura-cards-poster.jpg')}
              alt=""
              width={640}
              height={1280}
              fetchPriority="high"
              decoding="sync"
            />
          </picture>
          {shouldMountVideo && (
            <video
              ref={heroVideoRef}
              className={`wrk-hero-video wrk-hero-video-layer ${videoReady ? 'is-ready' : ''}`}
              src={assetUrl('Aura%20cards.mp4')}
              poster={assetUrl('aura-cards-poster.avif')}
              autoPlay={shouldPlayVideo}
              loop
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onPlaying={() => setVideoReady(true)}
            />
          )}
        </div>
        <div className="wrk-hero-scrim" aria-hidden="true" />

        {showManualPlayControl && (
          <button
            type="button"
            className="wrk-hero-video-toggle"
            onClick={handleToggleManualVideo}
            aria-pressed={manualPlaying}
            aria-label={
              manualPlaying ? 'Pause reel — hero preview video' : 'Play reel — hero preview video'
            }
          >
            <span className="wrk-hero-video-toggle-dot" aria-hidden="true" />
            <span>{manualPlaying ? 'Pause reel' : 'Play reel'}</span>
          </button>
        )}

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

              <button
                type="button"
                onClick={() => scrollToSection('works-index-heading')}
                className="wrk-link-secondary"
              >
                <span>Browse indexed studies</span>
                <ArrowRightSvg size={14} />
              </button>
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
                Swipe or tap any case study below to inspect the full product UX story.
              </p>
            </div>

            <div className="works-mobile-rail" role="list" aria-label="Founder work carousel">
              {FOUNDER_WORKS.map((work, index) => (
                <article key={work.slug} className="works-mobile-slide" role="listitem">
                  <Link
                    to={`/works/${work.slug}/`}
                    className="works-mobile-card"
                  >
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
                      <span className="works-archive-cta">
                        <span>Explore case study</span>
                        <ArrowRightSvg size={14} />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="works-archive-index" aria-labelledby="works-index-heading">
        <div className="works-archive-shell">
          <div className="works-disclosure" role="note" aria-label="Portfolio attribution note">
            <p>
              <strong>A note on this portfolio:</strong> These projects represent work and
              experience developed by the founder during previous professional roles at Microsoft,
              Google and McKinsey &amp; Company. They are not represented as AuraLab client
              engagements.
            </p>
          </div>

          <div className="works-archive-head">
            <span className="works-editorial-kicker">/ COMPLETE ARCHIVE INDEX</span>
            <h2 id="works-index-heading" className="works-archive-h2">
              All founder case studies
            </h2>
          </div>

          <div className="works-archive-grid">
            {FOUNDER_WORKS.map((work, index) => (
              <Link key={work.slug} to={`/works/${work.slug}/`} className="works-archive-card">
                <div className="works-archive-thumb">
                  <WorkMediaVisual
                    work={work}
                    className="works-thumb-img"
                    sizes="(max-width: 767px) 92vw, 560px"
                  />
                </div>
                <div className="works-archive-card-body">
                  <div className="works-archive-card-top">
                    <span>{work.attributionLine}</span>
                    <span>{work.number}</span>
                  </div>
                  <span className="works-archive-cat">{work.category}</span>
                  <h3>{work.title}</h3>
                  <p>{work.summary}</p>
                  <span className="works-archive-cta">
                    <span>Read case study</span>
                    <ArrowRightSvg size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="works-archive-services">
            <p>Explore how this experience shapes AuraLab&apos;s four studio pillars today:</p>
            <div className="works-archive-links">
              <Link to="/services/digital-products/">
                Digital Products <ArrowRightSvg size={14} />
              </Link>
              <Link to="/services/product-adoption/">
                Product Adoption <ArrowRightSvg size={14} />
              </Link>
              <Link to="/services/branding-experiences/">
                Branding Experiences <ArrowRightSvg size={14} />
              </Link>
              <Link to="/ai-adoption/">
                ADOPT Methodology <ArrowRightSvg size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
