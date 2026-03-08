import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';

export const KineticOpenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line 1: "조선 500년의 빛" — slide up
  const line1Enter = spring({ frame: frame - 8, fps, config: SPR.heavy });
  const line1Y = interpolate(line1Enter, [0, 1], [80, 0]);

  // Line 2: "세종대왕" — slam effect
  const line2Enter = spring({ frame: frame - 28, fps, config: SPR.slam });
  const line2Scale = interpolate(line2Enter, [0, 1], [2.8, 1]);

  // Line 3: "世宗大王" — dramatic reveal
  const line3Enter = spring({ frame: frame - 55, fps, config: SPR.dramatic });
  const line3Y = interpolate(line3Enter, [0, 1], [60, 0]);

  // Gold horizontal line expanding
  const lineWidth = interpolate(frame, [68, 90], [0, 640], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Blue flash on slam
  const flashAlpha = interpolate(frame, [26, 32, 48], [0, 0.25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glow pulse on "세종대왕"
  const glowPulse = interpolate(frame, [55, 80, 120], [0, 1, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bgDark }}>
      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, transparent 25%, ${COLOR.bgDark} 100%)`,
          opacity: 0.85,
        }}
      />

      {/* Blue slam flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: COLOR.accent,
          opacity: flashAlpha,
        }}
      />

      {/* Center content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* Line 1: 조선 500년의 빛 */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 48,
            fontWeight: 600,
            color: COLOR.textSub,
            opacity: line1Enter,
            transform: `translateY(${line1Y}px)`,
            letterSpacing: '0.12em',
            marginBottom: 24,
          }}
        >
          조선 500년의 빛
        </div>

        {/* Line 2: 세종대왕 — SLAM */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 128,
            color: COLOR.accent,
            opacity: line2Enter,
            transform: `scale(${line2Scale})`,
            textShadow: `0 0 60px ${COLOR.accent}80, 0 0 130px ${COLOR.accent}${Math.round(glowPulse * 40).toString(16).padStart(2, '0')}`,
            letterSpacing: '0.05em',
            marginBottom: 0,
          }}
        >
          세종대왕
        </div>

        {/* Gold decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${COLOR.gold}, transparent)`,
            marginTop: 24,
            marginBottom: 28,
          }}
        />

        {/* Line 3: 世宗大王 — Hanja reveal */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 72,
            color: COLOR.gold,
            opacity: line3Enter,
            transform: `translateY(${line3Y}px)`,
            textShadow: `0 0 40px ${COLOR.gold}50`,
            letterSpacing: '0.25em',
          }}
        >
          世宗大王
        </div>
      </div>
    </AbsoluteFill>
  );
};
