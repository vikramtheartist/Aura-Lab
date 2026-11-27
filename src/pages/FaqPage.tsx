import React, { useState } from 'react';
import { FAQ_TABS } from '../data/siteData';
import { ArrowDownSvg } from '../components/SvgIcons';
import './FaqPage.css';

export const FaqPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleTabClick = (idx: number) => {
    setActiveTab(idx);
    setOpenIndex(0);
  };

  const currentTab = FAQ_TABS[activeTab];

  return (
    <main>
      <section className="faq-page">
        <div className="faq-visual">
          <video
            src="https://fancy.design/static/video/Puzzle.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        <div>
          <h1 className="faq-h1">Frequently Asked Questions</h1>

          <div className="faq-tabs">
            {FAQ_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                className={`faq-tab-btn ${activeTab === idx ? 'active' : ''}`}
                onClick={() => handleTabClick(idx)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div key={currentTab.id} className="faq-list faq-tab-panel">
            {currentTab.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={`faq-el ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-arrow">
                      <ArrowDownSvg size={18} />
                    </span>
                  </button>
                  <div className="faq-answer-wrap" style={{ maxHeight: isOpen ? 600 : 0 }}>
                    <div className="faq-answer-inner">
                      <p>{item.a}</p>
                      {item.bullets && (
                        <ul>
                          {item.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
