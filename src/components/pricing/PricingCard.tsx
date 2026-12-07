import React from 'react';
import {
  formatPackagePrice,
  PricingCurrency,
  PricingPackageItem,
} from '../../data/pricingPackagesData';
import { ArrowRightSvg } from '../SvgIcons';

interface PricingCardProps {
  pkg: PricingPackageItem;
  currency: PricingCurrency;
  isHighlighted?: boolean;
  onViewDetails: (pkg: PricingPackageItem, triggerEl: HTMLElement | null) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  pkg,
  currency,
  isHighlighted = false,
  onViewDetails,
}) => {
  const formattedPrice = formatPackagePrice(pkg.priceAed, currency);

  return (
    <article
      id={`pricing-pkg-${pkg.slug}`}
      className={`prc-card ${isHighlighted ? 'is-highlighted' : ''}`}
      style={{ ['--card-glow' as string]: pkg.ambientGlow }}
      aria-labelledby={`prc-title-${pkg.slug}`}
    >
      <div className="prc-card-glow" aria-hidden="true" />

      <div className="prc-card-inner">
        <div className="prc-card-meta-row">
          <h3 id={`prc-title-${pkg.slug}`} className="prc-card-kicker">
            {pkg.name}
          </h3>
          <span className="prc-card-duration">{pkg.cardDuration}</span>
        </div>

        <div className="prc-card-price">
          <span>{formattedPrice}</span>
          {pkg.billingSuffix && <span className="prc-card-unit"> {pkg.billingSuffix}</span>}
        </div>

        <p className="prc-card-subtitle">{pkg.cardSubtitle}</p>

        <div className="prc-card-rule" aria-hidden="true" />

        <ul className="prc-card-highlights" aria-label={`${pkg.name} highlights`}>
          {pkg.cardBullets.map((item) => (
            <li key={item} className="prc-card-highlight">
              <span className="pricing-check-badge" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8.5L6.5 11.5L12.5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="prc-card-view-btn"
          onClick={(e) => onViewDetails(pkg, e.currentTarget)}
          aria-haspopup="dialog"
        >
          <span>View Details</span>
          <ArrowRightSvg size={14} />
        </button>
      </div>
    </article>
  );
};
