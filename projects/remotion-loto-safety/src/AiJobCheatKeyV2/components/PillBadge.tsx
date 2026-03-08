import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING } from '../theme';

interface PillBadgeProps {
  label: string;
  stepLabel?: string;
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'outline' | 'ghost';
}

export const PillBadge: React.FC<PillBadgeProps> = ({
  label,
  stepLabel,
  delay = 0,
  size = 'md',
  variant = 'solid',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f = Math.max(0, frame - delay);
  const enter = spring({ frame: f, fps, config: SPRING.bouncy });
  const opacity = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  const sizeMap = {
    sm: { px: 24, py: 12, fontSize: TYPE.caption.fontSize },
    md: { px: 32, py: 18, fontSize: TYPE.body.fontSize },
    lg: { px: 44, py: 24, fontSize: TYPE.subtitle.fontSize },
  };

  const { px, py, fontSize } = sizeMap[size];

  const bgColor = variant === 'solid' ? COLOR.accent
    : variant === 'outline' ? 'transparent'
    : COLOR.accentDim;

  const textColor = variant === 'solid' ? '#FFFFFF'
    : COLOR.accent;

  const border = variant === 'outline' ? `2px solid ${COLOR.accent}` : 'none';

  return (
    <div
      style={{
        opacity,
        transform: `scale(${enter})`,
        display: 'inline-flex',
        alignItems: 'center',
        gap: stepLabel ? 14 : 0,
      }}
    >
      {stepLabel && (
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: TYPE.caption.fontSize,
            fontWeight: 700,
            color: COLOR.textSub,
            letterSpacing: '0.08em',
            marginRight: 4,
          }}
        >
          {stepLabel}
        </span>
      )}
      <div
        style={{
          backgroundColor: bgColor,
          border,
          borderRadius: 999,
          paddingTop: py,
          paddingBottom: py,
          paddingLeft: px,
          paddingRight: px,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: variant === 'solid' ? `0 4px 16px ${COLOR.accentGlow}` : 'none',
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize,
            fontWeight: 700,
            color: textColor,
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
