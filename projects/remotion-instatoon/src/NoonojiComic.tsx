import React from 'react';
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// 메타데이터 타입
interface PanelMetadata {
  panel: string;
  width: number;
  height: number;
  bubbles: Array<{
    id: number;
    name: string;
    filename: string;
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
}

// 패널 데이터 - 13.3년간 취준생_공시 포기를 못한 이유 (10개 페이지)
const PANELS: PanelMetadata[] = [
  { panel: 'page0001', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0002', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0003', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0004', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0005', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0006', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0007', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0009', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0011', width: 1920, height: 2400, bubbles: [] },
  { panel: 'page0012', width: 1920, height: 2400, bubbles: [] },
];

// 단일 패널 컴포넌트
const ComicPanel: React.FC<{
  panelName: string;
  showFull?: boolean;
}> = ({ panelName, showFull = false }) => {
  const frame = useCurrentFrame();

  // 페이드 인 효과
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 배경 → 전체 이미지 트랜지션
  const fullOpacity = showFull
    ? interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* 배경 (말풍선 없음) */}
      <Img
        src={staticFile(`panels/${panelName}/background.png`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          opacity,
        }}
      />

      {/* 전체 이미지 (말풍선 포함) - 오버레이 */}
      {showFull && (
        <Img
          src={staticFile(`panels/${panelName}/full.png`)}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: fullOpacity,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// 전체 에피소드 컴포지션
export const NoonojiComic: React.FC = () => {
  const PANEL_DURATION = 90; // 3초 @ 30fps

  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a1a' }}>
      {PANELS.map((panel, index) => (
        <Sequence
          key={panel.panel}
          from={index * PANEL_DURATION}
          durationInFrames={PANEL_DURATION}
        >
          <ComicPanel panelName={panel.panel} showFull={true} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// 단일 패널 테스트용
export const NoonojiPanel: React.FC<{ panel?: string }> = ({
  panel = 'page0001',
}) => {
  return <ComicPanel panelName={panel} showFull={true} />;
};
