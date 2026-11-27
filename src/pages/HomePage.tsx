import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { PRIORITIES } from '../data/siteData';
import { clamp, getLenis } from '../utils/scrollEffects';
import { SplitText } from '../components/SplitText';
import { RippleButton } from '../components/RippleButton';
import { TransparentVideo } from '../components/TransparentVideo';
import { HeroScene3D } from '../components/HeroScene3D';
import { ServiceShowcaseSection } from '../components/ServiceShowcaseSection';
import { ScrollFluidTransition } from '../components/ScrollFluidTransition';
import { assetUrl } from '../utils/assetUrl';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const stepsTitleRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const stepsScrollProgressRef = useRef<number>(0);
  const prioritiesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const mediaEl = heroMediaRef.current;
    const imgEl = heroImgRef.current;
    const videoEl = heroVideoRef.current;
    if (!heroEl || !mediaEl || !imgEl || !videoEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetProgress = 0;
    let smoothedProgress = 0;
    let videoDuration = Number.isFinite(videoEl.duration) ? videoEl.duration : 0;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        videoDuration = videoEl.duration;
      }
      videoEl.pause();
    };

    if (videoEl.readyState >= 1) {
      handleLoadedMetadata();
    }
    videoEl.addEventListener('loadedmetadata', handleLoadedMetadata);

    const computeHeroTarget = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const winH = window.innerHeight;
      const runway = Math.max(1, heroEl.offsetHeight - winH);
      targetProgress = clamp(scrollTop / runway, 0, 1);
    };

    const tick = () => {
      const diff = targetProgress - smoothedProgress;
      if (Math.abs(diff) < 0.0002 && Math.abs(smoothedProgress - targetProgress) < 0.0002) {
        if (smoothedProgress === targetProgress) return;
        smoothedProgress = targetProgress;
      } else {
        const dt = Math.min(0.05, gsap.ticker.deltaRatio(60) / 60);
        const alpha = 1 - Math.exp(-10 * dt);
        smoothedProgress += diff * alpha;
      }

      // 1. Crossfade static hero image -> video over first 6% of scroll
      const imgFade = clamp(smoothedProgress / 0.06, 0, 1);
      const easedImgFade = 1 - Math.pow(1 - imgFade, 3);
      imgEl.style.opacity = (1 - easedImgFade).toFixed(4);
      imgEl.style.visibility = easedImgFade >= 0.999 ? 'hidden' : 'visible';

      // 2. Scrub video to 100% completion by 90% of hero scroll runway
      const videoProgress = clamp(smoothedProgress / 0.9, 0, 1);
      if (videoDuration > 0 && videoEl.readyState >= 2 && !videoEl.seeking) {
        const desiredTime = videoProgress * Math.max(0, videoDuration - 0.02);
        if (Math.abs(desiredTime - videoEl.currentTime) > 0.008) {
          videoEl.currentTime = desiredTime;
        }
      }

      // 3. Smooth cinematic exit (90% -> 100%) right as next section arrives
      const exitProgress = clamp((smoothedProgress - 0.9) / 0.1, 0, 1);
      const easedExit = exitProgress * exitProgress * (3 - 2 * exitProgress);
      const stageOpacity = 1 - easedExit;
      const stageScale = 1 - easedExit * 0.035;
      mediaEl.style.opacity = stageOpacity.toFixed(4);
      mediaEl.style.transform = `scale3d(${stageScale.toFixed(4)}, ${stageScale.toFixed(4)}, 1)`;
    };

    computeHeroTarget();
    smoothedProgress = targetProgress;
    tick();

    window.addEventListener('scroll', computeHeroTarget, { passive: true });
    window.addEventListener('resize', computeHeroTarget);
    gsap.ticker.add(tick);

    return () => {
      videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      window.removeEventListener('scroll', computeHeroTarget);
      window.removeEventListener('resize', computeHeroTarget);
      gsap.ticker.remove(tick);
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
    const onScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const winH = window.innerHeight;

      // 1. Steps progress (--percent1..3)
      const stepsEl = stepsRef.current;
      if (stepsEl) {
        const rect = stepsEl.getBoundingClientRect();
        const elTop = scrollTop + rect.top;
        const p = ((scrollTop - elTop) / (stepsEl.offsetHeight - winH * 0.5)) * 4;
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
        const rect = prioEl.getBoundingClientRect();
        const elTop = scrollTop + rect.top;
        const denom = Math.max(1, prioEl.offsetHeight - winH);
        const p = ((scrollTop - elTop) / denom) * 3.6;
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

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <main>
      {/* 1. Hero */}
      <section ref={heroRef} className="startups-hero">
        <div className="startups-hero-sticky">
          <div ref={heroMediaRef} className="startups-hero-media">
            <video
              ref={heroVideoRef}
              className="startups-hero-video"
              src={assetUrl('Hero%20Video.mp4')}
              poster={assetUrl('1%20Hero%20.png')}
              preload="auto"
              data-scrubbed=""
              muted
              playsInline
            />
            <img
              ref={heroImgRef}
              className="startups-hero-static"
              src={assetUrl('1%20Hero%20.png')}
              alt="AuraLab Hero"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="hero-editorial-overlay">
            <div className="hero-editorial-inner">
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

                <Link to="/works" className="btn hero-btn-outline">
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
                <h3>Start Subscription</h3>
                <p>Just book a call</p>
              </li>
              <li>
                <h3>Describe the task</h3>
                <p>Tell us what you need</p>
              </li>
              <li>
                <h3>Get Designs</h3>
                <p>Start receiving drafts in 48 hrs</p>
              </li>
            </ol>

            <div className="links">
              <RippleButton to="/contact" className="btn btn-restrained-outline">
                Book a call
              </RippleButton>
              <RippleButton to="/pricing" className="btn btn-restrained-outline">
                Price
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
    </main>
  );
};
