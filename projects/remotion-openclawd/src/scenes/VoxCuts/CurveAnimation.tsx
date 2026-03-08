import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface CurveAnimationProps {
  /** Local frame at which draw-on begins */
  startFrame: number;
}

const PATH_D =
  'M 80,220 C 180,220 260,60 320,60 C 380,60 460,220 560,220';
const TOTAL_LEN = 500;

export const CurveAnimation: React.FC<CurveAnimationProps> = ({
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame);

  // Draw-on: dashOffset totalLen → 0
  const dashOffset = interpolate(
    f,
    [startFrame, startFrame + 48],
    [TOTAL_LEN, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Tracking dot: moves along path after draw-on
  const t = interpolate(
    f,
    [startFrame + 48, startFrame + 96],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const px = interpolate(t, [0, 0.5, 1], [80, 320, 560]);
  const py = interpolate(t, [0, 0.5, 1], [220, 60, 220]);
  const showDot = f >= startFrame + 48;

  // CLIP labels appear at startFrame+12, fade in over 8 frames
  const labelOpacity = interpolate(
    f,
    [startFrame + 12, startFrame + 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <svg
      width={800}
      height={280}
      viewBox="0 0 800 280"
      style={{ overflow: 'visible' }}
    >
      {/* Speed curve */}
      <path
        d={PATH_D}
        fill="none"
        stroke="#00CCDD"
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={TOTAL_LEN}
        strokeDashoffset={dashOffset}
      />

      {/* Tracking dot */}
      {showDot && <circle cx={px} cy={py} r={8} fill="#888888" />}

      {/* CLIP 1 label — left end (x=60, y=250) */}
      <g opacity={labelOpacity}>
        <rect x={20} y={237} width={80} height={26} rx={13} fill="#5555AA" />
        <text
          x={60}
          y={255}
          textAnchor="middle"
          fill="white"
          fontSize={13}
          fontWeight={700}
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          CLIP 1
        </text>
      </g>

      {/* CLIP 2 label — right end (x=540, y=250) */}
      <g opacity={labelOpacity}>
        <rect x={500} y={237} width={80} height={26} rx={13} fill="#5555AA" />
        <text
          x={540}
          y={255}
          textAnchor="middle"
          fill="white"
          fontSize={13}
          fontWeight={700}
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          CLIP 2
        </text>
      </g>
    </svg>
  );
};
