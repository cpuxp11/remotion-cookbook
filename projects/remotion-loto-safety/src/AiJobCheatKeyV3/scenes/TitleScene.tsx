// TitleScene.tsx — Scene 1 (120f)
// "AI / 취업 / 치트키" staggered hero text, left-aligned

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';

function AnimatedLine({
  text,
  delay,
  color = COLOR.ink,
}: {
  text: string;
  delay: number;
  color?: string;
}) {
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
        fontFamily: FONT.primary,
        fontSize: TYPE.hero.fontSize,
        lineHeight: TYPE.hero.lineHeight,
        letterSpacing: TYPE.hero.letterSpacing,
        fontWeight: TYPE.hero.fontWeight,
        color,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {text}
    </div>
  );
}

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Accent line + subtitle fade in at 30f
  const subProgress = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: SPRING.smooth,
  });
  const subOpacity = interpolate(subProgress, [0, 1], [0, 1]);
  const subY = interpolate(subProgress, [0, 1], [12, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.paper,
        paddingLeft: LAYOUT.marginX,
        paddingRight: LAYOUT.marginX,
        paddingTop: LAYOUT.safeTop,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
      }}
    >
      {/* Hero lines staggered: 0f, 6f, 12f */}
      <AnimatedLine text={DATA.title.lines[0]} delay={0} />
      <AnimatedLine text={DATA.title.lines[1]} delay={6} />
      <AnimatedLine text={DATA.title.lines[2]} delay={12} />

      {/* Accent divider line + subtitle */}
      <div
        style={{
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          marginTop: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Accent line */}
        <div
          style={{
            width: 60,
            height: 3,
            backgroundColor: COLOR.accent,
          }}
        />

        {/* Subtitle: "1일 만에 끝내는" */}
        <div
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.body.fontSize,
            lineHeight: TYPE.body.lineHeight,
            letterSpacing: TYPE.body.letterSpacing,
            fontWeight: TYPE.body.fontWeight,
            color: COLOR.quiet,
          }}
        >
          {DATA.title.sub}
        </div>

        {/* "합격 시스템" — 합격 in accent */}
        <div
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.body.fontSize,
            lineHeight: TYPE.body.lineHeight,
            letterSpacing: TYPE.body.letterSpacing,
            fontWeight: TYPE.body.fontWeight,
            color: COLOR.quiet,
          }}
        >
          <span style={{ color: COLOR.accent, fontWeight: 700 }}>
            {DATA.title.subAccent}
          </span>
          {DATA.title.subEnd}
        </div>
      </div>
    </AbsoluteFill>
  );
};
