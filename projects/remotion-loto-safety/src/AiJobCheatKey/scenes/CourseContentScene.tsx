import React from 'react';
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.courseContent;

export const CourseContentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene title
  const titleSpring = spring({
    frame,
    fps,
    config: SPRING.smooth,
  });
  const titleOpacity = Math.min(1, titleSpring);
  const titleY = (1 - titleSpring) * 30;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 200px',
          gap: 72,
        }}
      >
        {/* Scene title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.title.fontSize,
              fontWeight: TYPE.title.fontWeight,
              color: COLOR.text,
              letterSpacing: TYPE.title.letterSpacing,
            }}
          >
            {d.sceneTitle}
          </span>
        </div>

        {/* 3 numbered items */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 48,
            width: '100%',
            maxWidth: 1200,
          }}
        >
          {d.items.map((item, i) => {
            const itemSpring = spring({
              frame: Math.max(0, frame - 25 - i * 35),
              fps,
              config: SPRING.card,
            });
            const itemOpacity = Math.min(1, itemSpring);
            const itemX = (1 - itemSpring) * -120;

            return (
              <div
                key={i}
                style={{
                  opacity: itemOpacity,
                  transform: `translateX(${itemX}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 40,
                }}
              >
                {/* Large number */}
                <span
                  style={{
                    fontFamily: FONT.kr,
                    fontSize: 120,
                    fontWeight: 800,
                    color: COLOR.accent,
                    opacity: 0.25,
                    lineHeight: 1,
                    minWidth: 160,
                    textAlign: 'right',
                  }}
                >
                  {item.num}
                </span>
                {/* Text */}
                <span
                  style={{
                    fontFamily: FONT.kr,
                    fontSize: TYPE.subtitle.fontSize,
                    fontWeight: TYPE.subtitle.fontWeight,
                    color: COLOR.text,
                    letterSpacing: TYPE.subtitle.letterSpacing,
                  }}
                >
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
