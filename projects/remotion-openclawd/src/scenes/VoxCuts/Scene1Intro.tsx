import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from 'remotion';

const SCENE_LEN = 48;

const GridOverlay: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage:
        'repeating-linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), ' +
        'repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)',
      backgroundSize: '40px 40px',
      pointerEvents: 'none',
    }}
  />
);

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame(); // local frame inside Sequence
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame);

  // Exit crossfade: last 12 local frames (local 48→60, during overlap with Scene2)
  const outOpacity = interpolate(f, [SCENE_LEN, SCENE_LEN + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Vox logo spring entrance
  const logoSpring = spring({ frame: f, fps, config: { damping: 8, stiffness: 120 } });
  const logoY = interpolate(logoSpring, [0, 1], [-60, 0]);

  // CUTS split at f=12
  const splitSpring = spring({
    frame: Math.max(0, f - 12),
    fps,
    config: { damping: 20, stiffness: 150 },
  });
  const cuX = interpolate(splitSpring, [0, 1], [0, -140]);
  const tsX = interpolate(splitSpring, [0, 1], [0, 140]);

  // Red center line scaleY 0→1 during f=12~24
  const lineScale = interpolate(f, [12, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const words = ['HOW', 'VIDEO', 'CUTS', 'LOOK', 'SO', 'SMOOTH'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F0EFE9',
        opacity: outOpacity,
      }}
    >
      <GridOverlay />

      {/* Vox Logo — top 30% */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: `translate(-50%, calc(-50% + ${logoY}px))`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFE600',
            borderRadius: 8,
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 8,
            paddingBottom: 8,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              color: '#1A1A1A',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 28,
              fontFamily: 'Georgia, serif',
            }}
          >
            Vox
          </span>
        </div>
      </div>

      {/* CUTS text — center */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          zIndex: 5,
        }}
      >
        <span
          style={{
            fontSize: 160,
            fontWeight: 900,
            color: '#1A1A1A',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            lineHeight: 1,
            transform: `translateX(${cuX}px)`,
            display: 'inline-block',
          }}
        >
          CU
        </span>
        <span
          style={{
            fontSize: 160,
            fontWeight: 900,
            color: '#1A1A1A',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            lineHeight: 1,
            transform: `translateX(${tsX}px)`,
            display: 'inline-block',
          }}
        >
          TS
        </span>
      </div>

      {/* Red dashed center divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: `translateX(-2px) scaleY(${lineScale})`,
          transformOrigin: 'top center',
          width: 4,
          height: '100%',
          borderLeft: '4px dashed #CC1111',
          zIndex: 3,
        }}
      />

      {/* Typewriter words */}
      <div
        style={{
          position: 'absolute',
          top: 'calc(50% + 150px)',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        {words.map((word, i) => {
          const appear = 20 + i * 5;
          const wordOpacity = interpolate(f, [appear, appear + 4], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <span
              key={word}
              style={{
                color: '#00AACC',
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 3,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                opacity: wordOpacity,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
