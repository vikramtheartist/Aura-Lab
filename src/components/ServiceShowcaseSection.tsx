import React, { useEffect, useRef, useState } from 'react';
import { BENEFIT_CARDS, ServiceCardItem } from '../data/siteData';
import { clamp } from '../utils/scrollEffects';
import { TransparentVideo } from './TransparentVideo';
import { assetUrl } from '../utils/assetUrl';
import './ServiceShowcaseSection.css';

const ServiceMotifSvg: React.FC<{ motif: ServiceCardItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'diagnostic':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="28" height="20" rx="4" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.65" />
          <path d="M9 14H19M9 19H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85" />
          <circle cx="24.5" cy="16.5" r="3.5" stroke="#FBFF3E" strokeWidth="1.5" />
          <path d="M13 30H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
        </svg>
      );
    case 'strategy':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="8" cy="26" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18" cy="12" r="3" stroke="#FBFF3E" strokeWidth="1.5" />
          <circle cx="28" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.2 23.6L15.8 14.4M20.4 13.9L25.6 18.1" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.65" />
        </svg>
      );
    case 'ai':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="6" y="7" width="24" height="22" rx="6" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.65" />
          <circle cx="18" cy="18" r="4" stroke="#FBFF3E" strokeWidth="1.5" />
          <path d="M18 10V14M18 22V26M10 18H14M22 18H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      );
    case 'enterprise':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5" y="6" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.75" />
          <rect x="15" y="18" width="16" height="12" rx="3" stroke="#FBFF3E" strokeWidth="1.5" />
          <path d="M21 12H26C27.1 12 28 12.9 28 14V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>
      );
    case 'leadership':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="11" r="4" stroke="#FBFF3E" strokeWidth="1.5" />
          <circle cx="9" cy="25" r="3" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="18" cy="26" r="3" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="27" cy="25" r="3" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
          <path d="M16 14.5L10.8 22.3M18 15V23M20 14.5L25.2 22.3" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.6" />
        </svg>
      );
  }
};

export const ServiceShowcaseSection: React.FC = () => {
  const benefitsRef = useRef<HTMLElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useEffect(() => {
    const benEl = benefitsRef.current;
    if (!benEl) return;
    const benefitCards = Array.from(benEl.querySelectorAll<HTMLElement>('.benefit-card'));

    const onScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const winH = window.innerHeight;
      const rect = benEl.getBoundingClientRect();
      const elTop = scrollTop + rect.top;
      const denom = Math.max(1, benEl.offsetHeight - winH);
      const p = ((scrollTop - elTop) / denom) * 5;
      const overall = p <= 0 ? 0 : p < 5 ? p / 5 : 1;

      benEl.style.setProperty('--percent', overall.toFixed(4));
      benEl.style.setProperty('--percent1', clamp(p, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent2', clamp(p - 1, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent3', clamp(p - 2, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent4', clamp(p - 3, 0, 1).toFixed(4));
      benEl.style.setProperty('--percent5', clamp(p - 4, 0, 1).toFixed(4));
      if (p >= 0.16) {
        benEl.classList.add('bird-entered');
      } else if (p < 0.06) {
        benEl.classList.remove('bird-entered');
      }

      let closestIdx = 0;
      let closestDist = Infinity;
      benefitCards.forEach((card, idx) => {
        const start = idx * 0.85;
        const span = 1.5;
        const prog = clamp((p - start) / span, 0, 1);
        card.style.setProperty('--progress', prog.toFixed(4));
        const dist = Math.abs(prog - 0.5);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveServiceIdx((prev) => (prev === closestIdx ? prev : closestIdx));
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
    <section ref={benefitsRef} id="product-design-ai-innovation" className="startups-benefits">
      <div className="startups-benefits-sticky">
        <div className="startups-benefits-rocket">
          <TransparentVideo
            src={assetUrl('Chittu%20Flying.mp4')}
            hideBottomRightCorner
          />
        </div>

        <div className="startups-benefits-head">
          <h2>Product Design &amp; AI Innovation</h2>
          <p>Focused engagements. Senior product thinking. Clear outcomes.</p>
          <div className="service-progress-indicator" aria-live="polite">
            <span>{String(activeServiceIdx + 1).padStart(2, '0')}</span>
            <span className="service-progress-sep">/</span>
            <span className="service-progress-total">05</span>
          </div>
        </div>

        <div className="startups-benefits-cards">
          {BENEFIT_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className={`benefit-card ${card.id}`}
              style={{
                background: card.bg,
                border: card.border,
                color: card.color,
                ['--angle' as string]: `${card.angle}deg`,
                ['--yOffset' as string]: `${(idx % 2 === 0 ? -1 : 1) * 14}px`,
                ['--progress' as string]: 0,
                zIndex: idx + 1,
              }}
            >
              <div className="service-card-top">
                <span className="service-card-num">{card.number}</span>
                <div className="benefit-card-icon">
                  <ServiceMotifSvg motif={card.motif} />
                </div>
              </div>

              <div className="service-card-body">
                <h3>{card.title}</h3>
                <div className="service-card-price">{card.price}</div>
                <p>{card.text}</p>
                <ul className="service-card-highlights">
                  {card.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
