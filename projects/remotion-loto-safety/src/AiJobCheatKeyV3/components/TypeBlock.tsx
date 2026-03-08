// TypeBlock.tsx — reusable: number + title + desc pattern
// Used in ConcernsScene and CourseScene

import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, TYPE, SPRING } from '../theme';

interface TypeBlockProps {
  num: string;
  title: React.ReactNode;
  desc: string;
  delay?: number;
}

export const TypeBlock: React.FC<TypeBlockProps> = ({ num, title, desc, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING.smooth,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [12, 0]);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      {/* Number row */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
        <span
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.subtitle.fontSize,
            lineHeight: TYPE.subtitle.lineHeight,
            letterSpacing: TYPE.subtitle.letterSpacing,
            fontWeight: 300,
            color: COLOR.accent,
          }}
        >
          {num}
        </span>
        <div
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.body.fontSize,
            lineHeight: TYPE.body.lineHeight,
            letterSpacing: TYPE.body.letterSpacing,
            fontWeight: 700,
            color: COLOR.ink,
          }}
        >
          {title}
        </div>
      </div>
      {/* Description */}
      <div
        style={{
          fontFamily: FONT.primary,
          fontSize: TYPE.caption.fontSize,
          lineHeight: TYPE.caption.lineHeight,
          letterSpacing: TYPE.caption.letterSpacing,
          fontWeight: TYPE.caption.fontWeight,
          color: COLOR.quiet,
          paddingLeft: 4,
        }}
      >
        {desc}
      </div>
    </div>
  );
};
