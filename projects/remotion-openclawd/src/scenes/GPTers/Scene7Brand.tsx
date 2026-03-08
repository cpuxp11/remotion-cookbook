import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  staticFile,
} from 'remotion';

const C = {
  bg: '#0c0a09',
  surface: '#1c1917',
  border: '#292524',
  orange: '#e84e0f',
  white: '#fafaf9',
  muted: '#a8a29e',
  dim: '#78716c',
  green: '#4ade80',
  blue: '#60a5fa',
};

const F = {
  ui: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"SF Mono", "Fira Code", Consolas, monospace',
  brand: 'Georgia, "Times New Roman", serif',
};

const STAT_PILLS = [
  '12,000+ 멤버',
  '80+ 강의',
  '4.9★ 평점',
  '24,000+ 게시글',
  '100+ 강사',
  '50+ 스터디',
  '매달 이벤트',
  '무료 시작',
];

const PARTICLES = [0, 1, 2, 3, 4].map((i) => ({
  phase: (i * Math.PI * 2) / 5,
  radius: 80 + i * 30,
  speed: 0.02 + i * 0.005,
  size: 4 + i * 1,
}));

export const Scene7Brand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A: Particle intro (0-50)
  const phaseA = frame < 50;
  const lineOpacity = interpolate(frame, [0, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const burstScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const burstOpacity = interpolate(frame, [10, 50], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase B: Main title (50-120)
  const line1Opacity = interpolate(frame, [50, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2Opacity = interpolate(frame, [60, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brandScale = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 8, stiffness: 150 },
  });
  const tagsOpacity = interpolate(frame, [90, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase C: Stats + Logo (120-180)
  const logoOpacity = interpolate(frame, [120, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
  const bottomOpacity = interpolate(frame, [160, 170], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        fontFamily: F.ui,
        overflow: 'hidden',
      }}
    >
      {/* Grid background */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          <pattern
            id="grid7"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 30 0 L 0 0 0 30"
              fill="none"
              stroke={C.dim}
              strokeWidth="0.5"
              opacity={0.15}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid7)" />
      </svg>

      {/* Phase A: Diagonal lines + burst */}
      {phaseA && (
        <>
          {/* Burst ring */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 200,
              height: 200,
              borderRadius: '50%',
              border: `2px solid ${C.orange}`,
              transform: `translate(-50%, -50%) scale(${burstScale * 1.5})`,
              opacity: burstOpacity,
            }}
          />
          {/* Diagonal lines (simplified with CSS) */}
          {[45, 135, 225, 315].map((deg, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${lineOpacity * 50}%`,
                height: 2,
                backgroundColor: C.orange,
                opacity: lineOpacity * 0.6,
                transform: `translate(-50%, -50%) rotate(${deg}deg)`,
                transformOrigin: 'center',
              }}
            />
          ))}
        </>
      )}

      {/* Floating particles (all phases) */}
      {PARTICLES.map((p, i) => {
        const x = Math.sin(frame * p.speed + p.phase) * p.radius;
        const y = Math.cos(frame * p.speed + p.phase) * p.radius * 0.6;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: C.orange,
              opacity: 0.6,
              transform: `translate(${x - p.size / 2}px, ${y - p.size / 2}px)`,
            }}
          />
        );
      })}

      {/* Phase B: Title text */}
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
          zIndex: 1,
        }}
      >
        {frame >= 50 && frame < 120 && (
          <>
            <div
              style={{
                opacity: line1Opacity,
                fontSize: 24,
                color: C.muted,
                fontFamily: F.brand,
                marginBottom: 8,
              }}
            >
              대한민국 1위
            </div>
            <div
              style={{
                opacity: line2Opacity,
                fontSize: 56,
                color: C.white,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              AI 실전 커뮤니티
            </div>
            <div
              style={{
                fontSize: 72,
                color: C.orange,
                fontFamily: F.brand,
                fontWeight: 700,
                transform: `scale(${interpolate(brandScale, [0, 1], [0.5, 1])})`,
                opacity: interpolate(brandScale, [0, 1], [0, 1]),
              }}
            >
              지피터스
            </div>
            <div
              style={{
                opacity: tagsOpacity,
                fontSize: 20,
                color: C.dim,
                fontFamily: F.mono,
                marginTop: 16,
              }}
            >
              ChatGPT · Claude · 이미지AI · 자동화 · 비즈니스
            </div>
          </>
        )}

        {/* Phase C: Logo + stats */}
        {frame >= 120 && (
          <>
            <div
              style={{
                opacity: logoOpacity,
                marginBottom: 24,
              }}
            >
              <img
                src={staticFile('지피터스.png')}
                alt="GPTers"
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  boxShadow: `0 0 ${40 * glowPulse}px rgba(232,78,15,${0.6 * glowPulse})`,
                }}
              />
            </div>

            {/* Stat pills - 2 rows x 4 */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 10,
                maxWidth: 600,
              }}
            >
              {STAT_PILLS.map((pill, i) => {
                const delay = 125 + i * 5;
                const pillOpacity = interpolate(
                  frame,
                  [delay, delay + 10],
                  [0, 1],
                  {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  },
                );
                return (
                  <div
                    key={i}
                    style={{
                      opacity: pillOpacity,
                      backgroundColor: C.surface,
                      borderRadius: 20,
                      paddingLeft: 14,
                      paddingRight: 14,
                      paddingTop: 7,
                      paddingBottom: 7,
                      fontSize: 13,
                      color: C.white,
                      border: `1px solid ${C.border}`,
                    }}
                  >
                    {pill}
                  </div>
                );
              })}
            </div>

            {/* Bottom tagline */}
            <div
              style={{
                opacity: bottomOpacity,
                fontSize: 14,
                color: C.muted,
                marginTop: 24,
              }}
            >
              배우고 · 만들고 · 성장하는 AI 커뮤니티 · gpters.org
            </div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
