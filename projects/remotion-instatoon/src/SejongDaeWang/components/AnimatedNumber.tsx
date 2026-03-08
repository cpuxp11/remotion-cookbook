import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLOR, FONT } from '../theme';

type AnimatedNumberProps = {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  fontSize?: number;
  color?: string;
  startFrame?: number;
  duration?: number;
};

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  fontSize = 200,
  color = COLOR.gold,
  startFrame = 0,
  duration = 60,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  const current = value * progress;
  const display = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();

  const alpha = interpolate(frame, [startFrame, startFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        fontFamily: FONT.display,
        fontSize,
        fontWeight: 900,
        color,
        opacity: alpha,
        textAlign: 'center',
        letterSpacing: '-0.02em',
      }}
    >
      {prefix}
      {display}
      {suffix && (
        <span style={{ fontSize: fontSize * 0.35, color: COLOR.textSub }}>
          {suffix}
        </span>
      )}
    </div>
  );
};
