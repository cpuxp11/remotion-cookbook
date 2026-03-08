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
 * Scene 1: Hook — "금요일에도 코딩하는 당신"
 * Duration: 120 frames (4s)
 * Layout: Full-bleed dark bg, giant slam text, glowing underline
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background pulse glow
  const glowOpacity = interpolate(
    frame,
    [0, 30, 90, 120],
    [0, 0.6, 0.6, 0.4],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // "금요일에도" — slam from scale 3 → 1
  const line1Rel = Math.max(0, frame - 4);
  const line1Spring = spring({ frame: line1Rel, fps, config: SPR.slam });
  const line1Scale = interpolate(line1Spring, [0, 1], [3.0, 1]);
  const line1Opacity = interpolate(frame, [4, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "코딩하는" — bouncy slide from below
  const line2Rel = Math.max(0, frame - 22);
  const line2Spring = spring({ frame: line2Rel, fps, config: SPR.bouncy });
  const line2Y = interpolate(line2Spring, [0, 1], [120, 0]);
  const line2Opacity = interpolate(frame, [22, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "당신" — accent color pop
  const line3Rel = Math.max(0, frame - 40);
  const line3Spring = spring({ frame: line3Rel, fps, config: SPR.elastic });
  const line3Scale = interpolate(line3Spring, [0, 1], [0.0, 1]);
  const line3Opacity = interpolate(frame, [40, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Accent underline width
  const underlineW = interpolate(frame, [55, 80], [0, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Day-of-week badge
  const badgeOpacity = interpolate(frame, [68, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeY = interpolate(
    spring({ frame: Math.max(0, frame - 68), fps, config: SPR.snappy }),
    [0, 1],
    [30, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Radial glow background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 900px 700px at 50% 45%, ${COLOR.accentGlow} 0%, transparent 70%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Noise texture overlay */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise1">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise1)" />
      </svg>

      {/* Main text block */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 16,
        }}
      >

        {/* LINE 1: 금요일에도 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 100,
            fontWeight: 900,
            color: COLOR.text,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            opacity: line1Opacity,
            transform: `scale(${line1Scale})`,
            transformOrigin: 'left center',
          }}
        >
          금요일에도
        </div>

        {/* LINE 2: 코딩하는 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 110,
            fontWeight: 900,
            color: COLOR.text,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
          }}
        >
          코딩하는
        </div>

        {/* LINE 3: 당신 — orange accent */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 160,
            fontWeight: 900,
            color: COLOR.accent,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            opacity: line3Opacity,
            transform: `scale(${line3Scale})`,
            transformOrigin: 'left center',
            textShadow: `0 0 80px ${COLOR.accentGlow}, 0 0 160px ${COLOR.accentGlow}`,
          }}
        >
          당신
        </div>

        {/* Accent underline */}
        <div
          style={{
            width: underlineW,
            height: 6,
            borderRadius: 3,
            background: `linear-gradient(90deg, ${COLOR.accent}, ${COLOR.highlight})`,
            boxShadow: `0 0 20px ${COLOR.accent}80`,
            marginTop: 8,
          }}
        />

      </div>

      {/* Bottom badge: "FRI VIBE CODING" */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          opacity: badgeOpacity,
          transform: `translateY(${badgeY}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: `${COLOR.accent}22`,
            border: `2px solid ${COLOR.accent}60`,
            borderRadius: 999,
            padding: '14px 44px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: COLOR.accent,
              boxShadow: `0 0 16px ${COLOR.accent}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: 40,
              fontWeight: 700,
              color: COLOR.accent,
              letterSpacing: '0.08em',
            }}
          >
            FRIDAY VIBE CODING
          </span>
        </div>
      </div>

    </AbsoluteFill>
  );
};
