import React, { useEffect, useRef, useState } from 'react';
import './HeroPreloader.css';

interface HeroPreloaderProps {
  ready: boolean;
  progress?: number;
  onDismissed?: () => void;
}

const TAGLINE_WORDS = ['DESIGN', 'TO', 'IMPROVE', 'WORLD'];

let hasShownThisSession = false;

/**
 * Fullscreen black & Aura Neon (#DFFC53) studio monogram preloader displayed
 * once per page load while the hero poster image and full hero video download locally.
 */
export const HeroPreloader: React.FC<HeroPreloaderProps> = ({
  ready,
  onDismissed,
}) => {
  const [unmounted, setUnmounted] = useState(hasShownThisSession);
  const [timerDone, setTimerDone] = useState(hasShownThisSession);
  const onDismissedRef = useRef(onDismissed);
  onDismissedRef.current = onDismissed;

  useEffect(() => {
    if (hasShownThisSession) {
      onDismissedRef.current?.();
      return;
    }
    if (
      window.innerWidth < 1024 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      hasShownThisSession = true;
      setTimerDone(true);
      setUnmounted(true);
      onDismissedRef.current?.();
      return;
    }

    const t = window.setTimeout(() => setTimerDone(true), 5200);
    return () => window.clearTimeout(t);
  }, []);

  const preloaderDone = ready && timerDone;
  const stillDownloading = timerDone && !ready;

  useEffect(() => {
    if (!preloaderDone || unmounted) return;
    hasShownThisSession = true;
    onDismissedRef.current?.();
    const unmountTimer = window.setTimeout(() => setUnmounted(true), 680);
    return () => window.clearTimeout(unmountTimer);
  }, [preloaderDone, unmounted]);

  if (unmounted) return null;

  return (
    <div
      className={`hero-preloader${preloaderDone ? ' is-done' : ''}${stillDownloading ? ' is-awaiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading AuraLab"
    >
      <div className="hero-preloader-inner">
        <div
          className="hero-preloader-stage play"
          role="img"
          aria-label="Animated studio logo in Aura Neon on black: the monogram is sketched, filled in neon, then a white sparkle appears and turns neon"
        >
          <svg viewBox="0 0 66 65" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              className="a-fill"
              d="M24.97 13.99L41.70 55.70L41.67 55.70L41.95 56.53L42.08 57.11L42.12 57.48L42.13 57.83L42.11 58.17L42.06 58.49L41.91 58.95L41.78 59.23L41.51 59.62L41.19 59.97L40.73 60.35L40.24 60.66L39.74 60.89L39.21 61.04L38.79 61.10L37.58 61.12L37.58 61.99L65.25 61.99L65.25 61.12L64.38 61.12L63.88 61.09L63.38 61.02L62.70 60.87L62.19 60.71L61.50 60.45L60.81 60.11L60.29 59.81L59.62 59.31L59.30 59.03L58.83 58.56L58.23 57.86L57.55 56.87L31.23 0.00Z"
            />
            <path
              className="sk two"
              pathLength="1"
              d="M31.48 0.10L31.53 0.78L31.88 1.62L32.26 2.44L32.66 3.25L33.08 4.06L33.49 4.87L33.90 5.68L34.32 6.49L34.76 7.29L35.23 8.07L35.72 8.84L36.22 9.62L36.69 10.40L37.13 11.19L37.53 12.01L37.89 12.84L38.23 13.69L38.58 14.53L38.93 15.36L39.30 16.19L39.68 17.02L40.05 17.85L40.41 18.68L40.76 19.52L41.10 20.36L41.47 21.20L41.85 22.02L42.26 22.83L42.67 23.64L43.08 24.45L43.45 25.28L43.79 26.13L44.09 26.99L44.38 27.85L44.67 28.72L44.99 29.58L45.32 30.42L45.67 31.26L46.03 32.10L46.38 32.93L46.74 33.77L47.10 34.60L47.49 35.42L47.92 36.22L48.39 37.01L48.88 37.78L49.38 38.55L49.85 39.33L50.29 40.13L50.69 40.95L51.07 41.77L51.45 42.59L51.84 43.42L52.23 44.23L52.63 45.05L53.03 45.87L53.40 46.70L53.76 47.53L54.11 48.37L54.48 49.20L54.87 50.02L55.29 50.82L55.73 51.62L56.17 52.42L56.58 53.23L56.96 54.05L57.30 54.90L57.62 55.75L57.92 56.60L58.53 57.62L59.07 58.37L59.50 58.88L59.78 59.22L60.42 59.79L60.92 60.18L61.59 60.61L62.28 60.94L62.83 61.13L63.55 61.26L64.09 61.26L64.63 61.21L65.36 61.06L65.41 61.69L64.58 61.70L63.65 61.71L62.73 61.73L61.81 61.75L60.89 61.79L59.96 61.83L59.04 61.86L58.12 61.86L57.20 61.85L56.27 61.82L55.35 61.81L54.43 61.82L53.51 61.86L52.59 61.94L51.66 62.04L50.74 62.12L49.82 62.17L48.90 62.19L47.97 62.17L47.05 62.14L46.13 62.11L45.21 62.08L44.29 62.04L43.36 61.98L42.44 61.90L41.52 61.79L40.60 61.67L39.67 61.55L38.75 61.46L38.08 61.52L38.04 61.21L39.06 61.22L39.52 61.11L40.07 60.91L40.60 60.65L41.10 60.32L41.58 59.92L41.91 59.54L42.16 59.11L42.27 58.79L42.39 58.31L42.43 57.98L42.47 57.63L42.50 57.27L42.49 56.88L42.37 56.28L42.06 55.46L42.03 55.47L41.59 54.66L41.16 53.84L40.73 53.03L40.33 52.20L39.95 51.36L39.58 50.52L39.21 49.68L38.84 48.84L38.48 48.00L38.13 47.15L37.82 46.29L37.55 45.41L37.31 44.52L37.08 43.62L36.85 42.73L36.58 41.84L36.28 40.98L35.95 40.12L35.61 39.27L35.26 38.42L34.93 37.56L34.61 36.71L34.28 35.85L33.95 35.00L33.59 34.15L33.22 33.31L32.85 32.47L32.51 31.62L32.19 30.76L31.90 29.89L31.62 29.01L31.33 28.14L31.00 27.28L30.64 26.44L30.24 25.61L29.82 24.79L29.40 23.97L29.00 23.15L28.60 22.32L28.20 21.49L27.79 20.67L27.37 19.85L26.94 19.03L26.53 18.21L26.15 17.37L25.81 16.52L25.52 15.65L25.25 14.76L24.98 13.79L25.44 12.90L25.86 12.10L26.25 11.29L26.63 10.47L27.02 9.66L27.41 8.85L27.82 8.04L28.22 7.23L28.60 6.42L28.97 5.59L29.32 4.76L29.66 3.93L30.02 3.10L30.42 2.29L30.85 1.49L31.30 0.71L31.53 0.78L31.88 1.62L32.26 2.44L32.66 3.25"
            />
            <path
              className="sk one"
              pathLength="1"
              d="M24.76 13.99L25.17 14.90L25.56 15.73L25.94 16.57L26.30 17.41L26.63 18.27L26.95 19.13L27.27 19.99L27.61 20.84L27.96 21.69L28.32 22.53L28.69 23.37L29.06 24.21L29.41 25.05L29.77 25.90L30.14 26.74L30.52 27.58L30.92 28.41L31.32 29.23L31.73 30.06L32.11 30.89L32.46 31.74L32.78 32.60L33.07 33.47L33.36 34.34L33.65 35.21L33.95 36.08L34.25 36.95L34.56 37.81L34.85 38.68L35.14 39.56L35.43 40.43L35.73 41.30L36.05 42.16L36.40 43.00L36.77 43.84L37.15 44.68L37.52 45.52L37.88 46.37L38.21 47.22L38.52 48.08L38.84 48.94L39.16 49.80L39.50 50.66L39.84 51.51L40.19 52.35L40.54 53.20L40.88 54.06L41.22 54.91L41.57 55.75L41.56 55.73L41.90 56.55L42.11 57.11L42.24 57.47L42.33 57.84L42.37 58.20L42.34 58.56L42.19 59.05L42.02 59.37L41.72 59.79L41.36 60.15L40.87 60.54L40.35 60.84L39.80 61.05L39.23 61.15L38.79 61.16L37.57 61.12L37.54 62.03L38.50 62.06L39.42 62.05L40.35 62.03L41.27 62.00L42.19 61.99L43.11 62.00L44.04 62.03L44.96 62.07L45.88 62.10L46.80 62.12L47.72 62.13L48.65 62.15L49.57 62.17L50.49 62.20L51.41 62.24L52.34 62.27L53.26 62.27L54.18 62.25L55.10 62.19L56.02 62.11L56.95 62.02L57.87 61.95L58.79 61.89L59.71 61.85L60.64 61.82L61.56 61.79L62.48 61.77L63.40 61.74L64.33 61.72L65.07 61.80L65.09 61.29L64.38 61.30L63.87 61.21L63.36 61.09L62.69 60.92L62.17 60.76L61.47 60.51L60.77 60.19L60.23 59.89L59.56 59.39L59.24 59.08L58.79 58.59L58.21 57.87L57.55 56.87L57.18 56.04L56.82 55.21L56.47 54.37L56.13 53.52L55.81 52.67L55.49 51.82L55.16 50.97L54.81 50.13L54.42 49.31L54.00 48.50L53.57 47.70L53.14 46.90L52.71 46.10L52.29 45.29L51.87 44.49L51.45 43.68L51.02 42.88L50.59 42.08L50.16 41.28L49.75 40.47L49.36 39.64L49.00 38.81L48.65 37.97L48.30 37.13L47.94 36.30L47.56 35.47L47.16 34.66L46.75 33.85L46.34 33.03L45.95 32.21L45.57 31.39L45.20 30.56L44.82 29.73L44.44 28.91L44.06 28.09L43.68 27.26L43.31 26.43L42.97 25.59L42.66 24.73L42.36 23.87L42.06 23.01L41.74 22.15L41.40 21.31L41.03 20.48L40.64 19.66L40.25 18.84L39.85 18.02L39.46 17.21L39.06 16.39L38.65 15.58L38.23 14.77L37.79 13.98L37.35 13.18L36.92 12.38L36.51 11.57L36.12 10.74L35.76 9.91L35.40 9.08L35.03 8.25L34.65 7.42L34.25 6.61L33.84 5.80L33.43 4.99L33.02 4.17L32.62 3.36L32.23 2.54L31.84 1.72L31.43 0.91L31.23 0.23L31.10 0.93L30.76 1.76L30.38 2.58L29.97 3.39L29.54 4.18L29.09 4.97L28.65 5.76L28.22 6.55L27.81 7.36L27.41 8.17L27.02 8.98L26.62 9.79L26.23 10.60L25.84 11.42L25.47 12.24L25.11 13.07L25.17 14.90L25.56 15.73L25.94 16.57L26.30 17.41"
            />

            <defs>
              <path id="hero-preloader-gl" d="M0 -1Q0 0 1 0Q0 0 0 1Q0 0 -1 0Q0 0 0 -1Z" />
              <filter id="hero-preloader-soft" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.2" />
              </filter>
              <clipPath id="hero-preloader-clipStar">
                <path d="M0.425448 51.6408C6.3312 53.1406 10.9859 57.7875 12.4779 63.6932C12.6255 64.2605 13.356 64.2605 13.4958 63.6932C14.9956 57.7875 19.6425 53.1328 25.5482 51.6408C26.1155 51.4932 26.1155 50.7627 25.5482 50.6229C19.6425 49.1231 14.9878 44.4762 13.4958 38.5705C13.3482 38.0032 12.6177 38.0032 12.4779 38.5705C10.9781 44.4762 6.3312 49.1309 0.425448 50.6229C-0.141816 50.7627 -0.141816 51.4932 0.425448 51.6408Z" />
              </clipPath>
              <linearGradient id="hero-preloader-shimG" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#8AB4FF" stopOpacity="0" />
                <stop offset=".35" stopColor="#8AB4FF" stopOpacity=".9" />
                <stop offset=".65" stopColor="#C3A5F2" stopOpacity=".9" />
                <stop offset="1" stopColor="#F4A9C4" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g className="halo">
              <circle cx="8" cy="46" r="6" fill="#8AB4FF" />
              <circle cx="14" cy="52" r="7" fill="#C3A5F2" />
              <circle cx="19" cy="57" r="6" fill="#F4A9C4" />
            </g>
            <g transform="translate(3.5 41) scale(2.2)">
              <use className="glint g1" href="#hero-preloader-gl" />
            </g>
            <g transform="translate(23.5 42.5) scale(1.5)">
              <use className="glint g2" href="#hero-preloader-gl" />
            </g>
            <g transform="translate(3 61.5) scale(1.4)">
              <use className="glint g3" href="#hero-preloader-gl" />
            </g>
            <g transform="translate(24 60.5) scale(1.9)">
              <use className="glint g4" href="#hero-preloader-gl" />
            </g>

            <g className="spark-box">
              <g className="spark-wrap">
                <path
                  className="spark"
                  d="M0.425448 51.6408C6.3312 53.1406 10.9859 57.7875 12.4779 63.6932C12.6255 64.2605 13.356 64.2605 13.4958 63.6932C14.9956 57.7875 19.6425 53.1328 25.5482 51.6408C26.1155 51.4932 26.1155 50.7627 25.5482 50.6229C19.6425 49.1231 14.9878 44.4762 13.4958 38.5705C13.3482 38.0032 12.6177 38.0032 12.4779 38.5705C10.9781 44.4762 6.3312 49.1309 0.425448 50.6229C-0.141816 50.7627 -0.141816 51.4932 0.425448 51.6408Z"
                />
                <g clipPath="url(#hero-preloader-clipStar)">
                  <g className="shine">
                    <rect x="-24" y="34" width="22" height="34" fill="url(#hero-preloader-shimG)" />
                  </g>
                  <circle className="ink" cx="13" cy="51.1" r="21" />
                </g>
              </g>
            </g>
          </svg>
        </div>

        <p className="hero-preloader-tagline" aria-label="Design to improve world">
          {TAGLINE_WORDS.map((word, idx) => (
            <span key={word} className="hero-preloader-word-clip" aria-hidden="true">
              <span
                className="hero-preloader-word"
                style={{ animationDelay: `${1.5 + idx * 0.28}s` }}
              >
                {word}
              </span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};
