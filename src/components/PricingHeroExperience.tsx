import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AURALAB_PRICING_SERVICES,
  CurrencyCode,
  getServicePrice,
  PricingServiceOption,
} from '../data/siteData';
import { matchAuraLabPackage, PackageMatchResult } from '../utils/pricingFinder';
import { ArrowRightSvg } from './SvgIcons';
import './PricingHeroExperience.css';

interface PricingHeroExperienceProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onSelectServiceId: (serviceId: PricingServiceOption['id']) => void;
  onScrollToPackages: () => void;
}

const PROMPT_SUGGESTIONS: string[] = [
  'Build an MVP',
  'AI UX prototype',
  'Redesign a product',
  'Ongoing design support',
];

export const PricingHeroExperience: React.FC<PricingHeroExperienceProps> = ({
  currency,
  onCurrencyChange,
  onSelectServiceId,
  onScrollToPackages,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isMatching, setIsMatching] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<PackageMatchResult | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const executeMatch = (rawText: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setErrorMsg(null);

    const finalize = () => {
      const outcome = matchAuraLabPackage(rawText);
      setIsMatching(false);
      if (!outcome.ok) {
        setRecommendation(null);
        setErrorMsg(outcome.error);
        inputRef.current?.focus();
        return;
      }
      setRecommendation(outcome.data);
      onSelectServiceId(outcome.data.service.id);
    };

    if (prefersReducedMotion || !rawText.trim()) {
      finalize();
      return;
    }

    setIsMatching(true);
    timerRef.current = window.setTimeout(finalize, 180);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeMatch(query);
  };

  const handleChipClick = (chip: string) => {
    setQuery(chip);
    inputRef.current?.focus();
    executeMatch(chip);
  };

  return (
    <div className="prc-hero-copy">
      <h1 className="prc-hero-h1">
        <span className="prc-hero-line">Pricing for</span>
        <span className="prc-hero-line prc-hero-h1-accent">your product journey.</span>
      </h1>

      <p className="prc-hero-sub">
        Design, build, and scale experiences — with flexible, outcome-based packages.
      </p>

      <div className="prc-finder-wrap" aria-label="AI Package Finder">
        <form
          className={`prc-finder-bar ${isFocused ? 'is-focused' : ''} ${
            errorMsg ? 'has-error' : ''
          }`}
          onSubmit={handleSubmit}
          noValidate
        >
          <span
            className="prc-finder-sparkle"
            aria-hidden="true"
            onClick={() => inputRef.current?.focus()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C12 7.52285 7.52285 12 2 12C7.52285 12 12 16.4772 12 22C12 16.4772 16.4772 12 22 12C16.4772 12 12 7.52285 12 2Z"
                fill="#FFFFFF"
              />
            </svg>
          </span>

          <label htmlFor="prc-finder-input" className="sr-only">
            Describe your goal or need
          </label>
          <input
            id="prc-finder-input"
            ref={inputRef}
            type="text"
            className="prc-finder-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Describe your goal or need..."
            aria-invalid={Boolean(errorMsg)}
            aria-describedby={errorMsg ? 'prc-finder-error' : undefined}
          />

          <span className="prc-finder-badge" aria-hidden="true">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
                fill="currentColor"
              />
            </svg>
            <span>AI Package Finder</span>
          </span>

          <button
            type="submit"
            className="prc-finder-submit"
            disabled={isMatching}
            aria-label="Find matching engagement package"
          >
            {isMatching ? (
              <span className="prc-finder-spinner" aria-hidden="true" />
            ) : (
              <ArrowRightSvg size={16} />
            )}
          </button>
        </form>

        {isMatching && (
          <p className="prc-finder-status" role="status" aria-live="polite">
            Matching your challenge against AuraLab&apos;s engagements...
          </p>
        )}

        {errorMsg && (
          <p id="prc-finder-error" className="prc-finder-error" role="alert">
            {errorMsg}
          </p>
        )}

        <div className="prc-finder-chips-wrap">
          <span className="prc-finder-chips-label">For example:</span>
          <div className="prc-finder-chips" role="group" aria-label="Suggested prompts">
            {PROMPT_SUGGESTIONS.map((chip, idx) => (
              <button
                key={chip}
                type="button"
                className={`prc-finder-chip ${
                  query === chip || (!query && idx === 0) ? 'is-selected' : ''
                }`}
                onClick={() => handleChipClick(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {recommendation && (
          <div className="prc-finder-result" role="status" aria-live="polite">
            <div className="prc-finder-result-top">
              <div className="prc-finder-result-badges">
                <span className="prc-rec-kicker">
                  RECOMMENDED · {recommendation.service.number} /{' '}
                  {String(AURALAB_PRICING_SERVICES.length).padStart(2, '0')}
                </span>
                <span className="prc-rec-pillar">{recommendation.primaryPillar}</span>
              </div>
              <button
                type="button"
                className="prc-rec-dismiss"
                onClick={() => setRecommendation(null)}
                aria-label="Dismiss recommendation"
              >
                ×
              </button>
            </div>

            <div className="prc-rec-main">
              <div>
                <h2 className="prc-rec-title">{recommendation.service.title}</h2>
                <p className="prc-rec-format">{recommendation.engagementFormat}</p>
              </div>
              <div className="prc-rec-price-group">
                <div className="prc-rec-price">
                  {getServicePrice(recommendation.service, currency)}
                  {recommendation.service.unit ? <span> {recommendation.service.unit}</span> : null}
                </div>
                <div className="prc-rec-currency" role="group" aria-label="Currency selector">
                  {(['AED', 'USD'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={currency === code}
                      className={`prc-rec-currency-btn ${currency === code ? 'is-active' : ''}`}
                      onClick={() => onCurrencyChange(code)}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="prc-rec-rationale">
              <strong>Why it fits:</strong> {recommendation.rationale}
            </p>

            <div className="prc-rec-actions">
              <button
                type="button"
                className="prc-rec-primary"
                onClick={() => {
                  onSelectServiceId(recommendation.service.id);
                  onScrollToPackages();
                }}
              >
                View matched package ↓
              </button>
              <Link to="/contact/" className="prc-rec-secondary">
                <span>Discuss this project</span>
                <ArrowRightSvg size={13} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
