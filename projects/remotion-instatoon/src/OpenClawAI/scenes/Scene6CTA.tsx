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
 * Scene 6: CTA — "나만의 AI 팀원"
 * Duration: 120 frames (4s)
 * Layout: Large hero text center, CTA subtitle, branding bottom
 */
export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background glow pulse
  const glowOpacity = interpolate(
    frame,
    [0, 30, 90, 120],
    [0, 0.8, 0.8, 0.6],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // "나만의" — slide up
  const line1Rel = Math.max(0, frame - 6);
  const line1Spring = spring({ frame: line1Rel, fps, config: SPR.snappy });
  const line1Y = interpolate(line1Spring, [0, 1], [80, 0]);
  const line1Opacity = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "AI 팀원" — slam elastic scale
  const line2Rel = Math.max(0, frame - 24);
  const line2Spring = spring({ frame: line2Rel, fps, config: SPR.elastic });
  const line2Scale = interpolate(line2Spring, [0, 1], [0.0, 1]);
  const line2Opacity = interpolate(frame, [24, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Underline
  const underlineW = interpolate(frame, [44, 70], [0, 860], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // CTA subtitle — slide up
  const subRel = Math.max(0, frame - 58);
  const subSpring = spring({ frame: subRel, fps, config: SPR.snappy });
  const subY = interpolate(subSpring, [0, 1], [50, 0]);
  const subOpacity = interpolate(frame, [58, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Step chips — staggered
  const chipDelays = [74, 86, 98];
  const chipSprings = chipDelays.map(delay => {
    const rel = Math.max(0, frame - delay);
    const s = spring({ frame: rel, fps, config: SPR.bouncy });
    return {
      scale: interpolate(s, [0, 1], [0, 1]),
      opacity: interpolate(frame, [delay, delay + 12], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }),
    };
  });

  // Branding bottom
  const brandOpacity = interpolate(frame, [100, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const steps = [
    { num: '1', text: 'OpenClaw 설치' },
    { num: '2', text: 'Claude API 연결' },
    { num: '3', text: 'Slack 봇 등록' },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Teal radial glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 1000px 800px at 50% 40%, ${COLOR.accentGlow} 0%, transparent 68%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Noise texture */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise-s6">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s6)" />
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
          gap: 8,
        }}
      >
        {/* LINE 1: 나만의 */}
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 80,
            fontWeight: 700,
            color: COLOR.textSub,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
          }}
        >
          나만의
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

        {/* Underline */}
        <div
          style={{
            width: underlineW,
            height: 6,
            borderRadius: 3,
            background: `linear-gradient(90deg, ${COLOR.accent}, ${COLOR.orange})`,
            boxShadow: `0 0 24px ${COLOR.accent}80`,
            marginTop: 8,
          }}
        />

        {/* CTA subtitle */}
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 48,
            fontWeight: 600,
            color: COLOR.text,
            lineHeight: 1.3,
            letterSpacing: '0em',
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            marginTop: 32,
          }}
        >
          OpenClaw로 시작하기
        </div>

        {/* Step chips */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            marginTop: 36,
            width: '100%',
          }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                opacity: chipSprings[i].opacity,
                transform: `scale(${chipSprings[i].scale})`,
                transformOrigin: 'left center',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  backgroundColor: COLOR.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: `0 0 20px ${COLOR.accentGlow}`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 28,
                    fontWeight: 900,
                    color: COLOR.bg,
                  }}
                >
                  {step.num}
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONT.body,
                  fontSize: 40,
                  fontWeight: 600,
                  color: COLOR.textSub,
                  letterSpacing: '0.01em',
                }}
              >
                {step.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Branding bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: brandOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: COLOR.accent,
            boxShadow: `0 0 12px ${COLOR.accent}`,
          }}
        />
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 28,
            fontWeight: 600,
            color: COLOR.textMuted,
            letterSpacing: '0.06em',
          }}
        >
          GPTers · AI 비서 활용법
        </div>
      </div>

    </AbsoluteFill>
  );
};
