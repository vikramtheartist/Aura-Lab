import React from 'react';

interface HoverTextProps {
  text: string;
  className?: string;
}

export const HoverText: React.FC<HoverTextProps> = ({ text, className = '' }) => {
  const chars = Array.from(text);
  const step = chars.length >= 20 ? '0.025s' : chars.length >= 10 ? '0.035s' : '0.045s';

  return (
    <span className={`js_hover ${className}`} style={{ ['--step' as string]: step }}>
      {chars.map((char, idx) => (
        <span key={idx} style={{ ['--i' as string]: idx }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};
