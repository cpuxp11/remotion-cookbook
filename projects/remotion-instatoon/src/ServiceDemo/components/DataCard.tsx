import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';

type DataCardProps = {
  label: string;
  value: string;
  numericEnd?: number;
  numericPrefix?: string;
  numericSuffix?: string;
  change?: string;
  changePositive?: boolean;
  bgColor?: string;
  textColor?: string;
  appearFrame: number;
  width?: number;
  height?: number;
};

export const DataCard: React.FC<DataCardProps> = ({
  label,
  value,
  numericEnd,
  numericPrefix = '',
  numericSuffix = '',
  change,
  changePositive = true,
  bgColor = COLOR.surface,
  textColor = COLOR.text,
  appearFrame,
  width = 440,
  height = 220,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - appearFrame);

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.snappy,
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]);
  const translateY = interpolate(enterSpring, [0, 1], [30, 0]);
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1]);

  // Count-up for numeric values
  let displayValue = value;
  if (numericEnd !== undefined && localFrame >= 0) {
    const countProgress = interpolate(localFrame, [0, 40], [0, 1], {
      extrapolateRight: 'clamp',
    });
    const current = Math.round(numericEnd * countProgress);
    displayValue = `${numericPrefix}${current.toLocaleString()}${numericSuffix}`;
  }

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 20,
        backgroundColor: bgColor,
        padding: '28px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          fontFamily: FONT.body,
          fontSize: 26,
          fontWeight: 500,
          color: bgColor === COLOR.accent ? 'rgba(255,255,255,0.8)' : COLOR.textSub,
          lineHeight: 1.3,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT.display,
          fontSize: 42,
          fontWeight: 700,
          color: textColor,
          letterSpacing: '-0.01em',
          lineHeight: 1.1,
        }}
      >
        {displayValue}
      </div>
      {change && (
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 26,
            fontWeight: 600,
            color: changePositive ? COLOR.success : COLOR.error,
          }}
        >
          {change}
        </div>
      )}
    </div>
  );
};
