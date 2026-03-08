// CTAScene.tsx — Scene 7 (120f)
// CENTER-aligned — the only centered scene
// "사전 신청" + date + urgency. 70% whitespace IS the design.

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "사전 신청" fade in at 0f (15f spring)
  const mainProgress = spring({ frame, fps, config: SPRING.smooth });
  const mainOpacity = interpolate(mainProgress, [0, 1], [0, 1]);
  const mainY = interpolate(mainProgress, [0, 1], [12, 0]);

  // Subtitle at 25f
  const subProgress = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: SPRING.smooth,
  });
  const subOpacity = interpolate(subProgress, [0, 1], [0, 1]);
  const subY = interpolate(subProgress, [0, 1], [12, 0]);

  // "선착순 마감" at 40f
  const urgencyProgress = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: SPRING.smooth,
  });
  const urgencyOpacity = interpolate(urgencyProgress, [0, 1], [0, 1]);
  const urgencyY = interpolate(urgencyProgress, [0, 1], [12, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.paper,
        paddingLeft: LAYOUT.marginX,
        paddingRight: LAYOUT.marginX,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* "사전 신청" */}
      <div
        style={{
          opacity: mainOpacity,
          transform: `translateY(${mainY}px)`,
          fontFamily: FONT.primary,
          fontSize: TYPE.title.fontSize,
          lineHeight: TYPE.title.lineHeight,
          letterSpacing: TYPE.title.letterSpacing,
          fontWeight: 900,
          color: COLOR.ink,
          textAlign: 'center',
        }}
      >
        {DATA.cta.main}
      </div>

      {/* Accent line: 200px wide (widest = CTA weight) */}
      <div
        style={{
          width: 200,
          height: 3,
          backgroundColor: COLOR.accent,
          marginTop: 20,
          marginBottom: 32,
          opacity: mainOpacity,
        }}
      />

      {/* "26년 1월말 오픈" */}
      <div
        style={{
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          fontFamily: FONT.primary,
          fontSize: TYPE.body.fontSize,
          lineHeight: TYPE.body.lineHeight,
          letterSpacing: TYPE.body.letterSpacing,
          fontWeight: TYPE.body.fontWeight,
          color: COLOR.quiet,
          textAlign: 'center',
        }}
      >
        {DATA.cta.date}
      </div>

      {/* "선착순 마감" */}
      <div
        style={{
          opacity: urgencyOpacity,
          transform: `translateY(${urgencyY}px)`,
          marginTop: 12,
          fontFamily: FONT.primary,
          fontSize: TYPE.body.fontSize,
          lineHeight: TYPE.body.lineHeight,
          letterSpacing: TYPE.body.letterSpacing,
          fontWeight: 600,
          color: COLOR.accent,
          textAlign: 'center',
        }}
      >
        {DATA.cta.urgency}
      </div>
    </AbsoluteFill>
  );
};
