import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { COLOR, FONT, TYPE } from '../theme';

interface ProgressBarProps {
  totalFrames: number;
  delay?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ totalFrames, delay = 0 }) => {
  const frame = useCurrentFrame();

  const f = Math.max(0, frame - delay);
  const progress = interpolate(f, [0, totalFrames], [0, 1], { extrapolateRight: 'clamp' });
  const opacity = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const pct = Math.round(progress * 100);

  return (
    <div style={{ opacity, width: '100%' }}>
      {/* Label row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: TYPE.caption.fontSize,
            fontWeight: 600,
            color: COLOR.textSub,
            letterSpacing: '0.06em',
          }}
        >
          진행률
        </span>
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: TYPE.label.fontSize,
            fontWeight: 700,
            color: COLOR.accent,
          }}
        >
          {pct}%
        </span>
      </div>

      {/* Track */}
      <div
        style={{
          width: '100%',
          height: 10,
          backgroundColor: COLOR.accentDim,
          borderRadius: 999,
          overflow: 'hidden',
        }}
      >
        {/* Fill */}
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            backgroundColor: COLOR.accent,
            borderRadius: 999,
            boxShadow: `0 0 12px ${COLOR.accentGlow}`,
          }}
        />
      </div>
    </div>
  );
};
