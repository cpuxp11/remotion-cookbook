// ============================================================
// PIPOverlay.tsx — 전역 레이어 PIP 컴포넌트
// index.tsx의 TransitionSeries 바깥 AbsoluteFill에 배치됨
// useCurrentFrame() = 전체 컴포지션 전역 프레임 사용
// ============================================================
import React from 'react';
import {
  AbsoluteFill,
  Video,
  staticFile,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from 'remotion';
import { PIP, SCENE_FRAMES, TRANSITION_FRAMES } from '../theme';

// 씬별 전역 시작 프레임 계산
const S1_START = 0;
const S2_START = SCENE_FRAMES.intro - TRANSITION_FRAMES.s1s2;
const S3_START = S2_START + SCENE_FRAMES.definition - TRANSITION_FRAMES.s2s3;
const S4_START = S3_START + SCENE_FRAMES.danger1 - TRANSITION_FRAMES.s3s4;
// S5_START = S4_START + SCENE_FRAMES.danger2 - TRANSITION_FRAMES.s4s5

// 각 씬의 피크 모먼트 전역 프레임 (씬 내부 로컬 프레임 기준 변환)
const DANGER1_PEAK_GLOBAL = S3_START + 310; // DangerCase1Scene: PEAK_START=310
const DANGER2_PEAK_GLOBAL = S4_START + 320; // DangerCase2Scene: PEAK_START=320

export const PIPOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 등장: 전역 프레임 0부터 bouncy spring
  const entryScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  // opacity 페이드인
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 피크 모먼트에서 PIP 축소
  // Danger1 피크: 1.0 → 0.72 (20f에 걸쳐)
  const pipScaleDanger1 = interpolate(
    frame,
    [DANGER1_PEAK_GLOBAL, DANGER1_PEAK_GLOBAL + 20],
    [1.0, 0.72],
    { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }
  );

  // Danger2 피크: 1.0 → 0.65 (20f에 걸쳐)
  const pipScaleDanger2 = interpolate(
    frame,
    [DANGER2_PEAK_GLOBAL, DANGER2_PEAK_GLOBAL + 20],
    [1.0, 0.65],
    { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }
  );

  // 씬 구간별 scaleOverride 결정
  const isInDanger1 = frame >= S3_START && frame < S4_START;
  const isInDanger2 = frame >= S4_START;

  let scaleOverride = 1.0;
  if (isInDanger1) scaleOverride = pipScaleDanger1;
  else if (isInDanger2) scaleOverride = pipScaleDanger2;

  const finalScale = entryScale * scaleOverride;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: PIP.x,
          top: PIP.y,
          width: PIP.size,
          height: PIP.size,
          borderRadius: PIP.size / 2,
          overflow: 'hidden',
          border: PIP.border,
          boxShadow: PIP.shadow,
          opacity,
          transform: `scale(${finalScale})`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={staticFile('noonoji-pip.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          volume={0}
          loop
        />
      </div>
    </AbsoluteFill>
  );
};
