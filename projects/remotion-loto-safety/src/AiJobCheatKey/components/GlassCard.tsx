import React from 'react';
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';

interface GlassCardProps {
  keyword: string;
  sub: string;
  delay: number;
  index: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  keyword,
  sub,
  delay,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING.card,
  });

  const translateX = (1 - enter) * -200;
  const opacity = Math.min(1, enter);

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        width: 1400,
        padding: '48px 56px',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        background: COLOR.accentDim,
        border: `1px solid rgba(37,99,235,0.25)`,
        borderLeft: `3px solid ${COLOR.accent}`,
        boxShadow: `0 0 30px rgba(37,99,235,0.08)`,
        display: 'flex',
        flexDirection: 'column' as const,
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: FONT.kr,
          fontSize: TYPE.body.fontSize,
          fontWeight: 700,
          color: COLOR.text,
          letterSpacing: TYPE.body.letterSpacing,
        }}
      >
        {keyword}
      </span>
      <span
        style={{
          fontFamily: FONT.kr,
          fontSize: TYPE.label.fontSize,
          fontWeight: TYPE.label.fontWeight,
          color: COLOR.textSub,
          letterSpacing: TYPE.label.letterSpacing,
        }}
      >
        {sub}
      </span>
    </div>
  );
};
