// CourseScene.tsx — Scene 5 (210f)
// "이 강의 하나로" + 3 course items

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';

interface CourseItemProps {
  accent: string;
  title: string;
  accentEnd?: string;
  desc: string;
  delay: number;
}

const CourseItem: React.FC<CourseItemProps> = ({ accent, title, accentEnd, desc, delay }) => {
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
      {/* Title line: accent part (large) + regular part */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 0,
          flexWrap: 'nowrap',
        }}
      >
        {accent !== '' && (
          <span
            style={{
              fontFamily: FONT.primary,
              fontSize: TYPE.subtitle.fontSize,
              lineHeight: 1,
              letterSpacing: TYPE.subtitle.letterSpacing,
              fontWeight: 300,
              color: COLOR.accent,
              marginRight: 4,
            }}
          >
            {accent}
          </span>
        )}
        <span
          style={{
            fontFamily: FONT.primary,
            fontSize: TYPE.body.fontSize,
            lineHeight: TYPE.body.lineHeight,
            letterSpacing: TYPE.body.letterSpacing,
            fontWeight: 600,
            color: COLOR.ink,
          }}
        >
          {title}
        </span>
        {accentEnd && (
          <span
            style={{
              fontFamily: FONT.primary,
              fontSize: TYPE.body.fontSize,
              lineHeight: TYPE.body.lineHeight,
              letterSpacing: TYPE.body.letterSpacing,
              fontWeight: 600,
              color: COLOR.accent,
            }}
          >
            {accentEnd}
          </span>
        )}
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
        }}
      >
        {desc}
      </div>
    </div>
  );
};

export const CourseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingProgress = spring({ frame, fps, config: SPRING.smooth });
  const headingOpacity = interpolate(headingProgress, [0, 1], [0, 1]);
  const headingY = interpolate(headingProgress, [0, 1], [12, 0]);

  const items = DATA.courses.items;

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
          {DATA.courses.heading[0]}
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
          {DATA.courses.heading[1]}
        </div>
      </div>

      {/* Accent line */}
      <div
        style={{
          width: 60,
          height: 3,
          backgroundColor: COLOR.accent,
          marginTop: 20,
          marginBottom: 56,
          opacity: headingOpacity,
        }}
      />

      {/* Course items staggered: item1 at 20f, item2 at 40f, item3 at 60f */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.baselineUnit,
          width: '100%',
        }}
      >
        {items.map((item, i) => (
          <CourseItem
            key={i}
            accent={item.accent}
            title={item.title}
            accentEnd={'accentEnd' in item ? (item as { accentEnd?: string }).accentEnd : undefined}
            desc={item.desc}
            delay={20 + i * 20}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
