import React from 'react';
import { spring } from 'remotion';
import type { PageComponentProps } from './types';

export const ScalingWords: React.FC<PageComponentProps> = ({
  page,
  frame,
  fps,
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
        const tokenStartFrame = Math.round((token.fromMs / 1000) * fps);
        const isActive = currentMs >= token.fromMs && currentMs < token.toMs;
        const isPast = currentMs >= token.toMs;

        const scaleSpring = spring({
          frame: Math.max(0, frame - tokenStartFrame),
          fps,
          config: { damping: 8, stiffness: 180 },
        });

        const scale = isActive ? 1.0 + scaleSpring * 0.3 : 1.0;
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
              transform: `scale(${scale})`,
              transformOrigin: 'center bottom',
            }}
          >
            {token.text}
          </span>
        );
      })}
    </div>
  );
};
