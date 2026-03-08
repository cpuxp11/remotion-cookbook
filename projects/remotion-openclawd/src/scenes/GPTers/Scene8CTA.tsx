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

const ORBIT_STARS = [0, 90, 180, 270];

const FLOATING_PARTICLES = [0, 1, 2, 3, 4, 5].map((i) => ({
  phase: (i * Math.PI * 2) / 6,
  radiusX: 150 + Math.sin(i) * 80,
  radiusY: 100 + Math.cos(i) * 60,
  speed: 0.015 + i * 0.003,
  size: 4 + (i % 3) * 2,
}));

export const Scene8CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Free pill
  const pillOpacity = interpolate(frame, [5, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Logo rotate
  const logoRotateY = interpolate(frame, [0, 40], [-180, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoPulse = Math.sin(frame * 0.08) * 0.02 + 1;

  // CTA text
  const ctaSpring = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const ctaOpacity = interpolate(ctaSpring, [0, 1], [0, 1]);
  const ctaY = interpolate(ctaSpring, [0, 1], [20, 0]);

  // URL box
  const urlOpacity = interpolate(frame, [55, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bottom text
  const bottomOpacity = interpolate(frame, [70, 80], [0, 1], {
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
            id="grid8"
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
        <rect width="100%" height="100%" fill="url(#grid8)" />
      </svg>

      {/* Floating particles */}
      {FLOATING_PARTICLES.map((p, i) => {
        const x = Math.sin(frame * p.speed + p.phase) * p.radiusX;
        const y = Math.cos(frame * p.speed + p.phase) * p.radiusY;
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
              opacity: 0.5,
              transform: `translate(${x - p.size / 2}px, ${y - p.size / 2}px)`,
            }}
          />
        );
      })}

      {/* Main content */}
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
        {/* Free pill */}
        <div
          style={{
            opacity: pillOpacity,
            backgroundColor: C.orange,
            color: C.white,
            fontSize: 13,
            fontWeight: 600,
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 6,
            paddingBottom: 6,
            borderRadius: 20,
            marginBottom: 24,
          }}
        >
          100% 무료로 시작
        </div>

        {/* Logo with rotation */}
        <div
          style={{
            perspective: 800,
            marginBottom: 24,
            position: 'relative',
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
              transform: `rotateY(${logoRotateY}deg) scale(${logoPulse})`,
              filter: `drop-shadow(0 0 20px rgba(232,78,15,0.6))`,
            }}
          />

          {/* Orbit stars */}
          {ORBIT_STARS.map((baseDeg, i) => {
            const angle = ((baseDeg + frame * 2) * Math.PI) / 180;
            const orbitRadius = 120;
            const ox = Math.cos(angle) * orbitRadius;
            const oy = Math.sin(angle) * orbitRadius;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(${ox - 7}px, ${oy - 7}px)`,
                  fontSize: 14,
                  color: C.orange,
                }}
              >
                ✦
              </div>
            );
          })}
        </div>

        {/* CTA text */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            fontFamily: F.brand,
            fontSize: 36,
            color: C.white,
            fontWeight: 700,
            marginBottom: 20,
          }}
        >
          지금 바로 가입하세요
        </div>

        {/* URL box */}
        <div
          style={{
            opacity: urlOpacity,
            backgroundColor: C.surface,
            borderRadius: 12,
            paddingLeft: 24,
            paddingRight: 24,
            paddingTop: 10,
            paddingBottom: 10,
            fontFamily: F.mono,
            fontSize: 18,
            color: C.white,
            borderLeft: `4px solid ${C.orange}`,
            marginBottom: 20,
          }}
        >
          gpters.org
        </div>

        {/* Bottom text */}
        <div
          style={{
            opacity: bottomOpacity,
            fontSize: 14,
            color: C.muted,
          }}
        >
          강의 · 커뮤니티 · AI 도구 · 모두 무료
        </div>
      </div>
    </AbsoluteFill>
  );
};
