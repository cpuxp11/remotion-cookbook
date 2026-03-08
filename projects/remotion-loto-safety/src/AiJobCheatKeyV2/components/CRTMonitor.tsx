import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING } from '../theme';

interface CRTMonitorProps {
  mainText: string;
  delay?: number;
}

export const CRTMonitor: React.FC<CRTMonitorProps> = ({ mainText, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f = Math.max(0, frame - delay);

  const monitorScale = spring({ frame: f, fps, config: SPRING.card });
  const screenOpacity = interpolate(f, [10, 30], [0, 1], { extrapolateRight: 'clamp' });

  // CRT scan line flicker (subtle)
  const scanOpacity = interpolate(
    f % 60,
    [0, 30, 60],
    [0.04, 0.07, 0.04],
    { extrapolateRight: 'clamp' }
  );

  // Glow pulse
  const glowPulse = interpolate(
    f % 90,
    [0, 45, 90],
    [0.6, 1.0, 0.6],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        transform: `scale(${monitorScale}) perspective(800px) rotateY(-5deg) rotateX(3deg)`,
        transformOrigin: 'center center',
        width: 820,
        position: 'relative',
      }}
    >
      {/* Monitor body */}
      <div
        style={{
          width: 820,
          height: 520,
          backgroundColor: '#2C2C2C',
          borderRadius: 24,
          padding: 20,
          boxShadow: `
            0 20px 60px rgba(0,0,0,0.4),
            0 0 0 3px #3A3A3A,
            inset 0 2px 4px rgba(255,255,255,0.08)
          `,
          position: 'relative',
        }}
      >
        {/* Screen bezel inner */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#111',
            borderRadius: 12,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Screen background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#1A2A1A',
              opacity: screenOpacity,
            }}
          />

          {/* CRT scan lines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.4) 3px, rgba(0,0,0,0.4) 4px)',
              opacity: scanOpacity,
              pointerEvents: 'none',
            }}
          />

          {/* Main text */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: screenOpacity,
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontFamily: FONT.display,
                fontWeight: 900,
                color: COLOR.accent,
                letterSpacing: '0.12em',
                textShadow: `
                  0 0 20px ${COLOR.accentGlow},
                  0 0 40px ${COLOR.accentGlow},
                  0 0 80px rgba(107,175,141,${0.3 * glowPulse})
                `,
                textAlign: 'center',
                lineHeight: 1.2,
              }}
            >
              {mainText}
            </div>
          </div>

          {/* Screen reflection highlight */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '40%',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 100%)',
              borderRadius: '12px 12px 0 0',
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* Monitor bottom chin */}
        <div
          style={{
            position: 'absolute',
            bottom: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 180,
            height: 10,
            backgroundColor: '#252525',
            borderRadius: '0 0 8px 8px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 260,
            height: 10,
            backgroundColor: '#1E1E1E',
            borderRadius: 4,
          }}
        />
      </div>
    </div>
  );
};
