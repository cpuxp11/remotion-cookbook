import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';

const COPY_LINES = [
  { text: '반복되는 실무는',  color: '#FFFFFF',    delay: 15 },
  { text: 'AI에게,',          color: COLOR.yellow, delay: 25 },
  { text: '사장님은',         color: '#FFFFFF',    delay: 35 },
  { text: '결정만 하세요.',   color: '#FFFFFF',    delay: 45 },
];

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Decorative circles rotation
  const rotation1 = frame * 0.3;
  const rotation2 = -frame * 0.2;

  // Copy lines [15-55f], staggered 10f each
  // Brand [50-65f]
  const brandEnter = spring({ frame: Math.max(0, frame - 50), fps, config: SPR.snappy });
  const brandOpacity = interpolate(brandEnter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });
  const brandY = interpolate(brandEnter, [0, 1], [20, 0]);

  // CTA button [60-80f] + pulse
  const ctaEnter = spring({ frame: Math.max(0, frame - 60), fps, config: SPR.bouncy });
  const ctaScale = interpolate(ctaEnter, [0, 1], [0.8, 1.0]);
  const ctaOpacity = interpolate(ctaEnter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
  const ctaPulse = 1 + Math.sin(frame * 0.25) * 0.04;

  // Stars + count [70-85f]
  const socialEnter = spring({ frame: Math.max(0, frame - 70), fps, config: SPR.snappy });
  const socialOpacity = interpolate(socialEnter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });

  // Domain [85f+]
  const domainOpacity = interpolate(frame, [85, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLOR.accent} 0%, ${COLOR.darkBlue} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Decorative circles */}
      <svg
        style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920 }}
        viewBox="0 0 1080 1920"
      >
        <circle
          cx={-80}
          cy={400}
          r={500}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={2}
          opacity={0.05}
          transform={`rotate(${rotation1}, -80, 400)`}
        />
        <circle
          cx={1200}
          cy={1500}
          r={420}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={2}
          opacity={0.05}
          transform={`rotate(${rotation2}, 1200, 1500)`}
        />
      </svg>

      {/* Copy lines */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 560,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {COPY_LINES.map(({ text, color, delay }, i) => {
          const enter = spring({ frame: Math.max(0, frame - delay), fps, config: SPR.snappy });
          const opacity = interpolate(enter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
          const translateY = interpolate(enter, [0, 1], [40, 0]);
          const glowStyle = color === COLOR.yellow
            ? { textShadow: `0 0 24px ${COLOR.yellow}88, 0 0 48px ${COLOR.yellow}44` }
            : {};

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONT.display,
                  fontSize: 76,
                  fontWeight: 800,
                  color,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                  ...glowStyle,
                }}
              >
                {text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Brand */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1180,
          opacity: brandOpacity,
          transform: `translateY(${brandY}px)`,
        }}
      >
        <div style={{ fontFamily: FONT.display, fontSize: 52, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
          BIZAI
        </div>
        <div style={{ fontFamily: FONT.body, fontSize: 30, fontWeight: 500, color: 'rgba(255,255,255,0.8)', marginTop: 8 }}>
          소상공인을 위한 AI 비즈니스 매니저
        </div>
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1380,
          opacity: ctaOpacity,
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 100,
            padding: '24px 52px',
            transform: `scale(${ctaScale * ctaPulse})`,
            transformOrigin: 'left center',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 32,
              fontWeight: 700,
              color: COLOR.accent,
            }}
          >
            무료로 시작하기 →
          </span>
        </div>
      </div>

      {/* Social proof */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1530,
          opacity: socialOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 26,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          ★★★★★ 이미 1,200+ 소상공인이 사용 중
        </span>
      </div>

      {/* Domain */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1620,
          opacity: domainOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 28,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.7)',
          }}
        >
          bizai.kr
        </span>
      </div>
    </AbsoluteFill>
  );
};
