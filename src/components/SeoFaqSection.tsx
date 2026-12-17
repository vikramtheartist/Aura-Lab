import React, { useState } from 'react';
import { FaqItem } from '../seo/routeMeta';
import { ArrowDownSvg } from './SvgIcons';
import './SeoFaqSection.css';

interface SeoFaqSectionProps {
  kicker?: string;
  heading?: string;
  items: FaqItem[];
  theme?: 'dark' | 'light';
}

export const SeoFaqSection: React.FC<SeoFaqSectionProps> = ({
  kicker = '/ FREQUENTLY ASKED QUESTIONS',
  heading = 'Common questions.',
  items,
  theme = 'dark',
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      className={`seo-faq-section ${theme === 'light' ? 'is-light' : ''}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="seo-faq-shell">
        <div className="seo-faq-head">
          {kicker ? <span className="seo-faq-kicker">{kicker}</span> : null}
          <h2 className="seo-faq-h2">{heading}</h2>
        </div>

        <div className="seo-faq-list">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question} className={`seo-faq-item ${isOpen ? 'open' : ''}`}>
                <h3 className="seo-faq-q-wrap">
                  <button
                    type="button"
                    className="seo-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="seo-faq-arrow" aria-hidden="true">
                      <ArrowDownSvg size={18} />
                    </span>
                  </button>
                </h3>
                <div className="seo-faq-panel" hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
