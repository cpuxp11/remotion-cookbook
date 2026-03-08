// StepsScene.tsx — Scene 3 (300f)
// "5단계로 끝내기" + 5 step items staggered

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';

interface StepItemProps {
  num: string;
  text: string;
  delay: number;
  isLast: boolean;
}

const StepItem: React.FC<StepItemProps> = ({ num, text, delay, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING.smooth,
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [12, 0]);

  // Split accent part for step 5 ("엔터→완성!" — "완성!" in accent)
  const renderText = () => {
    if (isLast) {
      const idx = text.indexOf('완성!');
      if (idx !== -1) {
        return (
          <>
            <span style={{ color: COLOR.ink }}>{text.slice(0, idx)}</span>
            <span style={{ color: COLOR.accent }}>완성!</span>
          </>
        );
      }
    }
    return <span style={{ color: COLOR.ink }}>{text}</span>;
  };

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
      }}
    >
      {/* Number */}
      <span
        style={{
          fontFamily: FONT.primary,
          fontSize: TYPE.subtitle.fontSize,
          lineHeight: 1,
          letterSpacing: TYPE.subtitle.letterSpacing,
          fontWeight: 300,
          color: COLOR.accent,
          minWidth: 36,
        }}
      >
        {num}
      </span>

      {/* Horizontal connector line */}
      <div
        style={{
          width: 40,
          height: 1,
          backgroundColor: COLOR.quiet,
          flexShrink: 0,
        }}
      />

      {/* Step text */}
      <div
        style={{
          fontFamily: FONT.primary,
          fontSize: TYPE.body.fontSize,
          lineHeight: TYPE.body.lineHeight,
          letterSpacing: TYPE.body.letterSpacing,
          fontWeight: 600,
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};

export const StepsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingProgress = spring({ frame, fps, config: SPRING.smooth });
  const headingOpacity = interpolate(headingProgress, [0, 1], [0, 1]);
  const headingY = interpolate(headingProgress, [0, 1], [12, 0]);

  const items = DATA.steps.items;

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
          {DATA.steps.heading[0]}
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
          {DATA.steps.heading[1]}
        </div>
      </div>

      {/* Accent line */}
      <div
        style={{
          width: 60,
          height: 3,
          backgroundColor: COLOR.accent,
          marginTop: 20,
          marginBottom: 52,
          opacity: headingOpacity,
        }}
      />

      {/* Steps: stagger 15f each (step1 at 20f, step2 at 35f, ..., step5 at 80f) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 52,
          width: '100%',
        }}
      >
        {items.map((item, i) => (
          <StepItem
            key={item.num}
            num={item.num}
            text={item.text}
            delay={20 + i * 15}
            isLast={i === items.length - 1}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
