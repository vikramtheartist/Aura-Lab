import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRIORITIES } from '../data/siteData';
import { clamp, getLenis } from '../utils/scrollEffects';
import { SplitText } from '../components/SplitText';
import { RippleButton } from '../components/RippleButton';
import { TransparentVideo } from '../components/TransparentVideo';
import { HeroScene3D } from '../components/HeroScene3D';
import { ServiceShowcaseSection } from '../components/ServiceShowcaseSection';
import { ScrollFluidTransition } from '../components/ScrollFluidTransition';
import { HeroPreloader } from '../components/HeroPreloader';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { HOME_FAQS } from '../seo/routeMeta';
import { ArrowRightSvg } from '../components/SvgIcons';
import { assetUrl } from '../utils/assetUrl';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const [heroVideoReady, setHeroVideoReady] = useState(false);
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

    if (prefersReducedMotion || saveData) {
      videoEl.preload = 'none';
      videoEl.pause();
      setHeroVideoReady(true);
      return;
    }

    let videoDuration = Number.isFinite(videoEl.duration) ? videoEl.duration : 0;
    let isHeroActive = true;
    let pendingTime: number | null = null;
    let seekRafId: number | null = null;
    let lastProgress = 0;

    const markVideoReady = () => {
      if (videoEl.readyState >= 2) {
        mediaEl.classList.add('is-ready');
      }
      if (videoEl.readyState >= 3) {
        setHeroVideoReady(true);
      }
    };

    const fallbackTimer = window.setTimeout(() => {
      setHeroVideoReady(true);
    }, 6000);

    const handleLoadedMetadata = () => {
      if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        videoDuration = videoEl.duration;
      }
      videoEl.pause();
      markVideoReady();
    };

    const flushSeek = () => {
      seekRafId = null;
      if (!isHeroActive || pendingTime === null) return;
      if (videoEl.readyState < 2) return;
      if (videoEl.seeking) return;

      const target = pendingTime;
      pendingTime = null;
      if (Math.abs(target - videoEl.currentTime) >= 0.016) {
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
    videoEl.addEventListener('canplay', markVideoReady);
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

      // 2. Scrub video smoothly across 0% -> 90% of hero scroll runway
      if (videoDuration > 0 && videoEl.readyState >= 2) {
        const videoProgress = clamp(progress / 0.9, 0, 1);
        const desiredTime = videoProgress * Math.max(0, videoDuration - 0.04);
        scheduleSeek(desiredTime);
      }

      // 3. Refined editorial text exit (72% -> 96%) with subtle upward drift
      const textExit = clamp((progress - 0.72) / 0.24, 0, 1);
      const easedTextExit = textExit * textExit * (3 - 2 * textExit);
      editorialEl.style.opacity = (1 - easedTextExit).toFixed(4);
      editorialEl.style.transform = `translate3d(0, ${(-easedTextExit * 24).toFixed(2)}px, 0)`;

      // 4. Cinematic media exit (88% -> 100%) right as next section arrives
      const exitProgress = clamp((progress - 0.88) / 0.12, 0, 1);
      const easedExit = exitProgress * exitProgress * (3 - 2 * exitProgress);
      const stageOpacity = 1 - easedExit;
      const stageScale = 1 - easedExit * 0.035;
      mediaEl.style.opacity = stageOpacity.toFixed(4);
      mediaEl.style.transform = `scale3d(${stageScale.toFixed(4)}, ${stageScale.toFixed(4)}, 1)`;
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
      },
      onEnterBack: () => {
        isHeroActive = true;
        applyHeroProgress(lastProgress);
      },
    });

    applyHeroProgress(st.progress);

    return () => {
      st.kill();
      window.clearTimeout(fallbackTimer);
      if (seekRafId !== null) cancelAnimationFrame(seekRafId);
      videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoEl.removeEventListener('canplay', markVideoReady);
      videoEl.removeEventListener('seeked', handleSeeked);
    };
  }, []);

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

      // 1. Steps progress (--percent1..3)
      const stepsEl = stepsRef.current;
      if (stepsEl) {
        const p = ((scrollTop - stepsTop) / stepsDenom) * 4;
        const i1 = clamp(p, 0, 1);
        const i2 = clamp(p - 1, 0, 1);
        const i3 = clamp(p - 2, 0, 1);
        stepsEl.style.setProperty('--percent1', i1.toFixed(4));
        stepsEl.style.setProperty('--percent2', i2.toFixed(4));
        stepsEl.style.setProperty('--percent3', i3.toFixed(4));
        stepsEl.classList.toggle('active1', p >= 0.5);
        stepsEl.classList.toggle('active2', p >= 1.5);
        stepsEl.classList.toggle('active3', p >= 2.5);
        stepsEl.classList.toggle('done', p >= 3);
        stepsScrollProgressRef.current = clamp(p / 3, 0, 1);
      }

      // 2. Priorities progress (--percent1..3 & .active1..3)
      const prioEl = prioritiesRef.current;
      if (prioEl) {
        const p = ((scrollTop - prioTop) / prioDenom) * 3.6;
        const i1 = clamp(p, 0, 1);
        const i2 = clamp(p - 1, 0, 1);
        const i3 = clamp(p - 2, 0, 1);
        prioEl.style.setProperty('--percent1', i1.toFixed(4));
        prioEl.style.setProperty('--percent2', i2.toFixed(4));
        prioEl.style.setProperty('--percent3', i3.toFixed(4));
        prioEl.classList.toggle('active1', p >= 0.4);
        prioEl.classList.toggle('active2', p >= 1.2);
        prioEl.classList.toggle('active3', p >= 2.2);
        prioEl.classList.toggle('done', p >= 3);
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
      <HeroPreloader ready={heroVideoReady} />
      {/* 1. Hero */}
      <section ref={heroRef} className="startups-hero">
        <div className="startups-hero-sticky">
          <div ref={heroMediaRef} className="startups-hero-media">
            <video
              ref={heroVideoRef}
              className="startups-hero-video"
              src={assetUrl('Hero%20Video.mp4')}
              poster={assetUrl('hero-poster.jpg')}
              preload="auto"
              data-scrubbed=""
              muted
              playsInline
            />
            <img
              ref={heroImgRef}
              className="startups-hero-static"
              src={assetUrl('hero-poster.jpg')}
              alt="AuraLab.Design — Product Design and AI Innovation Studio visual"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="hero-editorial-overlay">
            <div ref={heroEditorialRef} className="hero-editorial-inner">
              <div className="hero-eyebrow-row">
                <span>PRODUCT DESIGN &amp; AI STUDIO</span>
                <span className="hero-eyebrow-bar" aria-hidden="true" />
              </div>

              <h1 className="hero-editorial-h1">
                Design for
                <br />
                <span className="hero-line-nowrap">
                  a more <em className="hero-human-em">human</em> AI.
                </span>
              </h1>

              <p className="hero-editorial-sub">
                We design digital products, AI experiences and enterprise workflows that make
                technology clear, useful and adopted.
              </p>

              <div className="hero-editorial-actions">
                <RippleButton
                  type="button"
                  className="btn hero-btn-lime"
                  onClick={() => {
                    const lenis = getLenis();
                    const target = document.getElementById('product-design-ai-innovation');
                    if (lenis && target) {
                      lenis.scrollTo(target, { duration: 1.1 });
                    } else {
                      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  <span>Our offerings</span>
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
                  <span>See our work</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Design & AI Innovation + Rocket + 5 Service Cards */}
      <ServiceShowcaseSection />

      {/* 3. Steps Intro & 400lvh Sticky Walkthrough */}
      <section ref={stepsTitleRef} className="startups-steps-title">
        <ScrollFluidTransition sectionRef={stepsTitleRef} />
        <SplitText text="Let's start right now — it's incredibly simple!" as="h2" />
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
          <HeroScene3D scrollProgressRef={stepsScrollProgressRef} />

          <div className="steps-content">
            <ol>
              <li>
                <h3>Diagnose &amp; Align</h3>
                <p>Clarify product, UX and AI friction</p>
              </li>
              <li>
                <h3>Design &amp; Prototype</h3>
                <p>Shape intuitive workflows and interfaces</p>
              </li>
              <li>
                <h3>Validate &amp; Adopt</h3>
                <p>Test with users for confident launch</p>
              </li>
            </ol>

            <div className="links">
              <RippleButton to="/contact/" className="btn btn-restrained-outline">
                Book a call
              </RippleButton>
              <RippleButton to="/pricing/" className="btn btn-restrained-outline">
                Pricing &amp; scopes
              </RippleButton>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Priorities (Orb Videos + Vertical Ticker) */}
      <section ref={prioritiesRef} className="startups-priorities">
        <div className="startups-priorities-sticky">
          <div className="priorities-orbs">
            {PRIORITIES.map((item) => (
              <video
                key={item.title}
                src={item.video}
                poster={item.poster}
                autoPlay
                loop
                muted
                playsInline
              />
            ))}
          </div>

          <div className="priorities-body">
            <h2 className="priorities-left">Our priorities</h2>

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

      {/* 5. Studio Positioning, Capabilities & International Reach */}
      <section className="home-studio-overview" aria-labelledby="home-studio-heading">
        <div className="home-studio-shell">
          <div className="home-studio-head">
            <span className="home-studio-kicker">/ FOUNDER-LED STUDIO · AI ADOPTION BY DESIGN</span>
            <h2 id="home-studio-heading" className="home-studio-h2">
              From complexity to <em>confident adoption.</em>
            </h2>
            <p className="home-studio-lead">
              AuraLab.Design is a founder-led Product Design and AI Innovation Studio shaped by 18+
              years across Microsoft, Google, McKinsey &amp; Company, and Oracle. We partner with
              ambitious startups, SaaS teams, and enterprise leaders in Dubai, the UAE, the GCC,
              the UK, Europe, India, and worldwide.
            </p>
          </div>

          <div className="home-studio-grid">
            <Link to="/services/product-design/" className="home-studio-card">
              <span className="home-studio-num">01 / DIGITAL PRODUCT DESIGN</span>
              <h3>Product Design &amp; UX Strategy</h3>
              <p>
                End-to-end UX/UI design, product discovery, SaaS interfaces, enterprise workflow
                modernization, and scalable Figma design systems.
              </p>
              <span className="home-studio-link">
                Explore Product Design <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/services/ai-product-design/" className="home-studio-card">
              <span className="home-studio-num">02 / AI EXPERIENCE DESIGN</span>
              <h3>AI Product &amp; Copilot UX</h3>
              <p>
                Human-centered AI interfaces, copilot experiences, and agentic AI workflows engineered
                for transparency, calibrated trust, and everyday usability.
              </p>
              <span className="home-studio-link">
                Explore AI Product Design <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/ai-adoption/" className="home-studio-card">
              <span className="home-studio-num">03 / SIGNATURE PERSPECTIVE</span>
              <h3>AI Adoption by Design</h3>
              <p>
                Our behavioral ADOPT methodology (Aware → Desire → Open → Proficient → Transform)
                closes the gap between AI capability and daily team habit.
              </p>
              <span className="home-studio-link">
                Discover the ADOPT framework <ArrowRightSvg size={14} />
              </span>
            </Link>

            <Link to="/locations/dubai/" className="home-studio-card">
              <span className="home-studio-num">04 / REGIONAL &amp; GLOBAL REACH</span>
              <h3>Dubai, UAE &amp; International Teams</h3>
              <p>
                Direct founder collaboration aligned with Gulf Standard Time (UTC+4) and global
                time zones, backed by transparent engagement scopes in AED.
              </p>
              <span className="home-studio-link">
                Dubai &amp; UAE studio overview <ArrowRightSvg size={14} />
              </span>
            </Link>
          </div>

          <div className="home-studio-footer-links">
            <Link to="/works/" className="home-studio-pill">
              <span>Inspect selected founder case studies</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/about/" className="home-studio-pill">
              <span>Meet founder Vikram</span>
              <ArrowRightSvg size={14} />
            </Link>
            <Link to="/services/" className="home-studio-pill">
              <span>View all 6 studio capabilities</span>
              <ArrowRightSvg size={14} />
            </Link>
          </div>
        </div>
      </section>

      <SeoFaqSection
        kicker="/ STUDIO FAQ"
        heading="Questions leaders ask before starting."
        items={HOME_FAQS}
      />
    </main>
  );
};
