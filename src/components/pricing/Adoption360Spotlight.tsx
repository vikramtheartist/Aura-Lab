import React from 'react';
import {
  formatPackagePrice,
  PricingCurrency,
  PricingPackageItem,
} from '../../data/pricingPackagesData';
import { RippleButton } from '../RippleButton';
import { ArrowRightSvg } from '../SvgIcons';

interface Adoption360SpotlightProps {
  pkg: PricingPackageItem;
  currency: PricingCurrency;
  isHighlighted?: boolean;
  onViewDetails: (pkg: PricingPackageItem, triggerEl: HTMLElement | null) => void;
}

export const Adoption360Spotlight: React.FC<Adoption360SpotlightProps> = ({
  pkg,
  currency,
  isHighlighted = false,
  onViewDetails,
}) => {
  const formattedPrice = formatPackagePrice(pkg.priceAed, currency);
  const contactHref = `/contact/?package=${encodeURIComponent(pkg.slug)}&currency=${currency}`;

  return (
    <article
      id={`pricing-pkg-${pkg.slug}`}
      className={`prc-flagship ${isHighlighted ? 'is-highlighted' : ''}`}
      aria-labelledby={`prc-title-${pkg.slug}`}
    >
      <div className="prc-flagship-top">
        <div className="prc-flagship-intro">
          <div className="prc-flagship-kicker-row">
            <span className="prc-flagship-kicker">
              <span className="pricing-studio-bolt" aria-hidden="true">
                ⚡
              </span>
              <span>{pkg.flagshipLabel ?? 'Flagship AuraLab Package'}</span>
            </span>
            <span className="prc-card-duration">{pkg.duration}</span>
          </div>

          <h3 id={`prc-title-${pkg.slug}`} className="prc-flagship-name">
            {pkg.name}
          </h3>
          <p className="prc-flagship-positioning">{pkg.positioning}</p>
        </div>

        <div className="prc-flagship-price-block">
          <div className="prc-flagship-price">{formattedPrice}</div>
          <span className="prc-flagship-note">{pkg.engagementNote}</span>
        </div>
      </div>

      {pkg.stages && (
        <div className="prc-stages-grid" role="list" aria-label="Adoption 360 four stages">
          {pkg.stages.map((stage) => (
            <div key={stage.step} className="prc-stage-card" role="listitem">
              <div className="prc-stage-head">
                <span className="prc-stage-step">{stage.step}</span>
                <span className="prc-stage-title">{stage.title}</span>
              </div>
              <ul className="prc-stage-list">
                {stage.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <div className="prc-flagship-footer">
        <p className="prc-flagship-exclusion">
          Note: {pkg.exclusions[0]}
        </p>

        <div className="prc-flagship-actions">
          <button
            type="button"
            className="prc-card-details-btn"
            onClick={(e) => onViewDetails(pkg, e.currentTarget)}
            aria-haspopup="dialog"
          >
            View Details
          </button>

          <RippleButton to={contactHref} className="btn pricing-cta-lime">
            <span>{pkg.ctaLabel}</span>
            <ArrowRightSvg size={15} />
          </RippleButton>
        </div>
      </div>
    </article>
  );
};
