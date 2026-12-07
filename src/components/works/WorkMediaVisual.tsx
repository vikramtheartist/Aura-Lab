import React from 'react';
import type { FounderWorkItem } from '../../data/founderWorksData';

export const CommunicationPlansBg: React.FC = () => (
  <div className="cyl-comms-bg" aria-hidden="true">
    <svg viewBox="0 0 200 60" className="cyl-comms-spark" preserveAspectRatio="none">
      <path
        d="M0,44 C16,52 30,20 46,30 C62,40 78,50 94,36 C110,22 126,18 142,26 C158,34 174,44 200,12"
        fill="none"
        stroke="#59a6ff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

interface WorkMediaVisualProps {
  work: FounderWorkItem;
  className?: string;
  sizes?: string;
  eager?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const WorkMediaVisual: React.FC<WorkMediaVisualProps> = ({
  work,
  className = 'cyl-bg-img',
  sizes = '(max-width: 767px) 92vw, 560px',
  eager = false,
  fetchPriority,
}) => {
  if (work.customVisual === 'communication-plans') {
    return <CommunicationPlansBg />;
  }
  if (!work.media && !work.image) return null;

  const altText = `${work.title} (${work.organisation}) — ${work.category} case study`;

  if (work.media) {
    return (
      <picture>
        <source type="image/avif" srcSet={work.media.avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={work.media.webpSrcSet} sizes={sizes} />
        <img
          src={work.media.src}
          alt={altText}
          width={work.media.width}
          height={work.media.height}
          className={className}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={fetchPriority}
        />
      </picture>
    );
  }

  return (
    <picture>
      <source type="image/webp" srcSet={work.image} />
      <img
        src={work.image}
        alt={altText}
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
};
