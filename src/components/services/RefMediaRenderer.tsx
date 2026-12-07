import React, { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../utils/assetUrl';

export interface RefMediaAsset {
  type: 'video' | 'image';
  src: string;
  mobileSrc?: string;
  poster?: string;
  alt?: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
}

function resolveMediaUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return assetUrl(url);
}

interface RefMediaRendererProps {
  media: RefMediaAsset;
  className?: string;
  priority?: boolean;
}

export const RefMediaRenderer: React.FC<RefMediaRendererProps> = ({
  media,
  className = '',
  priority = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [isInView, setIsInView] = useState(priority);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 649px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (media.type !== 'video') return;
    const el = videoRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsInView(visible);
        if (visible) {
          setShouldLoad(true);
        }
      },
      { rootMargin: '500px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [media.type]);

  const rawSrc =
    media.type === 'video' && isMobile && media.mobileSrc ? media.mobileSrc : media.src;
  const resolvedSrc = resolveMediaUrl(rawSrc);

  useEffect(() => {
    if (media.type !== 'video') return;
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    if (!shouldLoad || !isInView) {
      el.pause();
      return;
    }
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [media.type, resolvedSrc, shouldLoad, isInView]);

  const mediaStyle: React.CSSProperties | undefined =
    media.objectPosition || media.objectFit
      ? {
          ...(media.objectPosition ? { objectPosition: media.objectPosition } : {}),
          ...(media.objectFit ? { objectFit: media.objectFit } : {}),
        }
      : undefined;

  if (media.type === 'image') {
    return (
      <img
        src={resolvedSrc}
        alt={media.alt ?? ''}
        className={className}
        style={mediaStyle}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      key={resolvedSrc}
      src={shouldLoad ? resolvedSrc : undefined}
      poster={media.poster ? resolveMediaUrl(media.poster) : undefined}
      className={className}
      style={mediaStyle}
      autoPlay={priority}
      muted
      loop
      playsInline
      preload={priority ? 'auto' : shouldLoad ? 'metadata' : 'none'}
    />
  );
};
