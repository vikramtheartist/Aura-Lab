import React, { useEffect, useRef, useState } from 'react';

interface RefScrollBlurRevealProps {
  children: React.ReactNode;
  className?: string;
  maxBlur?: number;
}

export const RefScrollBlurReveal: React.FC<RefScrollBlurRevealProps> = ({
  children,
  className = '',
  maxBlur = 10,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [clarity, setClarity] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setClarity(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const entryStart = vh * 0.98;
      const entryEnd = vh * 0.62;
      if (rect.top <= entryEnd) {
        setClarity((prev) => (prev === 1 ? prev : 1));
      } else if (rect.top >= entryStart) {
        setClarity((prev) => (prev === 0 ? prev : 0));
      } else {
        const t = (entryStart - rect.top) / (entryStart - entryEnd);
        const next = Math.round(Math.min(1, Math.max(0, t)) * 50) / 50;
        setClarity((prev) => (prev === next ? prev : next));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const blurPx = ((1 - clarity) * maxBlur).toFixed(2);
  const opacity = (0.62 + clarity * 0.38).toFixed(3);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        filter: `blur(${blurPx}px)`,
        opacity: Number(opacity),
        willChange: 'filter, opacity',
      }}
    >
      {children}
    </div>
  );
};
