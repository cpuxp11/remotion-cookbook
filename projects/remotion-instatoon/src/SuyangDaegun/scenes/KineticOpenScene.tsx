import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';

export const KineticOpenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line 1: "조선을 뒤흔든" - slide up
  const line1Enter = spring({ frame: frame - 10, fps, config: SPR.heavy });
  const line1Y = interpolate(line1Enter, [0, 1], [80, 0]);

  // Line 2: "피의 왕자" - slam effect
  const line2Enter = spring({ frame: frame - 30, fps, config: SPR.slam });
  const line2Scale = interpolate(line2Enter, [0, 1], [2.5, 1]);

  // Line 3: "수양대군" - dramatic reveal
  const line3Enter = spring({ frame: frame - 55, fps, config: SPR.dramatic });
  const line3Y = interpolate(line3Enter, [0, 1], [60, 0]);

  // Blood drip line decoration
  const lineWidth = interpolate(frame, [70, 90], [0, 600], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Vignette pulse
  const vignetteAlpha = interpolate(frame, [28, 35, 50], [0, 0.4, 0.15], {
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
          background: `radial-gradient(ellipse at 50% 50%, transparent 30%, ${COLOR.bgDark} 100%)`,
          opacity: 0.8,
        }}
      />

      {/* Red flash on slam */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: COLOR.accent,
          opacity: vignetteAlpha,
        }}
      />

      {/* Center content */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Line 1 */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 48,
            fontWeight: 500,
            color: COLOR.textSub,
            opacity: line1Enter,
            transform: `translateY(${line1Y}px)`,
            letterSpacing: '0.1em',
            marginBottom: 20,
          }}
        >
          조선을 뒤흔든
        </div>

        {/* Line 2 - SLAM */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 120,
            color: COLOR.accent,
            opacity: line2Enter,
            transform: `scale(${line2Scale})`,
            textShadow: `0 0 60px ${COLOR.accent}60, 0 0 120px ${COLOR.accent}30`,
            marginBottom: 10,
          }}
        >
          피의 왕자
        </div>

        {/* Decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${COLOR.gold}, transparent)`,
            marginBottom: 30,
          }}
        />

        {/* Line 3 - Name reveal */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 88,
            color: COLOR.gold,
            opacity: line3Enter,
            transform: `translateY(${line3Y}px)`,
            textShadow: `0 0 40px ${COLOR.gold}40`,
            letterSpacing: '0.15em',
          }}
        >
          수양대군
        </div>
      </div>
    </AbsoluteFill>
  );
};
