import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 4: Badge — "리모션 마스터 등극 예정"
 * Duration: 120 frames (4s)
 * Layout: Center-stage badge reveal + staggered supporting text
 */
export const Scene4Badge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge circle scale-in
  const badgeRel = Math.max(0, frame - 8);
  const badgeSpring = spring({ frame: badgeRel, fps, config: SPR.elastic });
  const badgeScale = interpolate(badgeSpring, [0, 1], [0, 1]);
  const badgeOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Badge inner glow pulse
  const glowPulse = 0.4 + 0.3 * Math.sin((frame / 18) * Math.PI);
  const glowOpacity = frame > 30 ? glowPulse : 0;

  // "리모션" — slide from left
  const rem1Rel = Math.max(0, frame - 26);
  const rem1Spring = spring({ frame: rem1Rel, fps, config: SPR.snappy });
  const rem1X = interpolate(rem1Spring, [0, 1], [-160, 0]);
  const rem1Opacity = interpolate(frame, [26, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "마스터" — slam
  const rem2Rel = Math.max(0, frame - 42);
  const rem2Spring = spring({ frame: rem2Rel, fps, config: SPR.slam });
  const rem2Scale = interpolate(rem2Spring, [0, 1], [2.8, 1]);
  const rem2Opacity = interpolate(frame, [42, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "등극 예정" — bouncy slide-up
  const rem3Rel = Math.max(0, frame - 58);
  const rem3Spring = spring({ frame: rem3Rel, fps, config: SPR.bouncy });
  const rem3Y = interpolate(rem3Spring, [0, 1], [80, 0]);
  const rem3Opacity = interpolate(frame, [58, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Sub-line: progress indicator
  const progressW = interpolate(frame, [70, 104], [0, 680], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const progressOpacity = interpolate(frame, [68, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Percent label
  const pctOpacity = interpolate(frame, [82, 94], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Badge glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 700px 500px at 50% 38%, ${COLOR.highlightGlow} 0%, transparent 60%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Noise */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise4">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise4)" />
      </svg>

      {/* Decorative badge stamp — top center */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop - 20,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: badgeOpacity,
          transform: `scale(${badgeScale})`,
        }}
      >
        <div
          style={{
            width: 200,
            height: 200,
            borderRadius: '50%',
            border: `6px solid ${COLOR.highlight}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: `${COLOR.highlight}12`,
            boxShadow: `0 0 40px ${COLOR.highlightGlow}, inset 0 0 40px ${COLOR.highlightGlow}`,
            gap: 4,
          }}
        >
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 52,
              color: COLOR.highlight,
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            LEVEL
          </span>
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 72,
              color: COLOR.highlight,
              lineHeight: 1,
              fontWeight: 900,
            }}
          >
            UP
          </span>
        </div>
      </div>

      {/* Main text block */}
      <div
        style={{
          position: 'absolute',
          top: 540,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 14,
        }}
      >

        {/* 리모션 */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 64,
            fontWeight: 700,
            color: COLOR.textSub,
            lineHeight: 1.2,
            letterSpacing: '0.04em',
            opacity: rem1Opacity,
            transform: `translateX(${rem1X}px)`,
          }}
        >
          리모션
        </div>

        {/* 마스터 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 148,
            fontWeight: 900,
            color: COLOR.highlight,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            opacity: rem2Opacity,
            transform: `scale(${rem2Scale})`,
            transformOrigin: 'left center',
            textShadow: `0 0 60px ${COLOR.highlightGlow}`,
          }}
        >
          마스터
        </div>

        {/* 등극 예정 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 88,
            fontWeight: 900,
            color: COLOR.accent,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            opacity: rem3Opacity,
            transform: `translateY(${rem3Y}px)`,
            textShadow: `0 0 40px ${COLOR.accentGlow}`,
          }}
        >
          등극 예정
        </div>

      </div>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 120,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: progressOpacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            fontWeight: 600,
            color: COLOR.textMuted,
            marginBottom: 16,
            letterSpacing: '0.04em',
          }}
        >
          마스터까지 진행률
        </div>

        {/* Track */}
        <div
          style={{
            width: '100%',
            height: 16,
            backgroundColor: `${COLOR.highlight}18`,
            borderRadius: 8,
            overflow: 'hidden',
            border: `1px solid ${COLOR.highlight}30`,
          }}
        >
          <div
            style={{
              width: progressW,
              height: '100%',
              background: `linear-gradient(90deg, ${COLOR.highlight}, ${COLOR.accent})`,
              borderRadius: 8,
              boxShadow: `0 0 16px ${COLOR.highlightGlow}`,
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: 12,
            opacity: pctOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 48,
              fontWeight: 900,
              color: COLOR.highlight,
            }}
          >
            오늘 수업 중 ▶
          </span>
        </div>
      </div>

    </AbsoluteFill>
  );
};
