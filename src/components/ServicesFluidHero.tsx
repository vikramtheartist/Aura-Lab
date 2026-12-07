import React, { useEffect, useRef, useState } from 'react';
import { mountFluidSimulation } from '../utils/fluidSimulation';
import { getLenis } from '../utils/scrollEffects';
import { RippleButton } from './RippleButton';
import './ServicesFluidHero.css';

const HEADING_LINES = [['Services.'], ['Designed', 'around', 'outcomes']];
const SUBLINE_WORDS =
  'AuraLab designs digital products, branding experiences, product adoption, and digital marketing systems.'.split(
    ' '
  );

export const ServicesFluidHero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setEntered(true);
      return;
    }

    const raf = requestAnimationFrame(() => setEntered(true));
    const canvas = canvasRef.current;
    const destroyFluid = canvas ? mountFluidSimulation(canvas) : () => {};

    return () => {
      cancelAnimationFrame(raf);
      destroyFluid();
    };
  }, []);

  const handleViewCapabilities = () => {
    const target = document.getElementById('capabilities');
    if (!target) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`srv-fluid-hero ${entered ? 'entered' : ''}`}>
      <div className="srv-fluid-fallback" aria-hidden="true" />
      <canvas ref={canvasRef} className="srv-fluid-canvas" aria-hidden="true" />
      <div className="srv-fluid-scrim" aria-hidden="true" />

      <div className="srv-fluid-center">
        <h1 className="srv-fluid-h1">
          {HEADING_LINES.map((line, lIdx) => {
            const baseIdx = lIdx === 0 ? 0 : HEADING_LINES[0].length;
            return (
              <span key={lIdx} className="srv-fluid-line">
                {line.map((word, wIdx) => (
                  <React.Fragment key={`${word}-${wIdx}`}>
                    <span
                      className={`srv-fluid-word ${word.toLowerCase() === 'outcomes' ? 'is-lime-italic' : ''}`}
                      style={{ ['--word-delay' as string]: `${220 + (baseIdx + wIdx) * 85}ms` }}
                    >
                      {word}
                    </span>
                    {wIdx < line.length - 1 ? ' ' : ''}
                  </React.Fragment>
                ))}
              </span>
            );
          })}
        </h1>

        <p className="srv-fluid-sub">
          {SUBLINE_WORDS.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span
                className="srv-fluid-subword"
                style={{ ['--word-delay' as string]: `${620 + idx * 22}ms` }}
              >
                {word}
              </span>
              {idx < SUBLINE_WORDS.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </p>

        <div className="srv-fluid-cta">
          <RippleButton onClick={handleViewCapabilities} className="btn btn-white">
            View Capabilities
          </RippleButton>
        </div>
      </div>
    </section>
  );
};
