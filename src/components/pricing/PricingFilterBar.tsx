import React from 'react';
import {
  PRICING_CATEGORIES,
  PricingCategory,
  PricingCurrency,
} from '../../data/pricingPackagesData';
import { CurrencyToggle } from './CurrencyToggle';

interface PricingFilterBarProps {
  activeCategory: PricingCategory;
  onCategoryChange: (category: PricingCategory) => void;
  currency: PricingCurrency;
  onCurrencyChange: (currency: PricingCurrency) => void;
  visibleCount: number;
}

export const PricingFilterBar: React.FC<PricingFilterBarProps> = ({
  activeCategory,
  onCategoryChange,
  currency,
  onCurrencyChange,
  visibleCount,
}) => {
  return (
    <div id="pricing-packages" className="pricing-controls-row">
      <div className="pricing-tabs" role="tablist" aria-label="Pricing package categories">
        {PRICING_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="pricing-packages-panel"
              className={`pricing-tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="pricing-studio-meta">
        <CurrencyToggle currency={currency} onChange={onCurrencyChange} />

        <span className="pricing-meta-divider" aria-hidden="true" />

        <div className="pricing-studio-pill" aria-live="polite">
          <span className="pricing-studio-bolt" aria-hidden="true">
            ⚡
          </span>
          <span>
            {visibleCount} {visibleCount === 1 ? 'package' : 'packages'}
          </span>
        </div>
      </div>
    </div>
  );
};
