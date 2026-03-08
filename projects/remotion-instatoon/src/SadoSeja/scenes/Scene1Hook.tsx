import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';

/**
 * Scene 1: Hook — "뒤주 속에서 죽은 왕세자"
 * Duration: 90 frames (3s)
 * Layout: dramatic kinetic text, centered vertical stack
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sub-label: "조선 역사의 가장 비극적인 사건" — slide up
  const sub1Enter = spring({ frame: Math.max(0, frame - 5), fps, config: SPR.heavy });
  const sub1Y = interpolate(sub1Enter, [0, 1], [50, 0]);
  const sub1Opacity = interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Main line 1: "뒤주 속에서" — slam from top
  const line1Enter = spring({ frame: Math.max(0, frame - 22), fps, config: SPR.slam });
  const line1Scale = interpolate(line1Enter, [0, 1], [2.2, 1]);
  const line1Opacity = interpolate(frame, [22, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Red flash on slam
  const flashOpacity = interpolate(frame, [22, 26, 35], [0, 0.45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Main line 2: "죽은 왕세자" — slide up with bounce
  const line2Enter = spring({ frame: Math.max(0, frame - 42), fps, config: SPR.bouncy });
  const line2Y = interpolate(line2Enter, [0, 1], [70, 0]);
  const line2Opacity = interpolate(frame, [42, 52], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Gold divider line grows
  const dividerWidth = interpolate(frame, [58, 78], [0, 700], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Year tag
  const yearOpacity = interpolate(frame, [68, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const yearY = interpolate(
    spring({ frame: Math.max(0, frame - 68), fps, config: SPR.snappy }),
    [0, 1], [30, 0]
  );

  // Vignette pulse for drama
  const vignetteAlpha = 0.65;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bgDark }}>
      {/* Dark vignette overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, transparent 25%, ${COLOR.bgDark} 100%)`,
          opacity: vignetteAlpha,
        }}
      />

      {/* Accent red flash on slam */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: COLOR.accent,
          opacity: flashOpacity,
        }}
      />

      {/* Subtle paper texture lines */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${18 + i * 16}%`,
            height: 1,
            backgroundColor: COLOR.gold,
            opacity: 0.04,
          }}
        />
      ))}

      {/* Center content stack */}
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
        {/* Sub-label */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 44,
            fontWeight: 500,
            color: COLOR.textMuted,
            letterSpacing: '0.12em',
            opacity: sub1Opacity,
            transform: `translateY(${sub1Y}px)`,
            marginBottom: 48,
          }}
        >
          조선 역사의 가장 비극적인 사건
        </div>

        {/* Main Line 1 — SLAM */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 108,
            color: COLOR.text,
            opacity: line1Opacity,
            transform: `scale(${line1Scale})`,
            textShadow: `0 0 80px ${COLOR.accent}50, 0 2px 0 ${COLOR.accentDark}`,
            lineHeight: 1.05,
            marginBottom: 8,
            textAlign: 'center',
            padding: '0 60px',
          }}
        >
          뒤주 속에서
        </div>

        {/* Gold divider */}
        <div
          style={{
            width: dividerWidth,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${COLOR.gold}, transparent)`,
            margin: '24px 0',
          }}
        />

        {/* Main Line 2 — BOUNCE */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 108,
            color: COLOR.accent,
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            textShadow: `0 0 60px ${COLOR.accent}70, 0 0 120px ${COLOR.accent}30`,
            lineHeight: 1.05,
            textAlign: 'center',
            padding: '0 60px',
          }}
        >
          죽은 왕세자
        </div>

        {/* Year tag */}
        <div
          style={{
            marginTop: 56,
            opacity: yearOpacity,
            transform: `translateY(${yearY}px)`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: `${COLOR.surface}CC`,
            border: `1px solid ${COLOR.gold}50`,
            borderRadius: 8,
            padding: '12px 40px',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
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
              color: COLOR.gold,
              letterSpacing: '0.08em',
            }}
          >
            1762년 임오화변
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
