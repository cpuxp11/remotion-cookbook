import {
  AbsoluteFill,
  Img,
  Sequence,
  Audio,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  staticFile,
} from "remotion";
import panelsData from "../public/psd_layers_gongsi/panels_summary.json";
import timingDataImport from "../public/audio_gongsi/timing.json";

// TTS 타이밍 데이터
const timingData: TimingData = timingDataImport as TimingData;

// 타입 정의
interface Bubble {
  id: number;
  name: string;
  filename: string;
  x: number;
  y: number;
  width: number;
  height: number;
  is_thumbnail?: boolean;
}

interface PanelData {
  panel: string;
  width: number;
  height: number;
  bubbles: Bubble[];
  bubble_count: number;
}

interface BubbleTiming {
  id: number;
  text: string;
  audio_file: string;
  duration_seconds: number;
  duration_frames: number;
}

interface PanelTiming {
  panel: string;
  bubbles: BubbleTiming[];
}

interface TimingData {
  panels: PanelTiming[];
}

// 설정
const DEFAULT_BUBBLE_DURATION = 60;
const BUBBLE_PADDING = 20;
const PANEL_TRANSITION = 15;

// 제외할 레이어
const EXCLUDED_PATTERNS = [
  "@noon.oji",
  "3년간 취준생 그게 제 직업",
  "썸네일",
  "털",
  "썩",
  "면접덜덜",
  "쓰러진눈오지",
  "다음화에 계속",
  "*실제",
  "합격",  // 짧은 라벨
  "조금만 더",  // 짧은 말풍선
  "공시 재도전",
  "공시 포기",
];

function isExcluded(name: string): boolean {
  if (name.length < 8) return true;
  return EXCLUDED_PATTERNS.some((pattern) => name.includes(pattern));
}

// 개별 말풍선 컴포넌트
const SpeechBubble: React.FC<{
  bubble: Bubble;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
  audioFile?: string;
}> = ({ bubble, panelFolder, originalWidth, originalHeight, audioFile }) => {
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

  return (
    <>
      {/* TTS 오디오 */}
      {audioFile && (
        <Audio src={staticFile(`audio_gongsi/${audioFile}`)} volume={1} />
      )}

      {/* 말풍선 이미지 */}
      <Img
        src={staticFile(`psd_layers_gongsi/${panelFolder}/${bubble.filename}`)}
        style={{
          position: "absolute",
          left: bubbleX,
          top: bubbleY,
          width: bubbleWidth,
          height: bubbleHeight,
          opacity,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          filter: `drop-shadow(2px 4px 6px rgba(0,0,0,0.2))`,
        }}
      />
    </>
  );
};

// 패널 컴포넌트
const AnimatedPanel: React.FC<{
  panelData: PanelData;
  panelTiming?: PanelTiming;
}> = ({ panelData, panelTiming }) => {
  // 실제 대화 말풍선만 필터링
  const dialogueBubbles = panelData.bubbles
    .filter((b) => !isExcluded(b.name))
    .sort((a, b) => a.y - b.y);

  // 타이밍 정보 매핑
  const getBubbleTiming = (bubbleId: number): BubbleTiming | undefined => {
    return panelTiming?.bubbles.find((t) => t.id === bubbleId);
  };

  // 각 말풍선의 시작 프레임 계산
  let cumulativeFrame = 0;
  const bubbleTimings = dialogueBubbles.map((bubble) => {
    const timing = getBubbleTiming(bubble.id);
    const duration = timing?.duration_frames || DEFAULT_BUBBLE_DURATION;
    const startFrame = cumulativeFrame;
    cumulativeFrame += duration + BUBBLE_PADDING;
    return { bubble, timing, startFrame, duration };
  });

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
          `psd_layers_gongsi/${panelData.panel}/background_no_bubbles.png`
        )}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />

      {/* 말풍선 순차 팝업 (TTS 타이밍 기반) */}
      {bubbleTimings.map(({ bubble, timing, startFrame, duration }) => (
        <Sequence
          key={bubble.id}
          from={startFrame}
          durationInFrames={duration + BUBBLE_PADDING}
        >
          <SpeechBubble
            bubble={bubble}
            panelFolder={panelData.panel}
            originalWidth={panelData.width}
            originalHeight={panelData.height}
            audioFile={timing?.audio_file}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// 전체 컴포지션
export const GongsiComic: React.FC = () => {
  const panels = panelsData.panels as PanelData[];

  // 각 패널의 타이밍 정보 가져오기
  const getPanelTiming = (panelName: string): PanelTiming | undefined => {
    return timingData?.panels.find((p) => p.panel === panelName);
  };

  // 패널별 총 재생시간 계산
  const calculatePanelDuration = (panel: PanelData): number => {
    const timing = getPanelTiming(panel.panel);
    const dialogueBubbles = panel.bubbles.filter((b) => !isExcluded(b.name));

    if (timing && timing.bubbles.length > 0) {
      const totalDuration = timing.bubbles.reduce(
        (sum, b) => sum + b.duration_frames + BUBBLE_PADDING,
        0
      );
      return totalDuration + PANEL_TRANSITION;
    } else {
      return dialogueBubbles.length > 0
        ? dialogueBubbles.length * (DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING)
        : 45;
    }
  };

  // 누적 시작 프레임 계산
  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {panels.map((panel) => {
        const startFrame = cumulativeFrame;
        const duration = calculatePanelDuration(panel);
        const panelTiming = getPanelTiming(panel.panel);
        cumulativeFrame += duration;

        return (
          <Sequence
            key={panel.panel}
            from={startFrame}
            durationInFrames={duration}
          >
            <AnimatedPanel panelData={panel} panelTiming={panelTiming} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// 총 프레임 수 계산 함수
export function calculateGongsiComicFrames(): number {
  const panels = panelsData.panels as PanelData[];

  return panels.reduce((total, panel) => {
    const timing = timingData?.panels.find((p) => p.panel === panel.panel);
    const dialogueBubbles = panel.bubbles.filter((b) => !isExcluded(b.name));

    if (timing && timing.bubbles.length > 0) {
      const duration = timing.bubbles.reduce(
        (sum, b) => sum + b.duration_frames + BUBBLE_PADDING,
        0
      );
      return total + duration + PANEL_TRANSITION;
    } else {
      return (
        total +
        (dialogueBubbles.length > 0
          ? dialogueBubbles.length * (DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING)
          : 45)
      );
    }
  }, 0);
}
