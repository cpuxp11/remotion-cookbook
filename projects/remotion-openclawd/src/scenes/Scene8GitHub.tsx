import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { Particle } from '../components/Particle';

export const Scene8GitHub: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = 540;
  const cy = 300;

  // GitHub logo entrance
  const logoS = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const logoRotate = interpolate(logoS, [0, 1], [-180, 0]);
  const logoScale = interpolate(logoS, [0, 1], [0, 1]);

  // Title pulse
  const titleScale = 1 + Math.sin(frame * 0.1) * 0.02;

  // Text stagger
  const topTextS = spring({
    frame: frame - 5,
    fps,
    config: { damping: 20, stiffness: 200 },
  });
  const starTextS = spring({
    frame: frame - 20,
    fps,
    config: { damping: 20, stiffness: 200 },
  });
  const urlS = spring({
    frame: frame - 30,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 24,
      }}
    >
      {/* Subtle grid background */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.06 }}>
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={`v${i}`}
            style={{
              position: 'absolute',
              left: i * 60,
              top: 0,
              width: 1,
              height: '100%',
              backgroundColor: COLORS.amber,
            }}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`h${i}`}
            style={{
              position: 'absolute',
              top: i * 60,
              left: 0,
              height: 1,
              width: '100%',
              backgroundColor: COLORS.amber,
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <Particle
          key={i}
          index={i}
          cx={cx}
          cy={cy}
          radius={150 + (i % 3) * 50}
          size={2 + (i % 3)}
          speed={0.03}
        />
      ))}

      {/* "100% OPEN SOURCE" top text */}
      <div
        style={{
          fontFamily: FONTS.ui,
          fontSize: 12,
          fontWeight: 700,
          color: COLORS.amber,
          textTransform: 'uppercase',
          letterSpacing: 3,
          opacity: interpolate(topTextS, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(topTextS, [0, 1], [10, 0])}px)`,
          position: 'relative',
          zIndex: 2,
        }}
      >
        100% OPEN SOURCE
      </div>

      {/* GitHub logo with orbiting stars */}
      <div
        style={{
          position: 'relative',
          width: 160,
          height: 160,
          zIndex: 2,
        }}
      >
        {/* Orbiting amber stars */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = frame * 0.05 + i * (Math.PI / 3);
          const orbitRadius = 80;
          const x = 80 + Math.cos(angle) * orbitRadius;
          const y = 80 + Math.sin(angle) * orbitRadius;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - 8,
                top: y - 8,
                fontSize: 16,
                color: COLORS.amber,
                opacity: 0.6 + Math.sin(frame * 0.08 + i) * 0.3,
                textShadow: `0 0 8px ${COLORS.amber}`,
              }}
            >
              ✦
            </div>
          );
        })}

        {/* GitHub circle */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) rotate(${logoRotate}deg) scale(${logoScale})`,
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: COLORS.border,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: `0 0 40px ${COLORS.amber}30`,
          }}
        >
          {/* GitHub SVG icon */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill={COLORS.white}
          >
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </div>
      </div>

      {/* "Star us on GitHub" */}
      <div
        style={{
          fontFamily: FONTS.ui,
          fontSize: 36,
          fontWeight: 700,
          color: COLORS.white,
          opacity: interpolate(starTextS, [0, 1], [0, 1]),
          transform: `scale(${titleScale}) translateY(${interpolate(starTextS, [0, 1], [20, 0])}px)`,
          position: 'relative',
          zIndex: 2,
        }}
      >
        Star us on GitHub
      </div>

      {/* URL pill */}
      <div
        style={{
          padding: '12px 28px',
          borderRadius: 30,
          backgroundColor: COLORS.surface,
          border: `1px solid ${COLORS.border}`,
          fontFamily: FONTS.mono,
          fontSize: 16,
          color: COLORS.muted,
          opacity: interpolate(urlS, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(urlS, [0, 1], [20, 0])}px)`,
          position: 'relative',
          zIndex: 2,
        }}
      >
        github.com/rohitg00/openclawd
      </div>
    </div>
  );
};
