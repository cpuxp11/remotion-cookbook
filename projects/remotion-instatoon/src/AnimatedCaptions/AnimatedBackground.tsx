import React from 'react';
import { spring, interpolate } from 'remotion';
import type { PageComponentProps } from './types';

export const AnimatedBackground: React.FC<
  PageComponentProps & { bgColor?: string; textOnBg?: string }
> = ({
  page,
  frame,
  fps,
  currentMs,
  bgColor = '#FFD60A',
  textOnBg = '#1D1D1F',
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
        gap: '8px 12px',
        padding: '0 80px',
        width: '100%',
      }}
    >
      {page.tokens.map((token, i) => {
        const tokenStartFrame = Math.round((token.fromMs / 1000) * fps);
        const isActive = currentMs >= token.fromMs && currentMs < token.toMs;
        const isPast = currentMs >= token.toMs;

        const enterSpring = spring({
          frame: Math.max(0, frame - tokenStartFrame),
          fps,
          config: { damping: 12, stiffness: 220 },
        });

        const bgOpacity = isActive ? enterSpring : 0;
        const bgScale = isActive ? interpolate(enterSpring, [0, 1], [0.6, 1.0]) : 0.6;
        const bgY = isActive ? interpolate(enterSpring, [0, 1], [-14, 0]) : 0;
        const textColor = isActive ? textOnBg : isPast ? `${color}BB` : `${color}44`;

        return (
          <span
            key={i}
            style={{ position: 'relative', display: 'inline-block', padding: '6px 16px' }}
          >
            <span
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 14,
                backgroundColor: bgColor,
                opacity: bgOpacity,
                transform: `scale(${bgScale}) translateY(${bgY}px)`,
                transformOrigin: 'center center',
              }}
            />
            <span
              style={{
                position: 'relative',
                fontFamily,
                fontSize,
                fontWeight: 800,
                color: textColor,
                letterSpacing: '-0.01em',
                lineHeight: 1.3,
              }}
            >
              {token.text}
            </span>
          </span>
        );
      })}
    </div>
  );
};
