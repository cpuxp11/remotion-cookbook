import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface SpringFadeProps {
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  translateY?: number;
  damping?: number;
  stiffness?: number;
}

export const SpringFade: React.FC<SpringFadeProps> = ({
  delay = 0,
  children,
  style,
  translateY = 20,
  damping = 20,
  stiffness = 200,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping, stiffness },
  });

  const opacity = interpolate(s, [0, 1], [0, 1]);
  const y = interpolate(s, [0, 1], [translateY, 0]);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
