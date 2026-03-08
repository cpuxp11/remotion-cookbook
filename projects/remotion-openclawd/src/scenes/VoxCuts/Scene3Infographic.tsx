import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from 'remotion';
import { RedCaption } from './RedCaption';
import { CurveAnimation } from './CurveAnimation';

const SCENE_LEN = 192;

export const Scene3Infographic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame);

  // Crossfade in
  const inOpacity = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inScale = interpolate(f, [0, 12], [0.97, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Crossfade out (extended by 12f for Scene4 overlap)
  const outOpacity = interpolate(f, [SCENE_LEN, SCENE_LEN + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(inOpacity, outOpacity);
  const sceneScale = f < 12 ? inScale : 1;

  // Header fade in
  const headerOpacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  // Yellow circle: spring entrance at f=8
  const circleSpring = spring({
    frame: Math.max(0, f - 8),
    fps,
    config: { damping: 8 },
  });
  const circleScale = interpolate(circleSpring, [0, 1], [0, 1]);
  const rotDeg = (f * 3) % 360;
  const floatY = Math.sin(f * 0.06) * 14;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0A0A',
        opacity,
        transform: `scale(${sceneScale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 60,
          opacity: headerOpacity,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: 400,
            letterSpacing: 8,
            textTransform: 'uppercase',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          CUTTING THE CURVE
        </span>
      </div>

      {/* Floating yellow circle — top-right */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          right: 80,
          transform: `scale(${circleScale}) rotate(${rotDeg}deg) translateY(${floatY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            backgroundColor: '#FFE600',
          }}
        />
      </div>

      {/* CurveAnimation — top 55%, horizontally centered */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {/* startFrame=48: draw-on begins at local frame 48 */}
        <CurveAnimation startFrame={48} />
      </div>

      {/* RedCaption sequence — top 62%, centered */}
      <div
        style={{
          position: 'absolute',
          top: '62%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <RedCaption text="CUT BETWEEN" from={96} duration={40} />
        <RedCaption text="ITS VELOCITY." from={144} duration={40} />
        <RedCaption text="AND THAT'S IT." from={192} duration={40} />
      </div>
    </AbsoluteFill>
  );
};
