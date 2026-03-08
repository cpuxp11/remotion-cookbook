import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT } from '../theme';
import { DATA } from '../data';
import { CRTMonitor } from '../components/CRTMonitor';

export const TitleHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Monitor enters first
  const monitorEnter = spring({ frame, fps, config: SPRING.card });
  const monitorY = (1 - monitorEnter) * -80;

  // Subtitle appears after monitor settles
  const subtitleEnter = spring({ frame: Math.max(0, frame - 30), fps, config: SPRING.support });
  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleY = (1 - subtitleEnter) * 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: LAYOUT.safeTop,
        paddingBottom: LAYOUT.safeBottom,
        paddingLeft: LAYOUT.safeLeft,
        paddingRight: LAYOUT.safeRight,
        gap: 60,
      }}
    >
      {/* CRT Monitor */}
      <div
        style={{
          transform: `translateY(${monitorY}px)`,
        }}
      >
        <CRTMonitor mainText={DATA.title.crtMain} delay={0} />
      </div>

      {/* Subtitle block */}
      <div
        style={{
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: TYPE.title.fontSize,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }}
        >
          {DATA.title.subtitle}
          <span
            style={{
              color: COLOR.accent,
              fontStyle: 'italic',
              textShadow: `0 0 20px ${COLOR.accentGlow}`,
            }}
          >
            {DATA.title.subtitleAccent}
          </span>
          {DATA.title.subtitleEnd}
        </div>

        {/* Decorative line */}
        <div
          style={{
            marginTop: 24,
            width: 80,
            height: 4,
            backgroundColor: COLOR.accent,
            borderRadius: 2,
            marginLeft: 'auto',
            marginRight: 'auto',
            boxShadow: `0 0 12px ${COLOR.accentGlow}`,
            opacity: subtitleOpacity,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
