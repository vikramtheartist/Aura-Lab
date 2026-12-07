import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { StudioQuoteData } from '../../data/servicesCatalogData';
import { assetUrl } from '../../utils/assetUrl';

interface RefTestimonialSectionProps {
  data: StudioQuoteData;
}

export const RefTestimonialSection: React.FC<RefTestimonialSectionProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  const tokens = useMemo(() => {
    const quoteWords = data.quote.split(' ').map((word) => ({
      word,
      isAuthor: false,
    }));
    const authorWords = data.author.split(' ').map((word) => ({
      word,
      isAuthor: true,
    }));
    return [...quoteWords, ...authorWords];
  }, [data.quote, data.author]);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.92;
      const end = vh * 0.28;
      const raw = (start - rect.top) / (start - end);
      const next = Math.round(Math.min(1, Math.max(0, raw)) * 50) / 50;
      setProgress((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [data]);

  const total = tokens.length;

  return (
    <section className="ref-site-max ref-space-large ref-testimonial-section">
      <div className="ref-testimonial-section__top">
        <div className="ref-testimonial-section__logo-card">
          <img
            src={
              /^https?:\/\//i.test(data.logoPath) ? data.logoPath : assetUrl(data.logoPath)
            }
            alt={data.logoAlt}
            loading="lazy"
          />
        </div>
      </div>

      <div ref={containerRef}>
        <span className="ref-testimonial-section__quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote className="ref-h4 ref-testimonial-section__quote">
          {tokens.map((item, idx) => {
            const wordStart = (idx / total) * 0.78;
            const wordEnd = wordStart + 0.22;
            const t = Math.min(
              1,
              Math.max(0, (progress - wordStart) / (wordEnd - wordStart))
            );
            const blur = ((1 - t) * 7).toFixed(2);
            const baseOpacity = item.isAuthor ? 0.78 : 1;
            const opacity = (0.58 + t * (baseOpacity - 0.58)).toFixed(3);

            return (
              <span
                key={`${item.word}-${idx}`}
                className="ref-testimonial-word"
                style={{
                  opacity: Number(opacity),
                  filter: `blur(${blur}px)`,
                }}
              >
                {item.word}
                {idx < total - 1 ? '\u00A0' : ''}
              </span>
            );
          })}
        </blockquote>
      </div>
    </section>
  );
};
