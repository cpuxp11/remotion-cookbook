import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT, SCENE_FRAMES } from '../theme';
import { DATA } from '../data';
import { ProgressBar } from '../components/ProgressBar';
import { RobotIcon } from '../components/RobotIcon';

export const StepProcessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const STAGGER = 50; // 50f between each pill — staccato
  const ROBOT_DELAY = STAGGER * DATA.steps.steps.length + 10;
  const TOTAL = SCENE_FRAMES.steps;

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
      {/* Progress bar at top */}
      <div style={{ width: '100%', marginBottom: 48 }}>
        <ProgressBar totalFrames={TOTAL - 40} delay={0} />
      </div>

      {/* Heading */}
      <div
        style={{
          opacity: headingOpacity,
          transform: `translateY(${(1 - headingEnter) * -24}px)`,
          alignSelf: 'flex-start',
          marginBottom: 52,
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
          {DATA.steps.heading}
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

      {/* Steps — vertical stagger, fast staccato */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          flex: 1,
        }}
      >
        {DATA.steps.steps.map((step, i) => {
          const delay = i * STAGGER;
          const f = Math.max(0, frame - delay);
          const enter = spring({ frame: f, fps, config: SPRING.snappy });
          const opacity = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
          const translateX = (1 - enter) * -60;

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateX(${translateX}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              {/* Step number circle */}
              <div
                style={{
                  width: 56,
                  height: 56,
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
                  {step.num}
                </span>
              </div>

              {/* Pill badge */}
              <div
                style={{
                  backgroundColor: COLOR.cardBg,
                  borderRadius: 999,
                  paddingTop: 16,
                  paddingBottom: 16,
                  paddingLeft: 32,
                  paddingRight: 40,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  boxShadow: `0 4px 20px ${COLOR.cardShadow}`,
                  flex: 1,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: TYPE.caption.fontSize,
                    fontWeight: 700,
                    color: COLOR.accent,
                    letterSpacing: '0.06em',
                  }}
                >
                  {step.label}
                </span>
                <div
                  style={{
                    width: 1,
                    height: 28,
                    backgroundColor: COLOR.accentDim,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: TYPE.body.fontSize,
                    fontWeight: 700,
                    color: COLOR.text,
                  }}
                >
                  {step.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Robot icon — appears last */}
      <div
        style={{
          marginTop: 36,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <RobotIcon size={110} delay={ROBOT_DELAY} fromScale={3} />
      </div>
    </AbsoluteFill>
  );
};
