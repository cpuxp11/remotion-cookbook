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
 * Scene 2: Contrast — "남들이 쉴 때 / 당신은 성장 중"
 * Duration: 120 frames (4s)
 * Layout: Two-part contrast — muted top, bold glowing bottom
 */
export const Scene2Contrast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Top label: "남들이 쉴 때"
  const label1Rel = Math.max(0, frame - 6);
  const label1Spring = spring({ frame: label1Rel, fps, config: SPR.snappy });
  const label1Y = interpolate(label1Spring, [0, 1], [60, 0]);
  const label1Opacity = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // VS divider line
  const dividerW = interpolate(frame, [24, 46], [0, 800], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Highlight: "당신은"
  const line2Rel = Math.max(0, frame - 36);
  const line2Spring = spring({ frame: line2Rel, fps, config: SPR.bouncy });
  const line2Scale = interpolate(line2Spring, [0, 1], [0.4, 1]);
  const line2Opacity = interpolate(frame, [36, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Main message: "성장 중"
  const line3Rel = Math.max(0, frame - 52);
  const line3Spring = spring({ frame: line3Rel, fps, config: SPR.slam });
  const line3Scale = interpolate(line3Spring, [0, 1], [2.5, 1]);
  const line3Opacity = interpolate(frame, [52, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Teal glow pulse (subtle breathing after reveal)
  const glowPulse = interpolate(
    Math.sin(((frame - 70) / 20) * Math.PI),
    [-1, 1],
    [0.3, 0.7]
  );
  const glowOpacity = frame > 70 ? glowPulse : 0;

  // Bottom stat pill
  const pillOpacity = interpolate(frame, [76, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillY = interpolate(
    spring({ frame: Math.max(0, frame - 76), fps, config: SPR.snappy }),
    [0, 1],
    [40, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Teal glow from below */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 800px 600px at 50% 65%, ${COLOR.highlightGlow} 0%, transparent 65%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Noise texture */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise2">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise2)" />
      </svg>

      {/* Content */}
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
          gap: 0,
        }}
      >

        {/* Muted top: 남들이 쉴 때 */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 56,
            fontWeight: 500,
            color: COLOR.textMuted,
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
            opacity: label1Opacity,
            transform: `translateY(${label1Y}px)`,
            marginBottom: 32,
          }}
        >
          남들이 쉴 때
        </div>

        {/* Divider */}
        <div
          style={{
            width: dividerW,
            height: 3,
            background: `linear-gradient(90deg, ${COLOR.highlight}90, transparent)`,
            marginBottom: 48,
            borderRadius: 2,
          }}
        />

        {/* 당신은 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 96,
            fontWeight: 900,
            color: COLOR.text,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            opacity: line2Opacity,
            transform: `scale(${line2Scale})`,
            transformOrigin: 'left center',
            marginBottom: 12,
          }}
        >
          당신은
        </div>

        {/* 성장 중 — teal glow hero */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 144,
            fontWeight: 900,
            color: COLOR.highlight,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            opacity: line3Opacity,
            transform: `scale(${line3Scale})`,
            transformOrigin: 'left center',
            textShadow: `0 0 60px ${COLOR.highlightGlow}, 0 0 120px ${COLOR.highlightGlow}`,
          }}
        >
          성장 중
        </div>

      </div>

      {/* Bottom pill */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: pillOpacity,
          transform: `translateY(${pillY}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: `${COLOR.highlight}15`,
            border: `2px solid ${COLOR.highlight}50`,
            borderRadius: 999,
            padding: '16px 48px',
          }}
        >
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: 40,
              fontWeight: 700,
              color: COLOR.highlight,
              letterSpacing: '0.04em',
            }}
          >
            지금 이 순간이 차이를 만든다
          </span>
        </div>
      </div>

    </AbsoluteFill>
  );
};
