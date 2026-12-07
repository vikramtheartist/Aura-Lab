import React, { useEffect, useRef } from 'react';
import {
  formatPackagePrice,
  PricingCurrency,
  PricingPackageItem,
} from '../../data/pricingPackagesData';
import { RippleButton } from '../RippleButton';
import { ArrowRightSvg } from '../SvgIcons';

interface PackageDetailDrawerProps {
  pkg: PricingPackageItem | null;
  currency: PricingCurrency;
  onClose: () => void;
}

export const PackageDetailDrawer: React.FC<PackageDetailDrawerProps> = ({
  pkg,
  currency,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!pkg) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const formattedPrice = formatPackagePrice(pkg.priceAed, currency);
  const contactHref = `/contact/?package=${encodeURIComponent(pkg.slug)}&currency=${currency}`;

  return (
    <div
      className="prc-drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="prc-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="prc-drawer-title"
      >
        <div className="prc-drawer-header">
          <div>
            <span className="prc-card-cat">{pkg.category}</span>
            <h3 id="prc-drawer-title" className="prc-drawer-title">
              {pkg.name}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="prc-drawer-close"
            onClick={onClose}
            aria-label="Close package details"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="prc-drawer-body">
          <div className="prc-drawer-summary-bar">
            <div>
              <div className="prc-drawer-price">
                <span>{formattedPrice}</span>
                {pkg.billingSuffix && <span className="prc-card-unit"> {pkg.billingSuffix}</span>}
              </div>
              <p className="prc-drawer-duration">
                {pkg.duration}
                {pkg.engagementNote ? ` · ${pkg.engagementNote}` : ''}
              </p>
            </div>
            <p className="prc-drawer-positioning">{pkg.positioning}</p>
          </div>

          <div className="prc-drawer-section">
            <h4>Scope</h4>
            <p>{pkg.scope}</p>
          </div>

          {pkg.stages ? (
            <div className="prc-drawer-section">
              <h4>Four-stage deliverables</h4>
              <div className="prc-drawer-stages">
                {pkg.stages.map((stage) => (
                  <div key={stage.step} className="prc-drawer-stage">
                    <h5>
                      <span>{stage.step}</span> — {stage.title}
                    </h5>
                    <ul className="prc-drawer-list">
                      {stage.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="prc-drawer-section">
              <h4>Full deliverables</h4>
              <ul className="prc-drawer-list">
                {pkg.fullDeliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {pkg.optionalUpgrade && (
            <div className="prc-drawer-section prc-drawer-box">
              <h4>
                Optional upgrade: {pkg.optionalUpgrade.title} (+{' '}
                {formatPackagePrice(pkg.optionalUpgrade.priceAed, currency)})
              </h4>
              <ul className="prc-drawer-list">
                {pkg.optionalUpgrade.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {pkg.aiCapabilities && pkg.aiCapabilities.length > 0 && (
            <div className="prc-drawer-section prc-drawer-box">
              <h4>AI experience capabilities where relevant</h4>
              <ul className="prc-drawer-list">
                {pkg.aiCapabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {pkg.exclusions.length > 0 && (
            <div className="prc-drawer-section prc-drawer-exclusions">
              <h4>Important exclusions</h4>
              <ul className="prc-drawer-list">
                {pkg.exclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="prc-drawer-footer">
          <button type="button" className="prc-card-details-btn" onClick={onClose}>
            Close
          </button>
          <RippleButton to={contactHref} className="btn pricing-cta-lime">
            <span>{pkg.ctaLabel}</span>
            <ArrowRightSvg size={15} />
          </RippleButton>
        </div>
      </div>
    </div>
  );
};
