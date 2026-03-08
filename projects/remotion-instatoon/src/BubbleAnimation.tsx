import {
  AbsoluteFill,
  Img,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  staticFile,
} from "remotion";
import panelsData from "../public/psd_layers/panels_summary.json";

// 타입 정의
interface Bubble {
  id: number;
  name: string;
  filename: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface PanelData {
  panel: string;
  source: string;
  width: number;
  height: number;
  bubbles: Bubble[];
  bubble_count: number;
}

// 설정
const BUBBLE_DURATION = 60; // 각 말풍선당 2초 (30fps 기준)
const BUBBLE_OVERLAP = 30; // 말풍선 간 겹침 (다음 말풍선이 1초 후 시작)

// 제외할 레이어 (워터마크, 시리즈 제목 등)
const EXCLUDED_BUBBLES = [
  "대사", // 전체 대사 레이어 (개별 말풍선만 사용)
  "@noon.oji", // 워터마크
  "3년간 취준생", // 시리즈 제목
];

// 실제 대화 말풍선만 필터링
function getDialogueBubbles(bubbles: Bubble[]): Bubble[] {
  return bubbles.filter((bubble) => {
    const name = bubble.name;
    return !EXCLUDED_BUBBLES.some((excluded) => name.includes(excluded));
  });
}

// 개별 말풍선 컴포넌트
const SpeechBubble: React.FC<{
  bubble: Bubble;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
}> = ({ bubble, panelFolder, originalWidth, originalHeight }) => {
  const frame = useCurrentFrame();
  const { fps, width: videoWidth, height: videoHeight } = useVideoConfig();

  // 스프링 팝업 효과
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 200,
      mass: 0.5,
    },
    from: 0,
    to: 1,
  });

  // 페이드 인
  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 원본 이미지 대비 비디오 크기 비율 계산
  const scaleX = videoWidth / originalWidth;
  const scaleY = videoHeight / originalHeight;
  const scaleFactor = Math.min(scaleX, scaleY);

  // 중앙 정렬을 위한 오프셋
  const offsetX = (videoWidth - originalWidth * scaleFactor) / 2;
  const offsetY = (videoHeight - originalHeight * scaleFactor) / 2;

  // 말풍선 위치/크기 변환
  const bubbleX = offsetX + bubble.x * scaleFactor;
  const bubbleY = offsetY + bubble.y * scaleFactor;
  const bubbleWidth = bubble.width * scaleFactor;
  const bubbleHeight = bubble.height * scaleFactor;

  // 트랜스폼 원점 (중앙에서 스케일)
  const centerX = bubbleX + bubbleWidth / 2;
  const centerY = bubbleY + bubbleHeight / 2;

  return (
    <Img
      src={staticFile(`psd_layers/${panelFolder}/${bubble.filename}`)}
      style={{
        position: "absolute",
        left: bubbleX,
        top: bubbleY,
        width: bubbleWidth,
        height: bubbleHeight,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        // 살짝 그림자 효과
        filter: `drop-shadow(2px 4px 6px rgba(0,0,0,0.2))`,
      }}
    />
  );
};

// 패널 컴포넌트 (배경 + 순차적 말풍선)
const AnimatedPanel: React.FC<{ panelData: PanelData }> = ({ panelData }) => {
  const dialogueBubbles = getDialogueBubbles(panelData.bubbles);

  // 말풍선을 Y 좌표 기준 정렬 (위에서 아래로)
  const sortedBubbles = [...dialogueBubbles].sort((a, b) => a.y - b.y);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 배경 (말풍선 없는 버전) */}
      <Img
        src={staticFile(
          `psd_layers/${panelData.panel}/background_no_bubbles.png`
        )}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />

      {/* 말풍선 순차 팝업 */}
      {sortedBubbles.map((bubble, index) => {
        const startFrame = index * BUBBLE_OVERLAP;
        return (
          <Sequence
            key={bubble.id}
            from={startFrame}
            durationInFrames={BUBBLE_DURATION}
          >
            <SpeechBubble
              bubble={bubble}
              panelFolder={panelData.panel}
              originalWidth={panelData.width}
              originalHeight={panelData.height}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// 전체 컴포지션
export const BubbleAnimationComposition: React.FC = () => {
  const panels = panelsData.panels as PanelData[];

  // 각 패널의 지속 시간 계산
  const panelDurations = panels.map((panel) => {
    const dialogueBubbles = getDialogueBubbles(panel.bubbles);
    const bubbleCount = dialogueBubbles.length;
    // 마지막 말풍선이 나타난 후 2초간 유지
    return bubbleCount > 0
      ? (bubbleCount - 1) * BUBBLE_OVERLAP + BUBBLE_DURATION
      : 90; // 기본 3초
  });

  // 누적 시작 프레임 계산
  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {panels.map((panel, index) => {
        const startFrame = cumulativeFrame;
        const duration = panelDurations[index];
        cumulativeFrame += duration;

        return (
          <Sequence
            key={panel.panel}
            from={startFrame}
            durationInFrames={duration}
          >
            <AnimatedPanel panelData={panel} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// 총 프레임 수 계산 함수 (Root.tsx에서 사용)
export function calculateTotalFrames(): number {
  const panels = panelsData.panels as PanelData[];
  return panels.reduce((total, panel) => {
    const dialogueBubbles = getDialogueBubbles(panel.bubbles);
    const bubbleCount = dialogueBubbles.length;
    const duration =
      bubbleCount > 0
        ? (bubbleCount - 1) * BUBBLE_OVERLAP + BUBBLE_DURATION
        : 90;
    return total + duration;
  }, 0);
}
