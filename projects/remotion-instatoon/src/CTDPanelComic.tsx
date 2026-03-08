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
import panelsData from "../public/psd_layers/ctd_panels_summary.json";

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

const BUBBLE_DURATION = 60;
const BUBBLE_OVERLAP = 30;
const PANEL_TRANSITION = 15;

const SpeechBubble: React.FC<{
  bubble: Bubble;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
}> = ({ bubble, panelFolder, originalWidth, originalHeight }) => {
  const frame = useCurrentFrame();
  const { fps, width: videoWidth, height: videoHeight } = useVideoConfig();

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

  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scaleX = videoWidth / originalWidth;
  const scaleY = videoHeight / originalHeight;
  const scaleFactor = Math.min(scaleX, scaleY);

  const offsetX = (videoWidth - originalWidth * scaleFactor) / 2;
  const offsetY = (videoHeight - originalHeight * scaleFactor) / 2;

  const bubbleX = offsetX + bubble.x * scaleFactor;
  const bubbleY = offsetY + bubble.y * scaleFactor;
  const bubbleWidth = bubble.width * scaleFactor;
  const bubbleHeight = bubble.height * scaleFactor;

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
        filter: `drop-shadow(2px 4px 6px rgba(0,0,0,0.2))`,
      }}
    />
  );
};

const AnimatedPanel: React.FC<{ panelData: PanelData }> = ({ panelData }) => {
  const sortedBubbles = [...panelData.bubbles].sort((a, b) => a.y - b.y);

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
          `psd_layers/${panelData.panel}/background_no_bubbles.png`
        )}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />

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

export const CTDPanelComic: React.FC = () => {
  const panels = panelsData.panels as PanelData[];

  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {panels.map((panel) => {
        const startFrame = cumulativeFrame;
        const bubbleCount = panel.bubbles.length;
        const duration =
          bubbleCount > 0
            ? (bubbleCount - 1) * BUBBLE_OVERLAP + BUBBLE_DURATION
            : 90;
        cumulativeFrame += duration + PANEL_TRANSITION;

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

export function calculateCTDPanelFrames(): number {
  const panels = panelsData.panels as PanelData[];
  return panels.reduce((total, panel) => {
    const bubbleCount = panel.bubbles.length;
    const duration =
      bubbleCount > 0
        ? (bubbleCount - 1) * BUBBLE_OVERLAP + BUBBLE_DURATION
        : 90;
    return total + duration + PANEL_TRANSITION;
  }, 0);
}
