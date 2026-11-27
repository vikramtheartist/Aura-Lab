import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mountFluidController, FluidController } from '../utils/fluidSimulation';
import { clamp } from '../utils/scrollEffects';

gsap.registerPlugin(ScrollTrigger);

interface ScrollFluidTransitionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Scroll-driven WebGL fluid transition scoped to the black gap & entrance
 * of the "Let's start right now — it's incredibly simple!" section.
 */
export const ScrollFluidTransition: React.FC<ScrollFluidTransitionProps> = ({ sectionRef }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const wrapEl = wrapRef.current;
    const canvasEl = canvasRef.current;
    if (!sectionEl || !wrapEl || !canvasEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let controller: FluidController | null = null;
    let prevProgress = 0;

    const ensureMounted = () => {
      if (!controller) {
        controller = mountFluidController(canvasEl, { mode: 'scroll' });
      }
    };

    // Lazy-mount WebGL only when approaching the transition section
    const mountObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ensureMounted();
          mountObserver.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );
    mountObserver.observe(sectionEl);

    const updateVisual = (p: number) => {
      // Smooth bell envelope: emerge [0 -> 0.42], fade out before settled [0.55 -> 0.96]
      const fadeIn = clamp(p / 0.42, 0, 1);
      const easedIn = fadeIn * fadeIn * (3 - 2 * fadeIn);
      const fadeOut = clamp((p - 0.55) / 0.41, 0, 1);
      const easedOut = fadeOut * fadeOut * (3 - 2 * fadeOut);
      const opacity = easedIn * (1 - easedOut) * 0.92;
      const scale = 1.04 - p * 0.04;

      wrapEl.style.opacity = opacity.toFixed(4);
      wrapEl.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;

      const delta = p - prevProgress;
      prevProgress = p;
      if (opacity > 0.01 && controller) {
        controller.driveScroll(p, delta);
      }
    };

    const st = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top bottom',
      end: 'top 18%',
      scrub: 0.45,
      onUpdate: (self) => {
        if (self.progress > 0.01) ensureMounted();
        updateVisual(self.progress);
      },
    });

    updateVisual(st.progress);

    return () => {
      mountObserver.disconnect();
      st.kill();
      controller?.destroy();
    };
  }, [sectionRef]);

  return (
    <div ref={wrapRef} className="steps-fluid-transition" aria-hidden="true">
      <div className="steps-fluid-fallback" />
      <canvas ref={canvasRef} className="steps-fluid-canvas" />
      <div className="steps-fluid-scrim" />
    </div>
  );
};
