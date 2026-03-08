import React from 'react';
import { useCurrentFrame, interpolate, AbsoluteFill } from 'remotion';
import { RedCaption } from './RedCaption';

export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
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
  const sceneOpacity = inOpacity;
  const sceneScale = f < 12 ? inScale : 1;

  // Vox logo fade in at f=20
  const logoOpacity = interpolate(f, [20, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fade to black at f=36~47
  const fadeToBlack = interpolate(f, [36, 47], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0A0A',
        opacity: sceneOpacity,
        transform: `scale(${sceneScale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Final caption — centered */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <RedCaption text="AND THAT'S IT." from={0} duration={30} />
      </div>

      {/* Vox logo — bottom 15% */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: logoOpacity,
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

      {/* Fade-to-black overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: '#000000',
          opacity: fadeToBlack,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
