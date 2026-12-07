import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FOOTER_LINK_GROUPS } from '../data/siteData';
import { HoverText } from './HoverText';
import { RippleButton } from './RippleButton';
import { assetUrl } from '../utils/assetUrl';

const LazyGlimmerVale = lazy(() => import('./originkit/ui/glimmer-vale'));

export const Footer: React.FC = () => {
  const { pathname } = useLocation();
  const footerRef = useRef<HTMLElement>(null);
  const footerTopRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mountCanvas, setMountCanvas] = useState(false);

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
    document.documentElement.classList.remove('footer-visible');
    const topEl = footerTopRef.current;
    if (!topEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldHide = entry.isIntersecting && window.scrollY > 120;
        document.documentElement.classList.toggle('footer-visible', shouldHide);
      },
      { threshold: 0.05 }
    );

    observer.observe(topEl);
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('footer-visible');
    };
  }, [pathname]);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || mountCanvas) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMountCanvas(true);
          io.disconnect();
        }
      },
      { rootMargin: '360px 0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mountCanvas]);

  return (
    <footer ref={footerRef} className="glimmer-footer">
      <div className="glimmer-footer-bg" aria-hidden="true">
        {mountCanvas ? (
          <Suspense fallback={null}>
            <LazyGlimmerVale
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
          </Suspense>
        ) : null}
      </div>

      <div className="glimmer-footer-inner">
        <div ref={footerTopRef} className="glimmer-footer-top">
          <div className="glimmer-footer-brand">
            <Link to="/" className="glimmer-footer-logo" aria-label="AuraLab Home">
              <img src={assetUrl('Logo/AuraLab GoldWhite.svg')} alt="AuraLab.Design" width={174} height={35} />
            </Link>
            <p className="glimmer-footer-tagline">
              Founder-led Product Design &amp; AI Innovation Studio — making complex technology
              clear, useful and adopted across Dubai, UAE, GCC, UK, Europe and worldwide.
            </p>
          </div>

          <div className="glimmer-footer-nav-wrap">
            <nav className="glimmer-footer-columns" aria-label="Footer Navigation">
              {FOOTER_LINK_GROUPS.map((group) => (
                <div key={group.heading} className="glimmer-footer-col">
                  <span className="glimmer-footer-col-title">{group.heading}</span>
                  <div className="glimmer-footer-nav">
                    {group.links.map((item) => (
                      <Link key={item.path} to={item.path}>
                        <HoverText text={item.label} />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>

            <RippleButton to="/contact/" className="btn btn-white">
              Let&apos;s talk
            </RippleButton>
          </div>
        </div>

        <div className="glimmer-footer-bottom">
          <span>© 2026 AURALAB.DESIGN · PRODUCT DESIGN &amp; AI INNOVATION STUDIO</span>
          <span>DUBAI · UAE · GCC · UK · EUROPE · WORLDWIDE</span>
        </div>
      </div>
    </footer>
  );
};
