import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AURALAB_APPROACH_STEPS,
  AURALAB_ENGAGEMENT_MODELS,
  PRIORITIES,
} from '../data/siteData';
import { clamp, getLenis } from '../utils/scrollEffects';
import { SplitText } from '../components/SplitText';
import { RippleButton } from '../components/RippleButton';
import { TransparentVideo } from '../components/TransparentVideo';
import { ServiceShowcaseSection } from '../components/ServiceShowcaseSection';
import { ScrollFluidTransition } from '../components/ScrollFluidTransition';
import { ServicesPostHeroContent } from '../components/services/ServicesPostHeroContent';
import { HeroPreloader } from '../components/HeroPreloader';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { HOME_FAQS } from '../seo/routeMeta';
import { ArrowRightSvg } from '../components/SvgIcons';
import { assetUrl } from '../utils/assetUrl';
import {
  getHeroMediaState,
  startHeroMediaPreload,
  subscribeHeroMedia,
} from '../utils/heroPreloadCache';
import './HomePage.css';

const LazyHeroScene3D = lazy(() =>
  import('../components/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const initialMedia = getHeroMediaState();
  const [heroVideoReady, setHeroVideoReady] = useState(initialMedia.completed);
  const [heroPreloadProgress, setHeroPreloadProgress] = useState(initialMedia.progress);
  const [preloaderDismissed, setPreloaderDismissed] = useState(initialMedia.completed);
  const [videoSrc, setVideoSrc] = useState<string | undefined>(
    () => initialMedia.videoBlobUrl || undefined
  );
  const [mountScene3D, setMountScene3D] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const heroEditorialRef = useRef<HTMLDivElement>(null);
  const stepsTitleRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const stepsScrollProgressRef = useRef<number>(0);
  const prioritiesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const mediaEl = heroMediaRef.current;
    const imgEl = heroImgRef.current;
    const videoEl = heroVideoRef.current;
    const editorialEl = heroEditorialRef.current;
    if (!heroEl || !mediaEl || !imgEl || !videoEl || !editorialEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(connection?.saveData);
    const isMobileViewport = window.innerWidth < 1024;

    let lastHandoff = 0;

    // Keep fixed hero stage visible while hero unsticks; smoothly dissolve before "Every stage has a design story"
    const applyHandoffProgress = (hp: number) => {
      lastHandoff = hp;

      const textExit = clamp((hp - 0.14) / 0.58, 0, 1);
      const easedTextExit = textExit * textExit * (3 - 2 * textExit);
      editorialEl.style.opacity = (1 - easedTextExit).toFixed(4);
      editorialEl.style.transform = `translate3d(0, ${(-easedTextExit * 28).toFixed(2)}px, 0)`;

      const mediaExit = clamp((hp - 0.12) / 0.8, 0, 1);
      const easedExit = mediaExit * mediaExit * (3 - 2 * mediaExit);
      const stageOpacity = 1 - easedExit;
      const stageScale = 1 + easedExit * 0.035;
      mediaEl.style.visibility = stageOpacity <= 0.001 ? 'hidden' : 'visible';
      mediaEl.style.opacity = stageOpacity.toFixed(4);
      mediaEl.style.transform = `scale3d(${stageScale.toFixed(4)}, ${stageScale.toFixed(4)}, 1)`;
      mediaEl.style.filter =
        easedExit <= 0.001
          ? 'none'
          : `blur(${(easedExit * 6).toFixed(2)}px) brightness(${(1 - easedExit * 0.45).toFixed(3)})`;
    };

    if (prefersReducedMotion || saveData || isMobileViewport) {
      videoEl.preload = 'none';
      videoEl.pause();
      setHeroPreloadProgress(1);
      setHeroVideoReady(true);
      setPreloaderDismissed(true);

      if (prefersReducedMotion) return;

      const handoffOnlySt = ScrollTrigger.create({
        trigger: heroEl,
        start: 'bottom bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => applyHandoffProgress(self.progress),
        onLeave: () => applyHandoffProgress(1),
        onEnterBack: () => applyHandoffProgress(lastHandoff),
        onLeaveBack: () => applyHandoffProgress(0),
      });
      applyHandoffProgress(handoffOnlySt.progress);

      return () => {
        handoffOnlySt.kill();
      };
    }

    if (!videoEl.getAttribute('src')) {
      const desktopSrc = getHeroMediaState().videoBlobUrl || assetUrl('Hero%20Video.mp4');
      setVideoSrc(desktopSrc);
      videoEl.src = desktopSrc;
      videoEl.preload = 'auto';
    }

    let videoDuration = Number.isFinite(videoEl.duration) ? videoEl.duration : 0;
    let isHeroActive = true;
    let pendingTime: number | null = null;
    let seekRafId: number | null = null;
    let lastProgress = 0;
    let mediaAssetsCompleted = getHeroMediaState().completed;
    let videoFrameDecoded = videoEl.readyState >= 2;
    let mounted = true;

    const tryMarkReady = () => {
      if (!mounted) return;
      if (videoEl.readyState >= 2) {
        videoFrameDecoded = true;
        mediaEl.classList.add('is-ready');
      }
      if (mediaAssetsCompleted && videoFrameDecoded) {
        setHeroVideoReady(true);
      }
    };

    // Safety fallback so an offline/stalled connection never permanently traps the visitor
    const fallbackTimer = window.setTimeout(() => {
      if (!mounted) return;
      mediaAssetsCompleted = true;
      setHeroVideoReady(true);
    }, 18000);

    const unsubscribeMedia = subscribeHeroMedia((mediaState) => {
      if (!mounted) return;
      setHeroPreloadProgress(mediaState.progress);
      if (mediaState.videoBlobUrl && videoEl.src !== mediaState.videoBlobUrl) {
        setVideoSrc(mediaState.videoBlobUrl);
        videoEl.src = mediaState.videoBlobUrl;
        videoEl.load();
      }
      if (mediaState.completed) {
        mediaAssetsCompleted = true;
        tryMarkReady();
      }
    });

    startHeroMediaPreload();

    const handleLoadedMetadata = () => {
      if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        videoDuration = videoEl.duration;
      }
      videoEl.pause();
      // Ensure frame 0 is ready in the compositor before revealing the hero
      if (videoEl.readyState >= 2 && videoEl.currentTime !== 0) {
        videoEl.currentTime = 0;
      }
      tryMarkReady();
    };

    const handleLoadedData = () => {
      videoEl.pause();
      tryMarkReady();
    };

    const flushSeek = () => {
      seekRafId = null;
      if (!isHeroActive || pendingTime === null) return;
      if (videoEl.readyState < 2) return;
      if (videoEl.seeking) return;

      const target = pendingTime;
      pendingTime = null;
      if (Math.abs(target - videoEl.currentTime) >= 0.008) {
        videoEl.currentTime = target;
      }
    };

    const scheduleSeek = (desiredTime: number) => {
      pendingTime = desiredTime;
      if (seekRafId === null && !videoEl.seeking) {
        seekRafId = requestAnimationFrame(flushSeek);
      }
    };

    const handleSeeked = () => {
      if (pendingTime !== null && !videoEl.seeking && isHeroActive) {
        if (seekRafId === null) {
          seekRafId = requestAnimationFrame(flushSeek);
        }
      }
    };

    if (videoEl.readyState >= 1) {
      handleLoadedMetadata();
    }
    videoEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoEl.addEventListener('loadeddata', handleLoadedData);
    videoEl.addEventListener('canplay', tryMarkReady);
    videoEl.addEventListener('canplaythrough', tryMarkReady);
    videoEl.addEventListener('seeked', handleSeeked);

    const applyHeroProgress = (progress: number) => {
      lastProgress = progress;

      // 1. Crossfade poster -> video over first 5% of scroll (only once video has a decoded frame)
      if (videoEl.readyState >= 2) {
        const imgFade = clamp(progress / 0.05, 0, 1);
        const easedImgFade = 1 - Math.pow(1 - imgFade, 3);
        imgEl.style.opacity = (1 - easedImgFade).toFixed(4);
        imgEl.style.visibility = easedImgFade >= 0.999 ? 'hidden' : 'visible';
      }

      // 2. Scrub video smoothly across the pinned hero scroll runway (stays crisp right through the end)
      if (videoDuration > 0 && videoEl.readyState >= 2) {
        const videoProgress = clamp(progress / 0.96, 0, 1);
        const desiredTime = videoProgress * Math.max(0, videoDuration - 0.04);
        scheduleSeek(desiredTime);
      }
    };

    const st = ScrollTrigger.create({
      trigger: heroEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        isHeroActive = true;
        applyHeroProgress(self.progress);
      },
      onLeave: () => {
        isHeroActive = false;
        applyHeroProgress(1);
      },
      onEnterBack: () => {
        isHeroActive = true;
        applyHeroProgress(lastProgress);
        applyHandoffProgress(0);
      },
    });

    const handoffSt = ScrollTrigger.create({
      trigger: heroEl,
      start: 'bottom bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        applyHandoffProgress(self.progress);
      },
      onLeave: () => {
        applyHandoffProgress(1);
      },
      onEnterBack: () => {
        applyHandoffProgress(lastHandoff);
      },
      onLeaveBack: () => {
        applyHandoffProgress(0);
      },
    });

    applyHeroProgress(st.progress);
    applyHandoffProgress(handoffSt.progress);

    return () => {
      mounted = false;
      unsubscribeMedia();
      st.kill();
      handoffSt.kill();
      window.clearTimeout(fallbackTimer);
      if (seekRafId !== null) cancelAnimationFrame(seekRafId);
      videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoEl.removeEventListener('loadeddata', handleLoadedData);
      videoEl.removeEventListener('canplay', tryMarkReady);
      videoEl.removeEventListener('canplaythrough', tryMarkReady);
      videoEl.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  // Lock page scroll only while preloader is actively visible on desktop
  useEffect(() => {
    const html = document.documentElement;
    const lenis = getLenis();
    const isDesktop = window.innerWidth >= 1024;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isDesktop && !prefersReduced && !preloaderDismissed) {
      html.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      html.style.overflow = '';
      lenis?.start();
      if (isDesktop) {
        ScrollTrigger.refresh();
      }
    }
    return () => {
      html.style.overflow = '';
      lenis?.start();
    };
  }, [preloaderDismissed]);

  // Mount Three.js ambient scene only client-side when approaching .startups-steps (eliminates SSR #419 & initial TBT)
  useEffect(() => {
    const stepsEl = stepsRef.current;
    if (!stepsEl || mountScene3D) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMountScene3D(true);
          io.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    io.observe(stepsEl);
    return () => io.disconnect();
  }, [mountScene3D]);

  useEffect(() => {
    const stepsEl = stepsRef.current;
    if (!stepsEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tickCursor = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return;
      curX += dx * 0.08;
      curY += dy * 0.08;
      stepsEl.style.setProperty('--cursor-x', curX.toFixed(4));
      stepsEl.style.setProperty('--cursor-y', curY.toFixed(4));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    gsap.ticker.add(tickCursor);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      gsap.ticker.remove(tickCursor);
    };
  }, []);

  useEffect(() => {
    let stepsTop = 0;
    let stepsDenom = 1;
    let prioTop = 0;
    let prioDenom = 1;
    let rafId: number | null = null;

    const measure = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const winH = window.innerHeight;
      const stepsEl = stepsRef.current;
      if (stepsEl) {
        stepsTop = scrollTop + stepsEl.getBoundingClientRect().top;
        stepsDenom = Math.max(1, stepsEl.offsetHeight - winH * 0.5);
      }
      const prioEl = prioritiesRef.current;
      if (prioEl) {
        prioTop = scrollTop + prioEl.getBoundingClientRect().top;
        prioDenom = Math.max(1, prioEl.offsetHeight - winH);
      }
    };

    const updateSections = () => {
      rafId = null;
      const scrollTop = window.scrollY || window.pageYOffset;

      // 1. Steps progress (--percent1..4)
      const stepsEl = stepsRef.current;
      if (stepsEl) {
        const p = ((scrollTop - stepsTop) / stepsDenom) * 5;
        const i1 = clamp(p, 0, 1);
        const i2 = clamp(p - 1, 0, 1);
        const i3 = clamp(p - 2, 0, 1);
        const i4 = clamp(p - 3, 0, 1);
        stepsEl.style.setProperty('--percent1', i1.toFixed(4));
        stepsEl.style.setProperty('--percent2', i2.toFixed(4));
        stepsEl.style.setProperty('--percent3', i3.toFixed(4));
        stepsEl.style.setProperty('--percent4', i4.toFixed(4));
        stepsEl.classList.toggle('active1', p >= 0.5);
        stepsEl.classList.toggle('active2', p >= 1.5);
        stepsEl.classList.toggle('active3', p >= 2.5);
        stepsEl.classList.toggle('active4', p >= 3.5);
        stepsEl.classList.toggle('done', p >= 4);
        stepsScrollProgressRef.current = clamp(p / 4, 0, 1);
      }

      // 2. We design progress (4 practices: --percent1..4 & .active1..4)
      const prioEl = prioritiesRef.current;
      if (prioEl) {
        const p = ((scrollTop - prioTop) / prioDenom) * 4.6;
        const i1 = clamp(p, 0, 1);
        const i2 = clamp(p - 1, 0, 1);
        const i3 = clamp(p - 2, 0, 1);
        const i4 = clamp(p - 3, 0, 1);
        prioEl.style.setProperty('--percent1', i1.toFixed(4));
        prioEl.style.setProperty('--percent2', i2.toFixed(4));
        prioEl.style.setProperty('--percent3', i3.toFixed(4));
        prioEl.style.setProperty('--percent4', i4.toFixed(4));
        prioEl.classList.toggle('active1', p >= 0.4);
        prioEl.classList.toggle('active2', p >= 1.2);
        prioEl.classList.toggle('active3', p >= 2.2);
        prioEl.classList.toggle('active4', p >= 3.2);
        prioEl.classList.toggle('done', p >= 4);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateSections);
      }
    };

    const onResize = () => {
      measure();
      updateSections();
    };

    measure();
    updateSections();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <main>
      <HeroPreloader
        ready={heroVideoReady}
        progress={heroPreloadProgress}
        onDismissed={() => setPreloaderDismissed(true)}
      />
      {/* Fixed Hero Media Stage (persists smoothly until "Product Design & AI Innovation" occupies the screen) */}
      <div ref={heroMediaRef} className="startups-hero-media">
        <video
          ref={heroVideoRef}
          className="startups-hero-video"
          src={videoSrc}
          poster={videoSrc ? assetUrl('hero-poster.jpg') : undefined}
          preload={videoSrc ? 'auto' : 'none'}
          data-scrubbed=""
          muted
          playsInline
        />
        <picture>
          <source
            type="image/avif"
            srcSet={`${assetUrl('hero-poster-860.avif')} 860w, ${assetUrl('hero-poster.avif')} 1670w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${assetUrl('hero-poster-860.webp')} 860w, ${assetUrl('hero-poster.webp')} 1670w`}
            sizes="100vw"
          />
          <img
            ref={heroImgRef}
            className="startups-hero-static"
            src={assetUrl('hero-poster.jpg')}
            alt="AuraLab.Design — Product Design and AI Innovation Studio visual"
            width={1670}
            height={941}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </div>

      {/* 1. Hero */}
      <section ref={heroRef} className="startups-hero">
        <div className="startups-hero-sticky">
          <div className="hero-editorial-overlay">
            <div ref={heroEditorialRef} className="hero-editorial-inner">
              <div className="hero-eyebrow-row">
                <span>PRODUCT DESIGN &amp; AI INNOVATION STUDIO</span>
                <span className="hero-eyebrow-bar" aria-hidden="true" />
              </div>

              <h1 className="hero-editorial-h1">
                <span className="hero-zero-line">Zero to Hero.</span>
                <span className="hero-ideas-line">Designing Ideas into Reality.</span>
              </h1>

              <p className="hero-editorial-sub">
                We transform ambitious ideas into exceptional digital products, distinctive brands
                and intelligent experiences through the power of strategy, creativity and design.
              </p>

              <div className="hero-editorial-actions">
                <RippleButton
                  type="button"
                  className="btn hero-btn-lime"
                  onClick={() => {
                    const lenis = getLenis();
                    const target = document.getElementById('services-pillars');
                    if (lenis && target) {
                      lenis.scrollTo(target, { duration: 1.1 });
                    } else {
                      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  <span>Explore our services</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </RippleButton>

                <Link to="/works/" className="btn hero-btn-outline">
                  <span className="hero-play-badge" aria-hidden="true">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M2.5 1.8L8.2 5L2.5 8.2V1.8Z" />
                    </svg>
                  </span>
                  <span>View selected work</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Design & AI Innovation + Rocket + 5 Service Cards */}
      <ServiceShowcaseSection />

      {/* 3. How We Work — From first thought to lasting impact */}
      <section ref={stepsTitleRef} className="startups-steps-title">
        <ScrollFluidTransition sectionRef={stepsTitleRef} />
        <SplitText text={"From first thought\nto lasting impact."} as="h2" />
      </section>

      <section ref={stepsRef} className="startups-steps">
        <div className="wrap">
          <div className="steps-backdrop" aria-hidden="true">
            <TransparentVideo
              className="steps-backdrop-img"
              src={assetUrl('Chittu%20Assemble.mp4')}
              scrollProgressRef={stepsScrollProgressRef}
            />
          </div>
          {mountScene3D ? (
            <Suspense fallback={null}>
              <LazyHeroScene3D scrollProgressRef={stepsScrollProgressRef} />
            </Suspense>
          ) : null}

          <div className="steps-content">
            <ol>
              {AURALAB_APPROACH_STEPS.map((step) => (
                <li key={step.number}>
                  <h3>
                    {step.number} — {step.title}
                  </h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>

            <div className="links">
              <RippleButton to="/contact/" className="btn btn-restrained-outline">
                Let&apos;s talk
              </RippleButton>
              <RippleButton to="/pricing/" className="btn btn-restrained-outline">
                Pricing &amp; scopes
              </RippleButton>
            </div>
            <p className="steps-handoff-note">
              Engineering implementation is performed by your internal team or development partner.
            </p>
          </div>
        </div>
      </section>

      {/* 4. We Design (Services Ticker) */}
      <section ref={prioritiesRef} className="startups-priorities">
        <div className="startups-priorities-sticky">
          <div className="priorities-body">
            <h2 className="priorities-left">We design</h2>

            <div className="priorities-right">
              <div className="priorities-ticker-window">
                <div className="priorities-ticker-track">
                  {PRIORITIES.map((item) => (
                    <div key={item.title} className="priorities-ticker-item">
                      {item.title}
                    </div>
                  ))}
                </div>
              </div>

              <div className="priorities-progress">
                <div className="priorities-progress-bar" />
              </div>

              <div className="priorities-texts">
                {PRIORITIES.map((item) => (
                  <p key={item.title}>{item.text}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Page Sections (Sticky Service Pillars, Capabilities, Works Carousel & Studio Quote) */}
      <ServicesPostHeroContent />

      {/* 5. Founder Differentiation, Signature Differentiator (ADOPT) & Engagement Model */}
      <section className="home-studio-overview" aria-labelledby="home-studio-heading">
        <div className="home-studio-shell">
          <div className="home-studio-split">
            <div className="home-studio-card home-studio-card--static">
              <div>
                <span className="home-studio-num">/ FOUNDER-LED STUDIO</span>
                <h2
                  id="home-studio-heading"
                  className="home-studio-h2"
                  style={{ marginTop: 14 }}
                >
                  Senior thinking. <em>Founder-led collaboration.</em>
                </h2>
                <p>
                  AuraLab is led by a product design leader with 18+ years of experience shaping
                  digital products and enterprise experiences across Microsoft, Google, McKinsey
                  &amp; Company and Oracle. Every engagement brings direct founder involvement,
                  strategic product thinking and thoughtful design execution—without the complexity
                  of a large agency structure.
                </p>
              </div>
              <div className="home-studio-subactions">
                <Link to="/about/" className="home-studio-link">
                  Meet founder Vikram <ArrowRightSvg size={14} />
                </Link>
              </div>
            </div>

            <div className="home-studio-card home-studio-card--static">
              <div>
                <span className="home-studio-num">/ SIGNATURE DIFFERENTIATOR</span>
                <h2 className="home-studio-h2" style={{ marginTop: 14 }}>
                  Design is only the beginning. <em>Adoption creates impact.</em>
                </h2>
                <p>
                  A product&apos;s value is realised when people understand it, trust it and make it
                  part of their everyday work. Through our ADOPT framework, we help organisations
                  move beyond feature launches to create experiences that encourage confident,
                  sustained usage.
                </p>
              </div>
              <div className="home-studio-subactions">
                <Link to="/services/product-adoption/" className="home-studio-link">
                  Product Adoption <ArrowRightSvg size={14} />
                </Link>
                <Link to="/ai-adoption/" className="home-studio-link">
                  Explore ADOPT <ArrowRightSvg size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="home-studio-head">
            <span className="home-studio-kicker">/ ENGAGEMENT MODEL</span>
            <h2 className="home-studio-h2">
              The right expertise <em>for the challenge ahead.</em>
            </h2>
          </div>

          <div className="home-studio-grid home-studio-grid--3">
            {AURALAB_ENGAGEMENT_MODELS.map((model) => (
              <Link key={model.number} to="/pricing/" className="home-studio-card">
                <div>
                  <span className="home-studio-num">
                    {model.number} / {model.title.toUpperCase()}
                  </span>
                  <h3 style={{ marginTop: 12, marginBottom: 10 }}>{model.title}</h3>
                  <p>{model.description}</p>
                </div>
                <span className="home-studio-link">
                  Explore scopes &amp; pricing <ArrowRightSvg size={14} />
                </span>
              </Link>
            ))}
          </div>

          <div className="home-studio-footer-links">
            <Link to="/services/" className="home-studio-pill">
              <span>Explore the four service pillars</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/works/" className="home-studio-pill">
              <span>View selected work</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/locations/dubai/" className="home-studio-pill">
              <span>Dubai, UAE &amp; global collaboration</span>
              <ArrowRightSvg size={14} />
            </Link>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ STUDIO FAQ"
        heading="Questions before starting."
        items={HOME_FAQS}
      />

      {/* Final CTA */}
      <section className="home-final-cta" aria-labelledby="home-final-cta-heading">
        <div className="home-final-cta-inner">
          <span className="home-studio-kicker">/ NEXT STEP</span>
          <h2 id="home-final-cta-heading" className="home-final-cta-h2">
            Have an ambitious idea
            <br />
            <em>or a complex challenge?</em>
          </h2>
          <p className="home-final-cta-sub">Let&apos;s turn it into an experience worth building.</p>
          <RippleButton to="/contact/" className="btn hero-btn-lime">
            <span>Let&apos;s talk</span>
            <ArrowRightSvg size={16} />
          </RippleButton>
        </div>
      </section>
    </main>
  );
};
