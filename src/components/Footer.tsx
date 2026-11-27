import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../data/siteData';
import { HoverText } from './HoverText';
import { RippleButton } from './RippleButton';
import GlimmerVale from './originkit/ui/glimmer-vale';
import { assetUrl } from '../utils/assetUrl';

export const Footer: React.FC = () => {
  const footerTopRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');

    const sync = () => {
      setReducedMotion(motionMq.matches);
      setIsMobile(mobileMq.matches);
    };
    sync();

    motionMq.addEventListener('change', sync);
    mobileMq.addEventListener('change', sync);
    return () => {
      motionMq.removeEventListener('change', sync);
      mobileMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const topEl = footerTopRef.current;
    if (!topEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        document.documentElement.classList.toggle('footer-visible', entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(topEl);
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('footer-visible');
    };
  }, []);

  return (
    <footer className="glimmer-footer">
      <div className="glimmer-footer-bg" aria-hidden="true">
        <GlimmerVale
          speed={reducedMotion ? 0 : 48}
          density={isMobile ? 72 : 100}
          sparkle={isMobile ? 45 : 65}
          background="#000000"
          skyTop="#000000"
          skyHorizon="#000000"
          advanced={{
            skyMid: '#000000',
            horizonGlow: '#000000',
            horizonGlowStrength: 0,
            hotspotStrength: 0,
          }}
          style={{
            width: '100%',
            height: '100%',
            minWidth: 0,
            minHeight: 0,
          }}
        />
      </div>

      <div className="glimmer-footer-inner">
        <div ref={footerTopRef} className="glimmer-footer-top">
          <div className="glimmer-footer-brand">
            <Link to="/" className="glimmer-footer-logo" aria-label="AuraLab Home">
              <img src={assetUrl('Logo/AuraLab GoldWhite.svg')} alt="AuraLab" />
            </Link>
            <p className="glimmer-footer-tagline">
              From complex technology to products people understand, trust and adopt.
            </p>
          </div>

          <div className="glimmer-footer-nav-wrap">
            <nav className="glimmer-footer-nav" aria-label="Footer Navigation">
              {NAV_ITEMS.map((item) => (
                <Link key={item.path} to={item.path}>
                  <HoverText text={item.label} />
                </Link>
              ))}
            </nav>

            <RippleButton to="/contact" className="btn btn-white">
              Let&apos;s talk
            </RippleButton>
          </div>
        </div>

        <div className="glimmer-footer-bottom">
          <span>© 2026 AURALAB.DESIGN</span>
          <span>TERMS &amp; CONDITIONS</span>
        </div>
      </div>
    </footer>
  );
};
