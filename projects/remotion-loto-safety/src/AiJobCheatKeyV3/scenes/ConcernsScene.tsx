// ConcernsScene.tsx — Scene 2 (240f)
// "취준생의 현실" + 3 concern items + reveal text

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';
import { TypeBlock } from '../components/TypeBlock';

export const ConcernsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Heading fade in at 0f
  const headingProgress = spring({ frame, fps, config: SPRING.smooth });
  const headingOpacity = interpolate(headingProgress, [0, 1], [0, 1]);
  const headingY = interpolate(headingProgress, [0, 1], [12, 0]);

  // Reveal text at 180f
  const revealProgress = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: SPRING.smooth,
  });
  const revealOpacity = interpolate(revealProgress, [0, 1], [0, 1]);
  const revealY = interpolate(revealProgress, [0, 1], [12, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.paper,
        paddingLeft: LAYOUT.marginX,
        paddingRight: LAYOUT.marginX,
        paddingTop: LAYOUT.safeTop,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
      }}
    >
      {/* Heading */}
      <div
        style={{
          opacity: headingOpacity,
          transform: `translateY(${headingY}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
        }}
      >
        <div
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.title.fontSize,
            lineHeight: TYPE.title.lineHeight,
            letterSpacing: TYPE.title.letterSpacing,
            fontWeight: TYPE.title.fontWeight,
            color: COLOR.ink,
          }}
        >
          {DATA.concerns.heading[0]}
        </div>
        <div
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.title.fontSize,
            lineHeight: TYPE.title.lineHeight,
            letterSpacing: TYPE.title.letterSpacing,
            fontWeight: TYPE.title.fontWeight,
            color: COLOR.ink,
          }}
        >
          {DATA.concerns.heading[1]}
        </div>
      </div>

      {/* Accent line */}
      <div
        style={{
          width: 60,
          height: 3,
          backgroundColor: COLOR.accent,
          marginTop: 20,
          marginBottom: 48,
          opacity: headingOpacity,
        }}
      />

      {/* 3 concern items — stagger: item1 at 20f, item2 at 40f, item3 at 60f */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.baselineUnit,
          width: '100%',
        }}
      >
        {DATA.concerns.items.map((item, i) => (
          <TypeBlock
            key={item.num}
            num={item.num}
            title={item.title}
            desc={item.desc}
            delay={20 + i * 20}
          />
        ))}
      </div>

      {/* Reveal text at 180f */}
      <div
        style={{
          marginTop: 60,
          opacity: revealOpacity,
          transform: `translateY(${revealY}px)`,
          fontFamily: FONT.primary,
          fontSize: TYPE.subtitle.fontSize,
          lineHeight: TYPE.subtitle.lineHeight,
          letterSpacing: TYPE.subtitle.letterSpacing,
          fontWeight: TYPE.subtitle.fontWeight,
          color: COLOR.accent,
        }}
      >
        {DATA.concerns.reveal}
      </div>
    </AbsoluteFill>
  );
};
