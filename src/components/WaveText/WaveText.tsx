import React from 'react';

interface WaveTextProps {
  text: string;
  className?: string;
}

export const WaveText: React.FC<WaveTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`wave-text ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="wave-words" aria-hidden="true">
        {text.split('').map((char, index) => (
          <span
            key={index}
            className="wave-window"
            style={{ '--i': index } as React.CSSProperties}
          >
            <span className="wave-glyph">
              <span className="wave-glyph-front">
                {char === ' ' ? '\u00A0' : char}
              </span>
              <span className="wave-glyph-back">
                {char === ' ' ? '\u00A0' : char}
              </span>
            </span>
          </span>
        ))}
      </span>
    </span>
  );
};
