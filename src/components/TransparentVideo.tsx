import React, { useEffect, useRef, useState } from 'react';

interface TransparentVideoProps {
  src: string;
  className?: string;
  /** Zeroes out alpha in the bottom-right corner (e.g. corner watermarks). */
  hideBottomRightCorner?: boolean;
  /** When provided, disables autoplay and smoothly scrubs video 0..duration from scroll progress (0..1). */
  scrollProgressRef?: React.MutableRefObject<number>;
}

/**
 * Renders an MP4 video onto an alpha-transparent <canvas> by sampling
 * the corner background color and smoothly keying it out with edge defringing.
 * Pauses processing automatically when off-screen.
 */
export const TransparentVideo: React.FC<TransparentVideoProps> = ({
  src,
  className,
  hideBottomRightCorner = false,
  scrollProgressRef,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  const isExternalOrigin =
    /^https?:\/\//i.test(src) &&
    typeof window !== 'undefined' &&
    !src.startsWith(window.location.origin);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || shouldLoad) return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '1000px 0px' }
    );
    loadObserver.observe(wrap);
    return () => loadObserver.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    const wrap = wrapRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let rafId = 0;
    let isVisible = false;
    let smoothedTime = 0;
    let needsDraw = true;
    const isScrollScrub = Boolean(scrollProgressRef);

    const drawCurrentFrame = () => {
      if (video.readyState < 2) return;

      // Cap processing resolution for crisp 60fps performance
      const maxW = 640;
      const vw = video.videoWidth || 640;
      const vh = video.videoHeight || 360;
      const scale = vw > maxW ? maxW / vw : 1;
      const w = Math.max(1, Math.round(vw * scale));
      const h = Math.max(1, Math.round(vh * scale));

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.drawImage(video, 0, 0, w, h);
      try {
        const frame = ctx.getImageData(0, 0, w, h);
        const data = frame.data;

        // Sample 4 corners to detect the exact background color (white, black, or solid)
        const c1 = 0;
        const c2 = (w - 1) * 4;
        const c3 = (h - 1) * w * 4;
        const c4 = ((h - 1) * w + (w - 1)) * 4;

        const bgR = (data[c1] + data[c2] + data[c3] + data[c4]) * 0.25;
        const bgG = (data[c1 + 1] + data[c2 + 1] + data[c3 + 1] + data[c4 + 1]) * 0.25;
        const bgB = (data[c1 + 2] + data[c2 + 2] + data[c3 + 2] + data[c4 + 2]) * 0.25;

        const isLightBg = bgR + bgG + bgB > 380;
        const low = isLightBg ? 26 : 18;
        const high = isLightBg ? 74 : 52;
        const range = high - low;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const dr = r - bgR;
          const dg = g - bgG;
          const db = b - bgB;
          const dist = Math.sqrt(dr * dr + dg * dg + db * db);

          if (dist <= low) {
            data[i + 3] = 0;
          } else if (dist < high) {
            const t = (dist - low) / range;
            const alpha = t * t * (3 - 2 * t);
            data[i + 3] = Math.round(alpha * 255);
            // Subtle defringe against light backgrounds to eliminate bright halos
            if (isLightBg && alpha > 0.05) {
              const inv = 1 / Math.max(alpha, 0.25);
              data[i] = Math.max(0, Math.min(255, Math.round((r - bgR * (1 - alpha)) * inv)));
              data[i + 1] = Math.max(0, Math.min(255, Math.round((g - bgG * (1 - alpha)) * inv)));
              data[i + 2] = Math.max(0, Math.min(255, Math.round((b - bgB * (1 - alpha)) * inv)));
            }
          }
        }

        if (hideBottomRightCorner) {
          const cutX = Math.floor(w * 0.80);
          const cutY = Math.floor(h * 0.74);
          for (let py = cutY; py < h; py++) {
            for (let px = cutX; px < w; px++) {
              const idx = (py * w + px) * 4;
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];
              const chroma = Math.max(r, g, b) - Math.min(r, g, b);
              // Erase only neutral grey watermark pixels while preserving warm golden wingtips
              if (chroma < 28) {
                data[idx + 3] = 0;
              }
            }
          }
        }

        ctx.putImageData(frame, 0, 0);
      } catch {
        // Keep raw drawn video frame visible on #000000 background if pixel readout is restricted
      }
      needsDraw = false;
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(processFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    let primed = false;
    const primeScrollVideo = () => {
      if (primed || !isScrollScrub) return;
      primed = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            video.pause();
            needsDraw = true;
            if (video.readyState >= 2) {
              drawCurrentFrame();
            }
          })
          .catch(() => {
            primed = false;
          });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (!isScrollScrub) {
            video.play().catch(() => {});
          } else {
            primeScrollVideo();
            video.pause();
            needsDraw = true;
          }
          startLoop();
        } else {
          stopLoop();
          video.pause();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(wrap);

    const processFrame = () => {
      rafId = 0;
      if (!isVisible) return;
      rafId = requestAnimationFrame(processFrame);

      if (isScrollScrub && scrollProgressRef) {
        const dur = video.duration;
        if (dur && Number.isFinite(dur)) {
          const p = Math.min(1, Math.max(0, scrollProgressRef.current));
          const targetTime = p * dur;
          smoothedTime += (targetTime - smoothedTime) * 0.16;
          if (!video.seeking && Math.abs(video.currentTime - smoothedTime) > 0.015) {
            video.currentTime = smoothedTime;
            needsDraw = true;
          }
        }
        if (needsDraw && !video.seeking && video.readyState >= 2) {
          drawCurrentFrame();
        }
        return;
      }

      if (video.readyState < 2 || video.paused || video.ended) return;
      drawCurrentFrame();
    };

    const onSeeked = () => {
      needsDraw = true;
      if (isVisible && isScrollScrub) {
        drawCurrentFrame();
      }
    };

    const onLoadedData = () => {
      needsDraw = true;
      if (isScrollScrub) {
        video.pause();
        if (scrollProgressRef && video.duration && Number.isFinite(video.duration)) {
          const p = Math.min(1, Math.max(0, scrollProgressRef.current));
          smoothedTime = p * video.duration;
          video.currentTime = smoothedTime;
        }
      }
      drawCurrentFrame();
    };

    const startPlayback = () => {
      if (isScrollScrub) {
        video.pause();
        needsDraw = true;
        if (video.readyState >= 2) {
          drawCurrentFrame();
        }
      } else {
        video.play().catch(() => {});
      }
    };

    video.addEventListener('canplay', startPlayback);
    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('seeked', onSeeked);
    if (isScrollScrub) {
      window.addEventListener('touchstart', primeScrollVideo, { passive: true });
      window.addEventListener('pointerdown', primeScrollVideo, { passive: true });
      window.addEventListener('scroll', primeScrollVideo, { passive: true });
    }
    video.load();
    if (video.readyState >= 2) {
      onLoadedData();
    } else {
      startPlayback();
    }

    return () => {
      stopLoop();
      observer.disconnect();
      video.removeEventListener('canplay', startPlayback);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('seeked', onSeeked);
      if (isScrollScrub) {
        window.removeEventListener('touchstart', primeScrollVideo);
        window.removeEventListener('pointerdown', primeScrollVideo);
        window.removeEventListener('scroll', primeScrollVideo);
      }
    };
  }, [shouldLoad, src, hideBottomRightCorner, scrollProgressRef]);

  const isScrollControlled = Boolean(scrollProgressRef);

  return (
    <div ref={wrapRef} className={className}>
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        autoPlay={shouldLoad && !isScrollControlled}
        loop={!isScrollControlled}
        muted
        playsInline
        preload={shouldLoad ? 'auto' : 'none'}
        crossOrigin={isExternalOrigin ? 'anonymous' : undefined}
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
      <canvas ref={canvasRef} style={{ width: '100%', height: 'auto', display: 'block' }} />
    </div>
  );
};
