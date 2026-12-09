import React from 'react';

interface WaveTextProps {
  text: string;
  className?: string;
}

/**
 * Lightweight accessible hover label replacing per-character DOM span nesting
 * to keep initial DOM node count low and avoid screen-reader text duplication.
 */
export const WaveText: React.FC<WaveTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`inline-flex items-center transition-transform duration-200 ${className}`}>
      {text}
    </span>
  );
};
