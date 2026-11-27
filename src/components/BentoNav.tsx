import React from 'react';
import { Link } from 'react-router-dom';
import { BENTO_PAGES } from '../data/siteData';
import { ArrowRightSvg } from './SvgIcons';

export const BentoNav: React.FC<{ excludePath?: string }> = ({ excludePath }) => {
  const items = excludePath ? BENTO_PAGES.filter((p) => p.path !== excludePath) : BENTO_PAGES;
  return (
    <nav className="other-pages" aria-label="Explore More Pages">
      <div className="other-pages-grid">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="block js_detect-scroll"
            style={{ ['--bg-img' as string]: `url('${item.img}')` }}
          >
            <div className="other-pages-top">
              <h3 className="other-pages-title">{item.title}</h3>
              <span className="other-pages-arrow">
                <ArrowRightSvg size={22} />
              </span>
            </div>

            <p className="other-pages-sub">
              {item.subtitlePrefix ? (
                <>
                  {item.subtitlePrefix}
                  <span className="highlight">{item.highlight}</span>
                </>
              ) : (
                item.subtitle
              )}
            </p>
          </Link>
        ))}
      </div>
    </nav>
  );
};
