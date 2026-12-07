import React from 'react';
import type { PricingCurrency } from '../../data/pricingPackagesData';

interface CurrencyToggleProps {
  currency: PricingCurrency;
  onChange: (currency: PricingCurrency) => void;
}

export const CurrencyToggle: React.FC<CurrencyToggleProps> = ({ currency, onChange }) => {
  return (
    <div className="pricing-currency-toggle" role="group" aria-label="Pricing currency">
      {(['AED', 'USD'] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={currency === code}
          className={`pricing-currency-btn ${currency === code ? 'active' : ''}`}
          onClick={() => onChange(code)}
        >
          {code}
        </button>
      ))}
    </div>
  );
};
