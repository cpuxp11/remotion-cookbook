import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface BackgroundProps {
  fromColor: string;
  toColor: string;
  crossfadeFrames?: number;
}

export const Background: React.FC<BackgroundProps> = ({
  fromColor,
  toColor,
  crossfadeFrames = 30,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, crossfadeFrames], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  // Parse hex to rgb for interpolation
  const parseHex = (hex: string): [number, number, number] => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
  };

  const from = parseHex(fromColor);
  const to   = parseHex(toColor);
  const r = Math.round(from[0] + (to[0] - from[0]) * progress);
  const g = Math.round(from[1] + (to[1] - from[1]) * progress);
  const b = Math.round(from[2] + (to[2] - from[2]) * progress);
  const bgColor = `rgb(${r},${g},${b})`;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      {/* SVG noise texture */}
      <AbsoluteFill style={{ opacity: 0.03, pointerEvents: 'none' }}>
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          <filter id="noise-bg">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#noise-bg)"
            opacity="1"
          />
        </svg>
      </AbsoluteFill>

      {/* Radial vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
