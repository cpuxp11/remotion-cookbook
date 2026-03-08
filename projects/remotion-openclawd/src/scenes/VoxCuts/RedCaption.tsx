import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface RedCaptionProps {
  text: string;
  from: number;       // 등장 시작 frame
  duration?: number;  // 기본 50프레임 유지
}

/**
 * Vox 스타일 빨간 pill 자막 컴포넌트.
 * - 등장: spring scale 0 → 1 (damping:12, stiffness:180)
 * - 퇴장: duration 이후 opacity 0 (0.3초 = ~7프레임 @ 24fps)
 */
export const RedCaption: React.FC<RedCaptionProps> = ({
  text,
  from,
  duration = 50,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 이 자막이 보여야 하는 구간이 아니면 아무것도 렌더링하지 않음
  const exitFrame = from + duration;
  if (frame < from || frame > exitFrame + 8) {
    return null;
  }

  // 등장 애니메이션: scale 0 → 1
  const entryProgress = spring({
    frame: frame - from,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const scale = interpolate(entryProgress, [0, 1], [0, 1]);

  // 퇴장 애니메이션: opacity 1 → 0 (약 7프레임)
  const exitOpacity = interpolate(
    frame,
    [exitFrame, exitFrame + 7],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#CC1111',
        borderRadius: 999,
        paddingLeft: 40,
        paddingRight: 40,
        paddingTop: 16,
        paddingBottom: 16,
        transform: `scale(${scale})`,
        opacity: exitOpacity,
        transformOrigin: 'center center',
      }}
    >
      <span
        style={{
          color: '#FFFFFF',
          fontWeight: 900,
          fontSize: 38,
          textTransform: 'uppercase',
          letterSpacing: 2,
          fontFamily: 'sans-serif',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
    </div>
  );
};
