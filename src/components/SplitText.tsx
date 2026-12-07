import React from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

export const SplitText: React.FC<SplitTextProps> = ({ text, className = '', as: Tag = 'h2' }) => {
  const lines = text.split('\n');
  const hasExplicitLines = lines.length > 1;
  return (
    <Tag className={`js_split js_detect-scroll ${className}`}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ').filter(Boolean);
        return (
          <React.Fragment key={lineIdx}>
            {words.map((word, wordIdx) => (
              <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                <span>
                  <span style={{ ['--row' as string]: hasExplicitLines ? lineIdx : Math.floor(wordIdx / 3) }}>
                    {word}
                  </span>
                </span>
                {wordIdx < words.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
            {lineIdx < lines.length - 1 ? <br /> : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};
