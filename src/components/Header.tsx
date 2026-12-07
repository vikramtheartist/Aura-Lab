import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../data/siteData';
import { HoverText } from './HoverText';
import { RippleButton } from './RippleButton';
import { assetUrl } from '../utils/assetUrl';

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="header">
        <Link to="/" className="header-logo" aria-label="AuraLab Home">
          <img src={assetUrl('Logo/AuraLab GoldWhite.svg')} alt="AuraLab" width={199} height={40} />
        </Link>

        <nav className="header-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            if (item.external) {
              return (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <HoverText text={item.label} />
                </a>
              );
            }
            const normPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
            const isActive = item.path === '/' ? normPath === '/' : normPath.startsWith(item.path);
            return (
              <Link key={item.path} to={item.path} className={isActive ? 'active' : ''}>
                <HoverText text={item.label} />
              </Link>
            );
          })}
        </nav>

        <div className="header-right">
          <RippleButton to="/contact/" className="btn btn-white header-talk">
            Let&apos;s talk
          </RippleButton>

          <button
            type="button"
            className={`header-burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
        <div className="mobile-menu-links">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.path}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.path} to={item.path} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            )
          )}
        </div>

        <div style={{ marginTop: 32 }}>
          <RippleButton to="/contact/" className="btn btn-white" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk
          </RippleButton>
        </div>
      </nav>
    </>
  );
};
