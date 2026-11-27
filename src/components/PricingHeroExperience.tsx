import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AURALAB_PRICING_SERVICES, PricingServiceOption } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import './PricingHeroExperience.css';

interface PricingHeroExperienceProps {
  onSelectServiceId: (serviceId: string) => void;
  onScrollToPackages: () => void;
}

const PRICING_SUGGESTIONS = [
  'We launched AI features, but adoption is low',
  'We need product clarity before engineering',
  'Modernize a complex enterprise platform',
  'Ongoing senior product design leadership',
];

function matchPricingPackage(query: string): {
  service: PricingServiceOption;
  rationale: string;
} {
  const q = query.toLowerCase();

  if (
    q.includes('lead') ||
    q.includes('fractional') ||
    q.includes('ongoing') ||
    q.includes('monthly') ||
    q.includes('partner') ||
    q.includes('advisor') ||
    q.includes('retainer')
  ) {
    const service =
      AURALAB_PRICING_SERVICES.find((s) => s.id === 'design-leadership') ??
      AURALAB_PRICING_SERVICES[4];
    return {
      service,
      rationale:
        'For continuous senior design direction, architecture reviews, and weekly alignment with your product and engineering teams.',
    };
  }

  if (
    q.includes('enterprise') ||
    q.includes('modern') ||
    q.includes('legacy') ||
    q.includes('platform') ||
    q.includes('scale') ||
    q.includes('complex')
  ) {
    const service =
      AURALAB_PRICING_SERVICES.find((s) => s.id === 'transformation') ??
      AURALAB_PRICING_SERVICES[3];
    return {
      service,
      rationale:
        'Built for multi-workflow enterprise systems that need streamlined information architecture and modern interaction patterns.',
    };
  }

  if (
    q.includes('clarity') ||
    q.includes('discover') ||
    q.includes('strategy') ||
    q.includes('roadmap') ||
    q.includes('before') ||
    q.includes('direction') ||
    q.includes('research')
  ) {
    const service =
      AURALAB_PRICING_SERVICES.find((s) => s.id === 'strategy') ??
      AURALAB_PRICING_SERVICES[1];
    return {
      service,
      rationale:
        'Aligns user needs, product priorities, and experience strategy before committing significant engineering cycles.',
    };
  }

  if (
    q.includes('audit') ||
    q.includes('diagnostic') ||
    q.includes('assess') ||
    q.includes('review') ||
    q.includes('quick') ||
    q.includes('start')
  ) {
    const service =
      AURALAB_PRICING_SERVICES.find((s) => s.id === 'diagnostic') ??
      AURALAB_PRICING_SERVICES[0];
    return {
      service,
      rationale:
        'A fast, focused diagnostic to pinpoint UX friction, trust gaps, and the highest-leverage next steps.',
    };
  }

  // Default & AI adoption / prototype match
  const service =
    AURALAB_PRICING_SERVICES.find((s) => s.id === 'ai-prototype') ??
    AURALAB_PRICING_SERVICES[2];
  return {
    service,
    rationale:
      'Turns under-adopted AI capability into an intuitive, trustworthy, interactive product experience.',
  };
}

export const PricingHeroExperience: React.FC<PricingHeroExperienceProps> = ({
  onSelectServiceId,
  onScrollToPackages,
}) => {
  const astroRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    prompt: string;
    service: PricingServiceOption;
    rationale: string;
  } | null>(null);

  // Authentic VikramTheArtist S-curve slalom skating + cursor parallax
  useEffect(() => {
    const astro = astroRef.current;
    const clouds = cloudsRef.current;
    if (!astro) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      astro.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
      astro.style.opacity = '1';
      return;
    }

    let rafId = 0;
    let isRunning = false;
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const update = () => {
      currentScroll += (targetScroll - currentScroll) * 0.12;
      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      const s = currentScroll;
      const t = Math.min(s / 650, 1.25);
      const easedT = t < 1 ? 1 - Math.pow(1 - t, 2.0) : t;

      const carveFrequency = 1.7 * Math.PI;
      const waveAmp = 68 * Math.max(1 - t * 0.35, 0.45);
      const carveWave = Math.sin(t * carveFrequency) * waveAmp;

      const cursorX = currentMouseX * 36;
      const cursorY = currentMouseY * 24;
      const cursorTilt = currentMouseX * 5.5 + currentMouseY * 2.0;

      const moveX = -easedT * 140 + carveWave + cursorX;
      const moveY = -easedT * 260 + cursorY;
      const scale = Math.max(1 - easedT * 0.58, 0.42);

      const bankingAmp = 7.8 * Math.max(1 - t * 0.35, 0.45);
      const bankingTilt = Math.cos(t * carveFrequency) * bankingAmp * Math.min(t * 4.0, 1);
      const tilt = bankingTilt + easedT * 1.5 + cursorTilt;

      const vh = window.innerHeight || 900;
      const fadeProgress = Math.max(0, Math.min((s - vh * 0.65) / (vh * 0.45), 1));
      const astroOpacity = Number((1 - Math.pow(fadeProgress, 1.4)).toFixed(3));

      if (astroOpacity <= 0.01) {
        astro.style.opacity = '0';
        astro.style.visibility = 'hidden';
      } else {
        astro.style.visibility = 'visible';
        astro.style.opacity = String(astroOpacity);
        astro.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${tilt.toFixed(2)}deg)`;
      }

      if (clouds) {
        const cloudOpacity = Math.max(0, 1 - s / (vh * 1.1));
        clouds.style.opacity = cloudOpacity.toFixed(3);
      }

      const isScrollMoving = Math.abs(targetScroll - currentScroll) >= 0.1;
      const isMouseMoving =
        Math.abs(targetMouseX - currentMouseX) >= 0.001 ||
        Math.abs(targetMouseY - currentMouseY) >= 0.001;

      if (isScrollMoving || isMouseMoving) {
        rafId = requestAnimationFrame(update);
      } else {
        isRunning = false;
      }
    };

    const schedule = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(update);
      }
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
      schedule();
    };

    const onMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      targetMouseX = Math.max(-1, Math.min(1, (e.clientX - cx) / cx));
      targetMouseY = Math.max(-1, Math.min(1, (e.clientY - cy) / cy));
      schedule();
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleAsk = (text?: string) => {
    const q = (text ?? query).trim();
    if (!q) return;
    if (text) setQuery(text);
    const match = matchPricingPackage(q);
    setRecommendation({
      prompt: q,
      service: match.service,
      rationale: match.rationale,
    });
    onSelectServiceId(match.service.id);
  };

  return (
    <section className="vta-hero" aria-label="AuraLab Pricing Overview">
      {/* Original VikramTheArtist Hero Sky Background */}
      <img
        className="vta-hero-bg-img"
        src={assetUrl('IMG/Landing_background.webp')}
        alt=""
        decoding="async"
      />

      {/* Light Clouds & Passing Sky Atmosphere */}
      <div ref={cloudsRef} className="vta-clouds-stage" aria-hidden="true">
        <div className="vta-lc-layer vta-lc-1" />
        <div className="vta-lc-layer vta-lc-2" />
        <div className="vta-lc-layer vta-lc-3" />
        <div className="vta-lc-layer vta-lc-4" />

        <div className="vta-passing-cloud vta-passing-cloud-a">
          <picture>
            <source type="image/avif" srcSet={assetUrl('IMG/Clouds_3-640.avif')} />
            <source type="image/webp" srcSet={assetUrl('IMG/Clouds_3-640.webp')} />
            <img src={assetUrl('IMG/Clouds_3.png')} alt="" decoding="async" />
          </picture>
        </div>
        <div className="vta-passing-cloud vta-passing-cloud-b">
          <picture>
            <source type="image/avif" srcSet={assetUrl('IMG/Clouds_2-540.avif')} />
            <source type="image/webp" srcSet={assetUrl('IMG/Clouds_2-540.webp')} />
            <img src={assetUrl('IMG/Clouds_2.png')} alt="" decoding="async" />
          </picture>
        </div>
      </div>

      {/* Skater Astronaut in the right sky */}
      <div ref={astroRef} className="vta-skater-astronaut" aria-hidden="true">
        <picture>
          <source
            type="image/avif"
            srcSet={`${assetUrl('IMG/Astronaut_Skateboard_Light-360.avif')} 360w, ${assetUrl('IMG/Astronaut_Skateboard_Light-540.avif')} 540w, ${assetUrl('IMG/Astronaut_Skateboard_Light-720.avif')} 720w`}
            sizes="clamp(220px, 28vw, 440px)"
          />
          <source
            type="image/webp"
            srcSet={`${assetUrl('IMG/Astronaut_Skateboard_Light-360.webp')} 360w, ${assetUrl('IMG/Astronaut_Skateboard_Light-540.webp')} 540w, ${assetUrl('IMG/Astronaut_Skateboard_Light-720.webp')} 720w`}
            sizes="clamp(220px, 28vw, 440px)"
          />
          <img
            src={assetUrl('IMG/Astronaut_Skateboard_Light.png')}
            alt=""
            decoding="async"
          />
        </picture>
      </div>

      {/* Foreground Hero Content + Secondary AI Pricing Assistant */}
      <div className="vta-hero-inner">
        <div className="vta-hero-copy">
          <h1 className="vta-hero-h1">
            <span className="vta-hero-line">Pricing built for</span>
            <span className="vta-hero-line vta-hero-line-muted">
              your <em className="vta-hero-em">product stage.</em>
            </span>
          </h1>

          <p className="vta-hero-sub">
            From focused AI experience diagnostics to ongoing senior design leadership.
          </p>

          <div className="vta-hero-actions">
            <button
              type="button"
              onClick={onScrollToPackages}
              className="vta-btn-primary"
            >
              <span>Explore packages</span>
              <span className="vta-btn-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </span>
            </button>

            <Link to="/services" className="vta-link-secondary">
              <span>Explore capabilities</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Secondary AI Pricing Assistant (Adapted from GeminiPromptBar) */}
        <div className="vta-ai-assistant" aria-label="Pricing Package Assistant">
          <div
            className={`vta-command-bar ${isFocused ? 'focused' : ''}`}
            onClick={() => inputRef.current?.focus()}
          >
            <span className="vta-sparkle-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M12 2C12 7.52285 7.52285 12 2 12C7.52285 12 12 16.4772 12 22C12 16.4772 16.4772 12 22 12C16.4772 12 12 7.52285 12 2Z"
                  fill="#433cf7"
                />
              </svg>
            </span>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAsk();
                }
              }}
              placeholder="Not sure which engagement fits? Describe your challenge…"
              aria-label="Describe your product or AI challenge"
            />

            <button
              type="button"
              className="vta-command-submit"
              onClick={(e) => {
                e.stopPropagation();
                handleAsk();
              }}
              disabled={!query.trim()}
              aria-label="Find matching package"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="vta-suggestion-chips">
            {PRICING_SUGGESTIONS.map((chip) => (
              <button
                key={chip}
                type="button"
                className="vta-chip"
                onClick={() => handleAsk(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          {recommendation && (
            <div className="vta-recommendation-card" role="status" aria-live="polite">
              <div className="vta-rec-head">
                <div>
                  <span className="vta-rec-kicker">
                    SUGGESTED PACKAGE · {recommendation.service.number} / 05
                  </span>
                  <h3>{recommendation.service.title}</h3>
                </div>
                <span className="vta-rec-price">
                  {recommendation.service.price}
                  {recommendation.service.unit ? ` ${recommendation.service.unit}` : ''}
                </span>
              </div>
              <p className="vta-rec-rationale">{recommendation.rationale}</p>
              <div className="vta-rec-actions">
                <button
                  type="button"
                  className="vta-rec-jump"
                  onClick={() => {
                    onSelectServiceId(recommendation.service.id);
                    onScrollToPackages();
                  }}
                >
                  Select &amp; view full scope ↓
                </button>
                <button
                  type="button"
                  className="vta-rec-clear"
                  onClick={() => setRecommendation(null)}
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
