import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT } from '../theme';
import { DATA } from '../data';

export const CourseValueScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Heading entrance
  const headingEnter = spring({ frame, fps, config: SPRING.snappy });
  const headingOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: LAYOUT.safeTop,
        paddingBottom: LAYOUT.safeBottom,
        paddingLeft: LAYOUT.padding,
        paddingRight: LAYOUT.padding,
      }}
    >
      {/* Heading */}
      <div
        style={{
          opacity: headingOpacity,
          transform: `translateY(${(1 - headingEnter) * -24}px)`,
          alignSelf: 'flex-start',
          marginBottom: 56,
          width: '100%',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: TYPE.impact.fontSize,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
          }}
        >
          {DATA.courses.heading}
        </div>
        <div
          style={{
            marginTop: 12,
            width: 60,
            height: 4,
            backgroundColor: COLOR.accent,
            borderRadius: 2,
            boxShadow: `0 0 10px ${COLOR.accentGlow}`,
          }}
        />
      </div>

      {/* Course cards — stagger 30f, 3D tilt */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          flex: 1,
        }}
      >
        {DATA.courses.courses.map((course, i) => {
          const delay = i * 30;
          const f = Math.max(0, frame - delay);
          const enter = spring({ frame: f, fps, config: SPRING.card });
          const opacity = interpolate(f, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
          const translateY = (1 - enter) * 70;
          const tiltY = 6 - i * 1.5; // slight variation per card

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateY(${translateY}px) perspective(800px) rotateY(${tiltY}deg)`,
                width: '100%',
              }}
            >
              <div
                style={{
                  backgroundColor: COLOR.cardBg,
                  borderRadius: 20,
                  padding: '32px 36px',
                  boxShadow: `0 8px 32px ${COLOR.cardShadow}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  borderLeft: `4px solid ${COLOR.accent}`,
                }}
              >
                {/* Number circle */}
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    backgroundColor: COLOR.accent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 4px 16px ${COLOR.accentGlow}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT.body,
                      fontSize: TYPE.label.fontSize,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    {course.num}
                  </span>
                </div>

                {/* Text */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONT.display,
                      fontSize: TYPE.subtitle.fontSize,
                      fontWeight: 800,
                      color: COLOR.text,
                      lineHeight: 1.2,
                      marginBottom: 8,
                    }}
                  >
                    {/* Italic mint accent for key word */}
                    {'titleAccent' in course ? (
                      <>
                        {course.title}
                        <span
                          style={{
                            color: COLOR.accent,
                            fontStyle: 'italic',
                            textShadow: `0 0 16px ${COLOR.accentGlow}`,
                          }}
                        >
                          {(course as typeof course & { titleAccent: string }).titleAccent}
                        </span>
                      </>
                    ) : (
                      <>
                        <span
                          style={{
                            color: COLOR.accent,
                            fontStyle: 'italic',
                            textShadow: `0 0 16px ${COLOR.accentGlow}`,
                          }}
                        >
                          {course.title}
                        </span>
                        {(course as typeof course & { titleEnd?: string }).titleEnd ?? ''}
                      </>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.body,
                      fontSize: TYPE.caption.fontSize,
                      fontWeight: 500,
                      color: COLOR.textSub,
                      lineHeight: 1.4,
                    }}
                  >
                    {course.desc}
                  </div>
                </div>

                {/* Arrow */}
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: COLOR.accentDim,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke={COLOR.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
