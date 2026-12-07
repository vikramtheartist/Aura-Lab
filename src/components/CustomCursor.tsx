import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDownSvg } from './SvgIcons';

export const CustomCursor: React.FC = () => {
  const { pathname } = useLocation();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<'default' | 'min' | 'hover' | 'hover-text' | 'arrow-down'>('default');
  const [hoverText, setHoverText] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMode('default');
    setHoverText('');
  }, [pathname]);

  useEffect(() => {
    if (!mounted || !window.matchMedia('(pointer: fine)').matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = -200;
    let mouseY = -200;
    let posX = -200;
    let posY = -200;
    let isReady = false;
    let lastMode: 'default' | 'min' | 'hover' | 'hover-text' | 'arrow-down' = 'default';
    let lastHoverText = '';

    const ticker = () => {
      const dx = mouseX - posX;
      const dy = mouseY - posY;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) return;
      posX += dx * 0.22;
      posY += dy * 0.22;
      gsap.set(cursor, { x: posX, y: posY });
    };

    gsap.ticker.add(ticker);

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isReady) {
        isReady = true;
        posX = mouseX;
        posY = mouseY;
        gsap.set(cursor, { x: posX, y: posY });
        setReady(true);
      }

      const target = e.target as HTMLElement | null;
      if (!target || typeof target.closest !== 'function') return;

      const hoverTextEl = target.closest<HTMLElement>('[data-hover-text]');
      let nextMode: typeof lastMode = 'default';
      let nextText = '';

      if (hoverTextEl) {
        nextText = hoverTextEl.getAttribute('data-hover-text') || 'View';
        nextMode = 'hover-text';
      } else if (target.closest('[data-hover-arrow-down]')) {
        nextMode = 'arrow-down';
      } else if (target.closest('.btn, .header a, .header button, .mobile-menu a')) {
        nextMode = 'min';
      } else if (target.closest('a, button, [data-hover], input, textarea, label')) {
        nextMode = 'hover';
      }

      if (nextMode !== lastMode) {
        lastMode = nextMode;
        setMode(nextMode);
      }
      if (nextText !== lastHoverText) {
        lastHoverText = nextText;
        setHoverText(nextText);
      }

      const magEl = target.closest<HTMLElement>('[data-magnetic]');
      if (magEl) {
        const rect = magEl.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        gsap.to(magEl, {
          x: (relX / rect.width) * 16,
          y: (relY / rect.height) * 16,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || typeof target.closest !== 'function') return;
      const magEl = target.closest<HTMLElement>('[data-magnetic]');
      if (magEl) {
        gsap.to(magEl, { x: 0, y: 0, duration: 0.45, ease: 'power2.out' });
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      gsap.ticker.remove(ticker);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, [mounted]);

  if (!mounted) return null;

  const modeClass =
    mode === 'hover-text'
      ? 'cursor-hover-text'
      : mode === 'hover'
        ? 'cursor-hover'
        : mode === 'min'
          ? 'cursor-min'
          : mode === 'arrow-down'
            ? 'cursor-hover-arrow-down'
            : '';

  return (
    <div ref={cursorRef} className={`cursor ${ready ? 'ready' : ''} ${modeClass}`} aria-hidden="true">
      <div className="cursor-circle">
        {mode === 'hover-text' && <span className="cursor-text">{hoverText}</span>}
        {mode === 'arrow-down' && (
          <span style={{ color: '#000' }}>
            <ArrowDownSvg size={30} />
          </span>
        )}
      </div>
    </div>
  );
};
