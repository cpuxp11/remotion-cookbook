import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT } from '../theme';
import { DATA } from '../data';

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtitle enters first
  const subtitleEnter = spring({ frame, fps, config: SPRING.smooth });
  const subtitleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Button enters with bouncy pop
  const buttonDelay = 25;
  const buttonEnter = spring({ frame: Math.max(0, frame - buttonDelay), fps, config: SPRING.bouncy });
  const buttonOpacity = interpolate(frame, [buttonDelay, buttonDelay + 15], [0, 1], { extrapolateRight: 'clamp' });
  const buttonScale = 0.5 + 0.5 * buttonEnter;

  // Note enters last
  const noteDelay = 55;
  const noteOpacity = interpolate(frame, [noteDelay, noteDelay + 20], [0, 1], { extrapolateRight: 'clamp' });

  // Breathing glow on button (continuous pulse)
  const CYCLE = 90;
  const cycleF = frame % CYCLE;
  const breatheProgress = cycleF < CYCLE / 2
    ? cycleF / (CYCLE / 2)
    : 1 - (cycleF - CYCLE / 2) / (CYCLE / 2);
  const glowIntensity = 0.35 + 0.45 * breatheProgress;

  // Decorative floating dots
  const dot1Y = interpolate(frame % 80, [0, 40, 80], [-8, 8, -8], { extrapolateRight: 'clamp' });
  const dot2Y = interpolate((frame + 30) % 80, [0, 40, 80], [8, -8, 8], { extrapolateRight: 'clamp' });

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
        paddingLeft: LAYOUT.padding,
        paddingRight: LAYOUT.padding,
        gap: 48,
        position: 'relative',
      }}
    >
      {/* Decorative background circles */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: -60,
          width: 300,
          height: 300,
          borderRadius: '50%',
          backgroundColor: COLOR.accentDim,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 340,
          right: -80,
          width: 240,
          height: 240,
          borderRadius: '50%',
          backgroundColor: COLOR.accentDim,
          opacity: 0.4,
        }}
      />

      {/* Floating accent dots */}
      <div
        style={{
          position: 'absolute',
          top: 420,
          left: 120,
          transform: `translateY(${dot1Y}px)`,
          width: 18,
          height: 18,
          borderRadius: '50%',
          backgroundColor: COLOR.accent,
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 560,
          right: 160,
          transform: `translateY(${dot2Y}px)`,
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: COLOR.accent,
          opacity: 0.35,
        }}
      />

      {/* Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 48,
          zIndex: 1,
          width: '100%',
        }}
      >
        {/* Subtitle badge */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${(1 - subtitleEnter) * -20}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLOR.accentDim,
              border: `2px solid ${COLOR.accent}`,
              borderRadius: 999,
              paddingTop: 14,
              paddingBottom: 14,
              paddingLeft: 36,
              paddingRight: 36,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONT.body,
                fontSize: TYPE.body.fontSize,
                fontWeight: 700,
                color: COLOR.accent,
                letterSpacing: '0.04em',
              }}
            >
              {DATA.cta.subtitle}
            </span>
          </div>
        </div>

        {/* Main CTA button */}
        <div
          style={{
            opacity: buttonOpacity,
            transform: `scale(${buttonScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: COLOR.accent,
              borderRadius: 999,
              paddingTop: 36,
              paddingBottom: 36,
              paddingLeft: 80,
              paddingRight: 80,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `
                0 12px 40px ${COLOR.accentGlow},
                0 0 80px rgba(107,175,141,${glowIntensity}),
                0 0 120px rgba(107,175,141,${glowIntensity * 0.5})
              `,
            }}
          >
            <span
              style={{
                fontFamily: FONT.display,
                fontSize: TYPE.title.fontSize,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
              }}
            >
              {DATA.cta.button}
            </span>
          </div>
        </div>

        {/* Note */}
        <div
          style={{
            opacity: noteOpacity,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: TYPE.label.fontSize,
              fontWeight: 600,
              color: COLOR.textSub,
              letterSpacing: '0.04em',
            }}
          >
            ✦ {DATA.cta.note} ✦
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
