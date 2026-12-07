import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { FaqItemData } from '../../data/servicesCatalogData';

interface RefFaqSectionProps {
  faqs: FaqItemData[];
}

export const RefFaqSection: React.FC<RefFaqSectionProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    setOpenIndex(null);
  }, [faqs]);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="ref-site-max ref-space-large ref-faq-section">
      <div className="ref-faq-section__grid">
        <div>
          <h2 className="ref-eyebrow ref-opacity-70">QUESTIONS</h2>
        </div>

        <div className="ref-faq-section__list">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`ref-faq-item${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="ref-faq-item__trigger"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="ref-h6 ref-faq-item__question">{item.question}</span>
                  <span className="ref-icon-toggle-v2" aria-hidden="true">
                    <span className="ref-icon-toggle-v2__bar" />
                    <span className="ref-icon-toggle-v2__bar ref-icon-toggle-v2__bar--vert" />
                  </span>
                </button>

                <div className="ref-faq-item__answer-wrap">
                  <div className="ref-faq-item__answer-inner">
                    <p className="ref-body-normal ref-faq-item__answer">
                      {item.answer.map((seg, sIdx) => {
                        if (!seg.href) {
                          return <span key={sIdx}>{seg.text}</span>;
                        }
                        if (seg.internal) {
                          return (
                            <Link key={sIdx} to={seg.href}>
                              {seg.text}
                            </Link>
                          );
                        }
                        return (
                          <a
                            key={sIdx}
                            href={seg.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {seg.text}
                          </a>
                        );
                      })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
