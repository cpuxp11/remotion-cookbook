import React from 'react';
import type { PageComponentProps } from './types';

export const ColoredWords: React.FC<PageComponentProps> = ({
  page,
  currentMs,
  activeColor = '#FFD60A',
  color = '#FFFFFF',
  fontSize = 72,
  fontFamily = 'Noto Sans KR',
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px 18px',
        padding: '0 80px',
        width: '100%',
      }}
    >
      {page.tokens.map((token, i) => {
        const isActive = currentMs >= token.fromMs && currentMs < token.toMs;
        const isPast = currentMs >= token.toMs;
        const wordColor = isActive ? activeColor : isPast ? `${color}CC` : `${color}44`;

        return (
          <span
            key={i}
            style={{
              fontFamily,
              fontSize,
              fontWeight: 800,
              color: wordColor,
              letterSpacing: '-0.01em',
              lineHeight: 1.3,
              display: 'inline-block',
            }}
          >
            {token.text}
          </span>
        );
      })}
    </div>
  );
};
