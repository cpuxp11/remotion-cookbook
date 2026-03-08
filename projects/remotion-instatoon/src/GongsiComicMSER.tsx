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
import detectionData from "../public/detected_bubbles_gongsi/detection_summary.json";
import timingDataImport from "../public/audio_gongsi/timing.json";

// TTS 타이밍 데이터
const timingData: TimingData = timingDataImport as TimingData;

// 타입 정의
interface ExtractedLayer {
  id: number;
  name: string;
  filename: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface DetectedPanel {
  panel: string;
  width: number;
  height: number;
  detected_regions: number;
  extracted_layers: ExtractedLayer[];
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

// 제외할 레이어 패턴
const EXCLUDED_PATTERNS = [
  "면접덜덜",
  "털",
  "썩",
  "합격",
  "조금만 더",
  "공시 재도전",
  "공시 포기",
  "다음화에 계속",
];

function isExcluded(name: string): boolean {
  if (name.length < 8) return true;
  return EXCLUDED_PATTERNS.some((pattern) => name.includes(pattern));
}

// 레이어 이름으로 타이밍 매칭 (부분 일치)
function findTimingByName(
  panelTiming: PanelTiming | undefined,
  layerName: string
): BubbleTiming | undefined {
  if (!panelTiming) return undefined;

  // 정확한 텍스트 매칭 (공백 무시)
  const normalizedName = layerName.replace(/\s+/g, "");
  return panelTiming.bubbles.find((b) => {
    const normalizedText = b.text.replace(/\s+/g, "");
    return (
      normalizedName.includes(normalizedText) ||
      normalizedText.includes(normalizedName)
    );
  });
}

// 개별 말풍선 컴포넌트
const SpeechBubble: React.FC<{
  layer: ExtractedLayer;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
  audioFile?: string;
}> = ({ layer, panelFolder, originalWidth, originalHeight, audioFile }) => {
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
  const bubbleX = offsetX + layer.x * scaleFactor;
  const bubbleY = offsetY + layer.y * scaleFactor;
  const bubbleWidth = layer.width * scaleFactor;
  const bubbleHeight = layer.height * scaleFactor;

  // 폴더명 정리 (공백 -> _)
  const safePanelFolder = panelFolder.replace(/ /g, "_");

  return (
    <>
      {/* TTS 오디오 */}
      {audioFile && (
        <Audio src={staticFile(`audio_gongsi/${audioFile}`)} volume={1} />
      )}

      {/* 말풍선 이미지 */}
      <Img
        src={staticFile(`detected_bubbles_gongsi/${safePanelFolder}/${layer.filename}`)}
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
  panelData: DetectedPanel;
  panelTiming?: PanelTiming;
}> = ({ panelData, panelTiming }) => {
  // 실제 대화 말풍선만 필터링 & Y 좌표 정렬
  const dialogueLayers = panelData.extracted_layers
    .filter((l) => !isExcluded(l.name))
    .sort((a, b) => a.y - b.y);

  // 각 말풍선의 시작 프레임 계산
  let cumulativeFrame = 0;
  const layerTimings = dialogueLayers.map((layer) => {
    const timing = findTimingByName(panelTiming, layer.name);
    const duration = timing?.duration_frames || DEFAULT_BUBBLE_DURATION;
    const startFrame = cumulativeFrame;
    cumulativeFrame += duration + BUBBLE_PADDING;
    return { layer, timing, startFrame, duration };
  });

  // 폴더명 정리
  const safePanelFolder = panelData.panel.replace(/ /g, "_");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 배경 (psd_layers_gongsi의 원본 배경 사용) */}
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
      {layerTimings.map(({ layer, timing, startFrame, duration }) => (
        <Sequence
          key={`${layer.id}-${layer.name}`}
          from={startFrame}
          durationInFrames={duration + BUBBLE_PADDING}
        >
          <SpeechBubble
            layer={layer}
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
export const GongsiComicMSER: React.FC = () => {
  const panels = detectionData.panels as DetectedPanel[];

  // 각 패널의 타이밍 정보 가져오기
  const getPanelTiming = (panelName: string): PanelTiming | undefined => {
    return timingData?.panels.find((p) => p.panel === panelName);
  };

  // 패널별 총 재생시간 계산
  const calculatePanelDuration = (panel: DetectedPanel): number => {
    const timing = getPanelTiming(panel.panel);
    const dialogueLayers = panel.extracted_layers.filter(
      (l) => !isExcluded(l.name)
    );

    if (timing && timing.bubbles.length > 0) {
      // 실제 매칭된 타이밍 기준
      let matchedDuration = 0;
      for (const layer of dialogueLayers) {
        const t = findTimingByName(timing, layer.name);
        matchedDuration += (t?.duration_frames || DEFAULT_BUBBLE_DURATION) + BUBBLE_PADDING;
      }
      return matchedDuration > 0 ? matchedDuration + PANEL_TRANSITION : 45;
    } else {
      return dialogueLayers.length > 0
        ? dialogueLayers.length * (DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING)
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
export function calculateGongsiMSERFrames(): number {
  const panels = detectionData.panels as DetectedPanel[];

  return panels.reduce((total, panel) => {
    const timing = timingData?.panels.find((p) => p.panel === panel.panel);
    const dialogueLayers = panel.extracted_layers.filter(
      (l) => !isExcluded(l.name)
    );

    if (timing && timing.bubbles.length > 0) {
      let matchedDuration = 0;
      for (const layer of dialogueLayers) {
        const t = timing.bubbles.find((b) => {
          const normalizedName = layer.name.replace(/\s+/g, "");
          const normalizedText = b.text.replace(/\s+/g, "");
          return (
            normalizedName.includes(normalizedText) ||
            normalizedText.includes(normalizedName)
          );
        });
        matchedDuration += (t?.duration_frames || DEFAULT_BUBBLE_DURATION) + BUBBLE_PADDING;
      }
      return total + (matchedDuration > 0 ? matchedDuration + PANEL_TRANSITION : 45);
    } else {
      return (
        total +
        (dialogueLayers.length > 0
          ? dialogueLayers.length * (DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING)
          : 45)
      );
    }
  }, 0);
}
