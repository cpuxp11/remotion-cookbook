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

// 이미지용 (detected_bubbles)
import detectionData from "../public/detected_bubbles_14_chwijunsaeng/detection_summary.json";
// 오디오용 (text_layers)
import timingData from "../public/audio_14_chwijunsaeng/timing.json";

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
  extracted_layers: ExtractedLayer[];
}

interface BubbleTiming {
  id: number;
  text: string;
  audio_file: string;
  duration_frames: number;
}

interface PanelTiming {
  panel: string;
  bubbles: BubbleTiming[];
}

// 설정
const BUBBLE_PADDING = 15;
const PANEL_TRANSITION = 10;
const STATIC_PANEL_DURATION = 45;

// 패널 번호 추출 (_001 -> 001)
const extractPanelNumber = (panelName: string): string => {
  const match = panelName.match(/_(\d{3})$/);
  return match ? match[1] : panelName;
};

// 텍스트 정규화 (비교용)
const normalizeText = (text: string): string => {
  return text.replace(/\s+/g, "").replace(/[^\w가-힣]/g, "").toLowerCase();
};

// 이미지 레이어에서 텍스트 매칭으로 찾기
const findImageLayer = (
  panelData: DetectedPanel | undefined,
  text: string
): ExtractedLayer | undefined => {
  if (!panelData) return undefined;

  const normalizedText = normalizeText(text);

  for (const layer of panelData.extracted_layers) {
    const normalizedLayerName = normalizeText(layer.name);
    // 부분 문자열 포함 체크
    if (
      normalizedLayerName.includes(normalizedText) ||
      normalizedText.includes(normalizedLayerName) ||
      // 짧은 텍스트도 매칭
      (normalizedText.length > 5 &&
        normalizedLayerName.includes(normalizedText.slice(0, 10)))
    ) {
      return layer;
    }
  }
  return undefined;
};

// 제외할 레이어 체크
const shouldExclude = (layerName: string): boolean => {
  const excludePatterns = ["@noon.oji", "3년간 취준생 그게 제 직업", "다음화에 계속"];
  return excludePatterns.some((p) => layerName.includes(p));
};

// 말풍선 이미지 컴포넌트
const SpeechBubble: React.FC<{
  layer: ExtractedLayer;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
  audioFile: string;
}> = ({ layer, panelFolder, originalWidth, originalHeight, audioFile }) => {
  const frame = useCurrentFrame();
  const { fps, width: videoWidth, height: videoHeight } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.5 },
    from: 0,
    to: 1,
  });

  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scaleX = videoWidth / originalWidth;
  const scaleY = videoHeight / originalHeight;
  const scaleFactor = Math.min(scaleX, scaleY);

  const offsetX = (videoWidth - originalWidth * scaleFactor) / 2;
  const offsetY = (videoHeight - originalHeight * scaleFactor) / 2;

  const bubbleX = offsetX + layer.x * scaleFactor;
  const bubbleY = offsetY + layer.y * scaleFactor;
  const bubbleWidth = layer.width * scaleFactor;
  const bubbleHeight = layer.height * scaleFactor;

  const safePanelFolder = panelFolder.replace(/ /g, "_");

  return (
    <>
      <Audio src={staticFile(`audio_14_chwijunsaeng/${audioFile}`)} volume={1} />
      <Img
        src={staticFile(`detected_bubbles_14_chwijunsaeng/${safePanelFolder}/${layer.filename}`)}
        style={{
          position: "absolute",
          left: bubbleX,
          top: bubbleY,
          width: bubbleWidth,
          height: bubbleHeight,
          opacity,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.2))",
        }}
      />
    </>
  );
};

// 나레이션 (오디오만) 컴포넌트
const Narration: React.FC<{ audioFile: string }> = ({ audioFile }) => {
  return <Audio src={staticFile(`audio_14_chwijunsaeng/${audioFile}`)} volume={1} />;
};

// 정적/스킵 패널 설정
const SKIP_PANELS = ["011"];
const STATIC_PANELS = ["001"];

const isStaticPanel = (panelNum: string) => STATIC_PANELS.includes(panelNum);
const isSkipPanel = (panelNum: string) => SKIP_PANELS.includes(panelNum);

// 패널 컴포넌트
const AnimatedPanel: React.FC<{
  panelNum: string;
  panelTiming: PanelTiming;
  imagePanel: DetectedPanel | undefined;
}> = ({ panelNum, panelTiming, imagePanel }) => {
  const safePanelFolder = imagePanel?.panel.replace(/ /g, "_") || "";

  // 정적 패널
  if (isStaticPanel(panelNum)) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
        <Img
          src={staticFile(`psd_layers_14_chwijunsaeng/${safePanelFolder}/background_no_bubbles.png`)}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
      </AbsoluteFill>
    );
  }

  // 타이밍 계산
  let cumulativeFrame = 0;
  const bubbleTimings = panelTiming.bubbles.map((bubble) => {
    const imageLayer = findImageLayer(imagePanel, bubble.text);
    const startFrame = cumulativeFrame;
    cumulativeFrame += bubble.duration_frames + BUBBLE_PADDING;
    return { bubble, imageLayer, startFrame };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
      {imagePanel && (
        <Img
          src={staticFile(`psd_layers_14_chwijunsaeng/${safePanelFolder}/background_no_bubbles.png`)}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
      )}
      {bubbleTimings.map(({ bubble, imageLayer, startFrame }) => (
        <Sequence
          key={`${bubble.id}-${bubble.text.slice(0, 20)}`}
          from={startFrame}
          durationInFrames={bubble.duration_frames + BUBBLE_PADDING}
        >
          {imageLayer && imagePanel ? (
            <SpeechBubble
              layer={imageLayer}
              panelFolder={imagePanel.panel}
              originalWidth={imagePanel.width}
              originalHeight={imagePanel.height}
              audioFile={bubble.audio_file}
            />
          ) : (
            <Narration audioFile={bubble.audio_file} />
          )}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// 패널 재생시간 계산
const calculatePanelDuration = (panelTiming: PanelTiming): number => {
  if (isStaticPanel(panelTiming.panel)) return STATIC_PANEL_DURATION;

  let totalDuration = 0;
  for (const bubble of panelTiming.bubbles) {
    totalDuration += bubble.duration_frames + BUBBLE_PADDING;
  }
  return totalDuration + PANEL_TRANSITION;
};

// 이미지 패널 찾기 (번호로 매칭)
const findImagePanel = (panelNum: string): DetectedPanel | undefined => {
  return (detectionData.panels as DetectedPanel[]).find(
    (p) => extractPanelNumber(p.panel) === panelNum
  );
};

// 전체 컴포지션
export const ChwijunsaengComic: React.FC = () => {
  const panels = (timingData.panels as PanelTiming[]).filter(
    (p) => !isSkipPanel(p.panel)
  );

  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {panels.map((panelTiming) => {
        const startFrame = cumulativeFrame;
        const duration = calculatePanelDuration(panelTiming);
        const imagePanel = findImagePanel(panelTiming.panel);
        cumulativeFrame += duration;

        return (
          <Sequence key={panelTiming.panel} from={startFrame} durationInFrames={duration}>
            <AnimatedPanel
              panelNum={panelTiming.panel}
              panelTiming={panelTiming}
              imagePanel={imagePanel}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// 총 프레임 수 계산
export function calculateChwijunsaengFrames(): number {
  const panels = (timingData.panels as PanelTiming[]).filter(
    (p) => !isSkipPanel(p.panel)
  );
  return panels.reduce((total, panel) => total + calculatePanelDuration(panel), 0);
}
