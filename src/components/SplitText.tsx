import React from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

export const SplitText: React.FC<SplitTextProps> = ({ text, className = '', as: Tag = 'h2' }) => {
  const words = text.split(' ');
  return (
    <Tag className={`js_split js_detect-scroll ${className}`}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <span>
            <span style={{ ['--row' as string]: Math.floor(idx / 3) }}>{word}</span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
};
