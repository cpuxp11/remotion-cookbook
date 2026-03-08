import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { SPR } from '../theme';

type CursorKeyframe = {
  frame: number;
  x: number;
  y: number;
};

type CursorProps = {
  keyframes: CursorKeyframe[];
  clickFrame?: number;
};

export const Cursor: React.FC<CursorProps> = ({ keyframes, clickFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (keyframes.length === 0) return null;

  // Find current segment
  let x = keyframes[0].x;
  let y = keyframes[0].y;

  for (let i = 0; i < keyframes.length - 1; i++) {
    const from = keyframes[i];
    const to = keyframes[i + 1];
    if (frame >= from.frame && frame <= to.frame) {
      const localFrame = frame - from.frame;
      const progress = spring({
        frame: localFrame,
        fps,
        config: { damping: 30 },
      });
      x = interpolate(progress, [0, 1], [from.x, to.x]);
      y = interpolate(progress, [0, 1], [from.y, to.y]);
      break;
    }
    if (frame > to.frame) {
      x = to.x;
      y = to.y;
    }
  }

  // Click animation
  let clickScale = 1;
  if (clickFrame !== undefined) {
    const cf = frame - clickFrame;
    if (cf >= 0 && cf < 20) {
      clickScale = interpolate(cf, [0, 4, 10, 18], [1, 1.03, 0.96, 1.0], {
        extrapolateRight: 'clamp',
      });
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${clickScale})`,
        transformOrigin: 'top left',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      {/* macOS arrow cursor via CSS border trick */}
      <div
        style={{
          width: 0,
          height: 0,
          borderStyle: 'solid',
          borderWidth: '0 14px 24px 0',
          borderColor: 'transparent #000000 transparent transparent',
          filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.4))',
        }}
      />
      <div
        style={{
          width: 0,
          height: 0,
          borderStyle: 'solid',
          borderWidth: '0 11px 20px 0',
          borderColor: 'transparent #FFFFFF transparent transparent',
          position: 'absolute',
          top: 2,
          left: 2,
        }}
      />
    </div>
  );
};
