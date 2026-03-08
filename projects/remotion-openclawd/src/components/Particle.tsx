import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../constants';

interface ParticleProps {
  index: number;
  cx: number;
  cy: number;
  radius?: number;
  size?: number;
  speed?: number;
  color?: string;
}

export const Particle: React.FC<ParticleProps> = ({
  index,
  cx,
  cy,
  radius = 120,
  size = 4,
  speed = 0.03,
  color = COLORS.amber,
}) => {
  const frame = useCurrentFrame();
  const angle = frame * speed + index * ((Math.PI * 2) / 12);
  const x = cx + Math.cos(angle) * radius + Math.sin(frame * 0.02 + index) * 10;
  const y = cy + Math.sin(angle) * radius + Math.cos(frame * 0.015 + index) * 10;
  const opacity = 0.3 + Math.sin(frame * 0.1 + index * 1.5) * 0.3;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: color,
        opacity,
        boxShadow: `0 0 ${size * 2}px ${color}`,
      }}
    />
  );
};
