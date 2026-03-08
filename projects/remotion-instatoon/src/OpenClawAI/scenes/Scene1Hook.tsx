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
 * Scene 1: Hook — "24시간 일하는 AI 팀원"
 * Duration: 120 frames (4s)
 * Layout: Slam text entrance, radial teal glow, accent underline
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background glow
  const glowOpacity = interpolate(
    frame,
    [0, 25, 90, 120],
    [0, 0.7, 0.7, 0.5],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // LINE 1: "24시간 일하는" — slam from top
  const line1Rel = Math.max(0, frame - 4);
  const line1Spring = spring({ frame: line1Rel, fps, config: SPR.slam });
  const line1Y = interpolate(line1Spring, [0, 1], [-80, 0]);
  const line1Opacity = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // LINE 2: "AI 팀원" — elastic scale pop (accent teal)
  const line2Rel = Math.max(0, frame - 26);
  const line2Spring = spring({ frame: line2Rel, fps, config: SPR.elastic });
  const line2Scale = interpolate(line2Spring, [0, 1], [0.0, 1]);
  const line2Opacity = interpolate(frame, [26, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Underline expanding
  const underlineW = interpolate(frame, [50, 80], [0, 700], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtitle: "Slack에 JARVIS를 붙였습니다" — slide up
  const subtitleRel = Math.max(0, frame - 64);
  const subtitleSpring = spring({ frame: subtitleRel, fps, config: SPR.snappy });
  const subtitleY = interpolate(subtitleSpring, [0, 1], [50, 0]);
  const subtitleOpacity = interpolate(frame, [64, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bottom tag
  const tagOpacity = interpolate(frame, [85, 98], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Radial teal glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 900px 800px at 50% 42%, ${COLOR.accentGlow} 0%, transparent 70%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Noise texture overlay */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise-s1">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s1)" />
      </svg>

      {/* Main text block — vertically centered */}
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
          gap: 12,
        }}
      >
        {/* LINE 1: 24시간 일하는 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 88,
            fontWeight: 700,
            color: COLOR.textSub,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
          }}
        >
          24시간 일하는
        </div>

        {/* LINE 2: AI 팀원 — teal hero */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 160,
            fontWeight: 900,
            color: COLOR.accent,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            opacity: line2Opacity,
            transform: `scale(${line2Scale})`,
            transformOrigin: 'left center',
            textShadow: `0 0 80px ${COLOR.accentGlow}, 0 0 160px ${COLOR.accentGlow}`,
          }}
        >
          AI 팀원
        </div>

        {/* Accent underline */}
        <div
          style={{
            width: underlineW,
            height: 6,
            borderRadius: 3,
            background: `linear-gradient(90deg, ${COLOR.accent}, ${COLOR.orange})`,
            boxShadow: `0 0 24px ${COLOR.accent}80`,
            marginTop: 4,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 48,
            fontWeight: 500,
            color: COLOR.textSub,
            lineHeight: 1.3,
            letterSpacing: '0em',
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            marginTop: 24,
          }}
        >
          Slack에 JARVIS를 붙였습니다
        </div>
      </div>

      {/* Bottom tag */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: tagOpacity,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: COLOR.accentDim,
            border: `2px solid ${COLOR.cardBorder}`,
            borderRadius: 999,
            padding: '14px 44px',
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
              fontSize: 36,
              fontWeight: 700,
              color: COLOR.accent,
              letterSpacing: '0.06em',
            }}
          >
            OpenClaw + Claude Opus 4.5
          </span>
        </div>
      </div>

    </AbsoluteFill>
  );
};
