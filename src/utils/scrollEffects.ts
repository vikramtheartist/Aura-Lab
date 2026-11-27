import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

/**
 * Initializes a single global Lenis smooth-scroll instance synchronized with
 * GSAP ScrollTrigger, plus lightweight IntersectionObservers for scroll reveals
 * and viewport-scoped decorative video playback.
 */
export function useGlobalScrollObservers() {
  const { pathname } = useLocation();

  // 1. Global Lenis + GSAP ScrollTrigger (initialized once)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    });
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  // 2. Route-scoped observers (header state, CSS reveals, viewport video playback)
  useEffect(() => {
    const html = document.documentElement;
    if (!pathname.startsWith('/pricing') && !pathname.startsWith('/works/')) {
      html.classList.remove('light-page');
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateCells = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cols = Math.min(9, Math.max(3, Math.floor(w / 120)));
      const rows = Math.min(5, Math.max(3, Math.floor(h / 120)));
      html.style.setProperty('--h', String(cols));
      html.style.setProperty('--v', String(rows));
    };

    let lastScrolled = false;
    let lastScrolledScreen = false;
    let rafPending = false;

    const syncScrollClasses = () => {
      rafPending = false;
      const scrollTop = window.scrollY || window.pageYOffset;
      const headerHeight = window.innerWidth >= 1000 ? 110 : 92;
      const winH = window.innerHeight;

      const isScrolled = scrollTop > headerHeight / 4;
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        html.classList.toggle('scrolled', isScrolled);
      }

      const showcaseEl = document.getElementById('product-design-ai-innovation');
      const isScrolledScreen =
        !pathname.startsWith('/services') &&
        !pathname.startsWith('/contact') &&
        (showcaseEl
          ? showcaseEl.getBoundingClientRect().top <= winH * 0.65
          : scrollTop > winH);
      if (isScrolledScreen !== lastScrolledScreen) {
        lastScrolledScreen = isScrolledScreen;
        html.classList.toggle('scrolled-screen', isScrolledScreen);
      }
    };

    const handleScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(syncScrollClasses);
      }
    };

    // IntersectionObserver for .js_detect-scroll (avoids layout reads on scroll)
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.js_detect-scroll'));
    let revealObserver: IntersectionObserver | null = null;
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('visible'));
    } else if (revealEls.length > 0) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => revealObserver?.observe(el));
    }

    // IntersectionObserver for decorative looping videos (pause off-screen, play on-screen)
    const videos = Array.from(
      document.querySelectorAll<HTMLVideoElement>('video[loop][muted]:not([data-scrubbed])')
    );
    let videoObserver: IntersectionObserver | null = null;
    if (videos.length > 0) {
      if (prefersReducedMotion) {
        videos.forEach((v) => v.pause());
      } else {
        videoObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const vid = entry.target as HTMLVideoElement;
              if (entry.isIntersecting) {
                vid.play().catch(() => {});
              } else {
                vid.pause();
              }
            });
          },
          { rootMargin: '180px 0px', threshold: 0.01 }
        );
        videos.forEach((v) => videoObserver?.observe(v));
      }
    }

    updateCells();
    syncScrollClasses();
    ScrollTrigger.refresh();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateCells);
    window.addEventListener('resize', handleScroll);

    return () => {
      revealObserver?.disconnect();
      videoObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateCells);
      window.removeEventListener('resize', handleScroll);
    };
  }, [pathname]);
}

export function clamp(val: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, val));
}
