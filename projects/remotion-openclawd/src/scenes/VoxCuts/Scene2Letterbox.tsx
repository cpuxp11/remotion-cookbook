import React from 'react';
import { useCurrentFrame, interpolate, AbsoluteFill } from 'remotion';

const SCENE_LEN = 48;

export const Scene2Letterbox: React.FC = () => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame);

  // Crossfade in: first 12 local frames
  const inOpacity = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inScale = interpolate(f, [0, 12], [0.97, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Crossfade out: last 12 local frames
  const outOpacity = interpolate(f, [SCENE_LEN, SCENE_LEN + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(inOpacity, outOpacity);
  const scale = f < 12 ? inScale : 1;

  // Ken Burns effect on clip placeholder
  const kbScale = interpolate(f, [0, SCENE_LEN], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });
  const kbX = interpolate(f, [0, SCENE_LEN], [0, 20], {
    extrapolateRight: 'clamp',
  });

  // Text fade-ins
  const topOpacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const bottomOpacity = interpolate(f, [8, 16], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0A0A',
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Top bar (0–570px) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 570,
          backgroundColor: '#0A0A0A',
          display: 'flex',
          alignItems: 'flex-end',
          paddingLeft: 60,
          paddingBottom: 40,
          opacity: topOpacity,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 900,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            textTransform: 'uppercase',
          }}
        >
          THEY USE THIS
        </span>
      </div>

      {/* Middle clip (570–1350px) with Ken Burns */}
      <div
        style={{
          position: 'absolute',
          top: 570,
          left: 0,
          right: 0,
          height: 780,
          backgroundColor: '#1C1C1C',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${kbScale}) translateX(${kbX}px)`,
            transformOrigin: 'center center',
            backgroundImage:
              'repeating-linear-gradient(45deg, #222 0, #222 1px, #1C1C1C 0, #1C1C1C 50%)',
            backgroundSize: '20px 20px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              color: 'rgba(255,255,255,0.12)',
              fontSize: 18,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: 6,
              textTransform: 'uppercase',
            }}
          >
            VIDEO CLIP
          </span>
        </div>
      </div>

      {/* Bottom bar (1350–1920px) */}
      <div
        style={{
          position: 'absolute',
          top: 1350,
          left: 0,
          right: 0,
          height: 570,
          backgroundColor: '#0A0A0A',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          paddingRight: 60,
          paddingTop: 40,
          opacity: bottomOpacity,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 900,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            textTransform: 'uppercase',
          }}
        >
          ONE TRICK
        </span>
      </div>
    </AbsoluteFill>
  );
};
