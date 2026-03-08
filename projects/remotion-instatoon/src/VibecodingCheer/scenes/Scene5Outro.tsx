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
 * Scene 5: Outro — "오늘 배운 것이 / 내일의 포트폴리오"
 * Duration: 120 frames (4s)
 * Layout: Calm, inspiring close — gradient text, star burst, call to action
 */
export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ambient dual-color glow
  const ambientOpacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "오늘 배운 것이" — slide up from bottom
  const line1Rel = Math.max(0, frame - 6);
  const line1Spring = spring({ frame: line1Rel, fps, config: SPR.snappy });
  const line1Y = interpolate(line1Spring, [0, 1], [80, 0]);
  const line1Opacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // divider line
  const divW = interpolate(frame, [28, 52], [0, 720], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "내일의" — bouncy scale pop
  const line2Rel = Math.max(0, frame - 38);
  const line2Spring = spring({ frame: line2Rel, fps, config: SPR.bouncy });
  const line2Scale = interpolate(line2Spring, [0, 1], [0.3, 1]);
  const line2Opacity = interpolate(frame, [38, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "포트폴리오" — slam
  const line3Rel = Math.max(0, frame - 54);
  const line3Spring = spring({ frame: line3Rel, fps, config: SPR.slam });
  const line3Scale = interpolate(line3Spring, [0, 1], [2.5, 1]);
  const line3Opacity = interpolate(frame, [54, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Star decorations
  const starsOpacity = interpolate(frame, [68, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Final CTA box
  const ctaRel = Math.max(0, frame - 80);
  const ctaSpring = spring({ frame: ctaRel, fps, config: SPR.snappy });
  const ctaY = interpolate(ctaSpring, [0, 1], [50, 0]);
  const ctaOpacity = interpolate(frame, [80, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Dual-tone ambient glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 700px 500px at 30% 40%, ${COLOR.accentGlow} 0%, transparent 60%), radial-gradient(ellipse 600px 500px at 70% 60%, ${COLOR.highlightGlow} 0%, transparent 60%)`,
          opacity: ambientOpacity,
        }}
      />

      {/* Noise */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise5">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise5)" />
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
          gap: 12,
        }}
      >

        {/* 오늘 배운 것이 */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 60,
            fontWeight: 700,
            color: COLOR.textSub,
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
          }}
        >
          오늘 배운 것이
        </div>

        {/* Gradient divider */}
        <div
          style={{
            width: divW,
            height: 3,
            background: `linear-gradient(90deg, ${COLOR.accent}, ${COLOR.highlight})`,
            borderRadius: 2,
            marginTop: 8,
            marginBottom: 20,
            boxShadow: `0 0 12px ${COLOR.accent}60`,
          }}
        />

        {/* 내일의 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 100,
            fontWeight: 900,
            color: COLOR.text,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            opacity: line2Opacity,
            transform: `scale(${line2Scale})`,
            transformOrigin: 'left center',
          }}
        >
          내일의
        </div>

        {/* 포트폴리오 — gradient color trick via inline */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 104,
            fontWeight: 900,
            color: COLOR.accent,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            opacity: line3Opacity,
            transform: `scale(${line3Scale})`,
            transformOrigin: 'left center',
            textShadow: `0 0 60px ${COLOR.accentGlow}, 0 0 120px ${COLOR.accentGlow}`,
          }}
        >
          포트폴리오
        </div>

        {/* Star row */}
        <div
          style={{
            display: 'flex',
            gap: 20,
            marginTop: 24,
            opacity: starsOpacity,
          }}
        >
          {[COLOR.accent, COLOR.gold, COLOR.highlight, COLOR.gold, COLOR.accent].map((c, i) => (
            <span
              key={i}
              style={{
                fontFamily: FONT.display,
                fontSize: 48,
                color: c,
                lineHeight: 1,
                textShadow: `0 0 20px ${c}80`,
                transform: `rotate(${(i - 2) * 12}deg)`,
                display: 'inline-block',
              }}
            >
              ★
            </span>
          ))}
        </div>

      </div>

      {/* Final CTA box */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: `${COLOR.accent}18`,
            border: `2px solid ${COLOR.accent}60`,
            borderRadius: 20,
            padding: '28px 48px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT.display,
              fontSize: 52,
              fontWeight: 900,
              color: COLOR.accent,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
            }}
          >
            수고했어요, 수강생 여러분!
          </div>
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: 36,
              fontWeight: 500,
              color: COLOR.textSub,
              lineHeight: 1.4,
            }}
          >
            다음 주에도 같이 성장해요 ✦
          </div>
        </div>
      </div>

    </AbsoluteFill>
  );
};
