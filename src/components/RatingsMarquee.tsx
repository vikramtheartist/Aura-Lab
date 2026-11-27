import React from 'react';
import { RATINGS_LOGOS } from '../data/siteData';

export const RatingsMarquee: React.FC = () => {
  return (
    <div className="ratings">
      <div className="ratings-track">
        {[0, 1, 2].map((repeatIdx) => (
          <div className="ratings-group" key={repeatIdx} aria-hidden={repeatIdx > 0}>
            {RATINGS_LOGOS.map((logo) => (
              <React.Fragment key={`${repeatIdx}-${logo.name}`}>
                <div className="ratings-item">
                  <img src={logo.src} alt={logo.name} loading="eager" />
                </div>
                <span className="ratings-divider" />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
