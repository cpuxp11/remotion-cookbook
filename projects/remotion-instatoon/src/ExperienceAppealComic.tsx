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
import detectionData from "../public/detected_bubbles_experience_appeal/detection_summary.json";
import timingDataImport from "../public/audio_experience_appeal/timing.json";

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
  detected_text?: string;
  confidence?: number;
  display_only?: boolean;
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

// 스킵할 패널 (제외)
const SKIP_PANELS = [];
// 정적 패널 (애니메이션 없음)
const STATIC_PANELS = ['_001'];

// 레이어 이름으로 타이밍 매칭 (부분 일치)
function findTimingByName(
  panelTiming: PanelTiming | undefined,
  layerName: string
): BubbleTiming | undefined {
  if (!panelTiming) return undefined;

  const normalizedName = layerName.replace(/\s+/g, "");
  return panelTiming.bubbles.find((b) => {
    const normalizedText = b.text.replace(/\s+/g, "");
    return (
      normalizedName.includes(normalizedText) ||
      normalizedText.includes(normalizedName)
    );
  });
}

// 정적 패널 체크
const isStaticPanel = (panelName: string) =>
  STATIC_PANELS.some((s) => panelName.includes(s));

// 개별 말풍선 컴포넌트
const SpeechBubble: React.FC<{
  layer: ExtractedLayer;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
  audioFile?: string;
  displayOnly?: boolean;
}> = ({ layer, panelFolder, originalWidth, originalHeight, audioFile, displayOnly }) => {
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
      {/* TTS 오디오 (displayOnly가 아닐 때만) */}
      {audioFile && !displayOnly && (
        <Audio src={staticFile(`audio_experience_appeal/${audioFile}`)} volume={1} />
      )}

      {/* 말풍선 이미지 */}
      <Img
        src={staticFile(`detected_bubbles_experience_appeal/${safePanelFolder}/${layer.filename}`)}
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
  isStatic?: boolean;
}> = ({ panelData, panelTiming, isStatic }) => {
  // 정적 패널은 배경만 표시
  if (isStatic) {
    const safePanelFolder = panelData.panel.replace(/ /g, "_");
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Img
          src={staticFile(
            `psd_layers_experience_appeal/${safePanelFolder}/background_no_bubbles.png`
          )}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </AbsoluteFill>
    );
  }

  // Y 좌표로 정렬
  const sortedLayers = [...panelData.extracted_layers].sort((a, b) => a.y - b.y);

  // 각 말풍선의 시작 프레임 계산
  let cumulativeFrame = 0;
  const layerTimings = sortedLayers.map((layer) => {
    const displayOnly = layer.display_only;
    const timing = displayOnly ? undefined : findTimingByName(panelTiming, layer.name);
    const duration = timing?.duration_frames || DEFAULT_BUBBLE_DURATION;
    const startFrame = cumulativeFrame;
    cumulativeFrame += duration + BUBBLE_PADDING;
    return { layer, timing, startFrame, duration, displayOnly };
  });

  const safePanelFolder = panelData.panel.replace(/ /g, "_");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 배경 */}
      <Img
        src={staticFile(
          `psd_layers_experience_appeal/${safePanelFolder}/background_no_bubbles.png`
        )}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />

      {/* 말풍선 순차 팝업 (TTS 타이밍 기반) */}
      {layerTimings.map(({ layer, timing, startFrame, duration, displayOnly }) => (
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
            displayOnly={displayOnly}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// 전체 컴포지션
export const ExperienceAppealComic: React.FC = () => {
  // 스킵 패널 제외
  const panels = (detectionData.panels as DetectedPanel[]).filter(
    (p) => !SKIP_PANELS.some((skip) => p.panel.includes(skip))
  );

  // 각 패널의 타이밍 정보 가져오기
  const getPanelTiming = (panelName: string): PanelTiming | undefined => {
    return timingData?.panels.find((p) => p.panel === panelName);
  };

  // 패널별 총 재생시간 계산
  const calculatePanelDuration = (panel: DetectedPanel): number => {
    if (isStaticPanel(panel.panel)) {
      return 90; // 정적 패널은 3초
    }

    const timing = getPanelTiming(panel.panel);
    const layers = panel.extracted_layers;

    if (layers.length === 0) return 45;

    let totalDuration = 0;
    for (const layer of layers) {
      const displayOnly = layer.display_only;
      if (displayOnly) {
        totalDuration += DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING;
      } else {
        const t = findTimingByName(timing, layer.name);
        totalDuration += (t?.duration_frames || DEFAULT_BUBBLE_DURATION) + BUBBLE_PADDING;
      }
    }
    return totalDuration + PANEL_TRANSITION;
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
            <AnimatedPanel
              panelData={panel}
              panelTiming={panelTiming}
              isStatic={isStaticPanel(panel.panel)}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// 총 프레임 수 계산 함수
export function calculateExperienceAppealFrames(): number {
  const panels = (detectionData.panels as DetectedPanel[]).filter(
    (p) => !SKIP_PANELS.some((skip) => p.panel.includes(skip))
  );

  return panels.reduce((total, panel) => {
    if (isStaticPanel(panel.panel)) {
      return total + 90;
    }

    const timing = timingData?.panels.find((p) => p.panel === panel.panel);
    const layers = panel.extracted_layers;

    if (layers.length === 0) return total + 45;

    let panelDuration = 0;
    for (const layer of layers) {
      const displayOnly = layer.display_only;
      if (displayOnly) {
        panelDuration += DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING;
      } else {
        const t = timing?.bubbles.find((b) => {
          const normalizedName = layer.name.replace(/\s+/g, "");
          const normalizedText = b.text.replace(/\s+/g, "");
          return (
            normalizedName.includes(normalizedText) ||
            normalizedText.includes(normalizedName)
          );
        });
        panelDuration += (t?.duration_frames || DEFAULT_BUBBLE_DURATION) + BUBBLE_PADDING;
      }
    }
    return total + panelDuration + PANEL_TRANSITION;
  }, 0);
}
