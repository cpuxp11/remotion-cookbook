import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, SPRING } from '../theme';

interface RobotIconProps {
  size?: number;
  delay?: number;
  fromScale?: number;
}

export const RobotIcon: React.FC<RobotIconProps> = ({
  size = 120,
  delay = 0,
  fromScale = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f = Math.max(0, frame - delay);
  const enter = spring({ frame: f, fps, config: SPRING.bouncy });
  const opacity = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  // Scale from fromScale → 1
  const scale = fromScale - (fromScale - 1) * enter;

  // Subtle float animation
  const floatY = interpolate(
    f % 120,
    [0, 60, 120],
    [0, -8, 0],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) translateY(${floatY}px)`,
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <line x1="60" y1="8" x2="60" y2="24" stroke={COLOR.accent} strokeWidth="4" strokeLinecap="round" />
        <circle cx="60" cy="6" r="5" fill={COLOR.accent} />

        {/* Head */}
        <rect x="20" y="24" width="80" height="56" rx="16" fill={COLOR.cardBg} stroke={COLOR.accent} strokeWidth="3" />

        {/* Eyes */}
        <circle cx="42" cy="48" r="10" fill={COLOR.accentDim} />
        <circle cx="78" cy="48" r="10" fill={COLOR.accentDim} />
        <circle cx="42" cy="48" r="5" fill={COLOR.accent} />
        <circle cx="78" cy="48" r="5" fill={COLOR.accent} />
        {/* Eye shine */}
        <circle cx="44" cy="46" r="2" fill="white" opacity="0.8" />
        <circle cx="80" cy="46" r="2" fill="white" opacity="0.8" />

        {/* Mouth */}
        <rect x="38" y="64" width="44" height="8" rx="4" fill={COLOR.accentDim} />
        <rect x="42" y="66" width="12" height="4" rx="2" fill={COLOR.accent} />
        <rect x="58" y="66" width="12" height="4" rx="2" fill={COLOR.accent} />
        <rect x="74" y="66" width="6" height="4" rx="2" fill={COLOR.accent} />

        {/* Body */}
        <rect x="24" y="84" width="72" height="30" rx="12" fill={COLOR.cardBg} stroke={COLOR.accent} strokeWidth="3" />

        {/* Body lights */}
        <circle cx="44" cy="99" r="6" fill={COLOR.accent} opacity="0.8" />
        <circle cx="60" cy="99" r="6" fill={COLOR.accentDim} />
        <circle cx="76" cy="99" r="6" fill={COLOR.accent} opacity="0.5" />

        {/* Arms */}
        <rect x="4" y="86" width="18" height="10" rx="5" fill={COLOR.cardBg} stroke={COLOR.accent} strokeWidth="2.5" />
        <rect x="98" y="86" width="18" height="10" rx="5" fill={COLOR.cardBg} stroke={COLOR.accent} strokeWidth="2.5" />

        {/* Glow */}
        <defs>
          <filter id="robot-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  );
};
