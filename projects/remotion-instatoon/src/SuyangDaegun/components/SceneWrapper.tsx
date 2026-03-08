import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

type SceneWrapperProps = {
  title: string;
  subtitle?: string;
  source?: string;
  children: React.ReactNode;
};

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  title,
  subtitle,
  source = '조선왕조실록',
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({ frame, fps, config: SPR.smooth });
  const titleY = interpolate(titleEnter, [0, 1], [40, 0]);

  const subtitleAlpha = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sourceAlpha = interpolate(frame, [30, 50], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Dark atmospheric gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${COLOR.accent}10 0%, transparent 60%),
                       radial-gradient(ellipse at 20% 80%, ${COLOR.gold}08 0%, transparent 50%)`,
        }}
      />

      {/* Subtle top border accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, transparent, ${COLOR.gold}60, transparent)`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: titleEnter,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <h1
          style={{
            fontFamily: FONT.display,
            fontSize: 72,
            fontWeight: 900,
            color: COLOR.text,
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontFamily: FONT.body,
              fontSize: 36,
              color: COLOR.textSub,
              margin: '16px 0 0',
              opacity: subtitleAlpha,
              fontWeight: 500,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Chart area */}
      {children}

      {/* Source */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: sourceAlpha,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 28,
            color: COLOR.textMuted,
            fontWeight: 400,
          }}
        >
          {source}
        </span>
      </div>
    </AbsoluteFill>
  );
};
