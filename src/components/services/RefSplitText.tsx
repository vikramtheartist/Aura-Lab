import React, { useEffect, useState } from 'react';

interface RefSplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'div';
  delayOffset?: number;
  charStepMs?: number;
  active?: boolean;
}

export const RefSplitText: React.FC<RefSplitTextProps> = ({
  text,
  className = '',
  as: Tag = 'h1',
  delayOffset = 80,
  charStepMs = 24,
  active = true,
}) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!active) {
      setRevealed(false);
      return;
    }
    const raf = requestAnimationFrame(() => {
      setRevealed(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [active, text]);

  const words = text.split(' ');
  let charCounter = 0;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = word.split('');
        return (
          <span
            key={`${word}-${wIdx}`}
            style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
          >
            {chars.map((char, cIdx) => {
              const delay = delayOffset + charCounter * charStepMs;
              charCounter += 1;
              return (
                <span
                  key={`${wIdx}-${cIdx}`}
                  className={`ref-split-char${revealed ? '' : ' is-hidden'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                  aria-hidden="true"
                >
                  {char}
                </span>
              );
            })}
            {wIdx < words.length - 1 ? '\u00A0' : null}
          </span>
        );
      })}
    </Tag>
  );
};
