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
import { ComicBubble } from "./ComicBubble";

// ── Types ──────────────────────────────────────────────────────────────────

interface Bubble {
  id: number;
  text: string;
  type: string;
  font: string;
  font_size: number;
  x: number;
  y: number;
  width: number;
  height: number;
  image: string | null;
  audio: string | null;
  audio_duration: number | null;
  tail_direction?: string;
  bubble_style?: string;
}

interface Panel {
  panel_id: string;
  panel_num: number;
  width: number;
  height: number;
  is_static: boolean;
  is_skipped: boolean;
  background: string | null;
  bubbles: Bubble[];
}

type BubbleStyle = "normal" | "shout" | "think" | "whisper";
type TailDirection = "bottom-left" | "bottom-right" | "left" | "right" | "none";

// ── Data ───────────────────────────────────────────────────────────────────

const projectName = "test_text_bubbles";
const panelsData: Panel[] = [
  {
    "panel_id": "001",
    "panel_num": 1,
    "width": 1920,
    "height": 2400,
    "is_static": true,
    "is_skipped": false,
    "background": null,
    "bubbles": [
      {
        "id": 0,
        "text": "4년 무경력도 합격하는 역제안 전략",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 155.0,
        "x": 150,
        "y": 300,
        "width": 1528,
        "height": 713,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "002",
    "panel_num": 2,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": null,
    "bubbles": [
      {
        "id": 0,
        "text": "공공기관 퇴사 후 사기업 취업 도전 저는 뼈저리는 현실과 마주치게 되었죠",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1464,
        "height": 585,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "졸업 후 4년 공백 인턴 경험 0회",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 900,
        "y": 450,
        "width": 873,
        "height": 381,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "bottom-left",
        "bubble_style": "normal"
      },
      {
        "id": 2,
        "text": "물경력 같은 무경력이 되어 버렸죠",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 100,
        "y": 1600,
        "width": 851,
        "height": 381,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "bottom-right",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "003",
    "panel_num": 3,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": null,
    "bubbles": [
      {
        "id": 0,
        "text": "이때 저는 역제안 방법을 알게 됩니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1464,
        "height": 441,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "이제부터 면접을 봅시다",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 900,
        "y": 450,
        "width": 851,
        "height": 381,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "bottom-left",
        "bubble_style": "normal"
      },
      {
        "id": 2,
        "text": "그 전에 제가 준비한 걸 보여드려도 될까요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 100,
        "y": 1600,
        "width": 878,
        "height": 506,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "bottom-right",
        "bubble_style": "normal"
      },
      {
        "id": 3,
        "text": "그런데 여기서 중요한 점이 하나 있습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 250,
        "y": 1859,
        "width": 1432,
        "height": 441,
        "image": null,
        "audio": null,
        "audio_duration": null,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  }
];

// ── Config ─────────────────────────────────────────────────────────────────

const DEFAULT_BUBBLE_DURATION = 60;
const BUBBLE_PADDING = 20;
const PANEL_TRANSITION = 15;
const STATIC_PANEL_DURATION = 90;
const SKIP_PANELS = new Set<string>([]);
const STATIC_PANELS = new Set<string>(["001"]);

// ── Helper ─────────────────────────────────────────────────────────────────

const asset = (relPath: string) =>
  staticFile(`projects/${projectName}/${relPath}`);

const bubbleDurationFrames = (bubble: Bubble, fps: number): number => {
  if (bubble.audio_duration && bubble.audio_duration > 0) {
    return Math.ceil(bubble.audio_duration * fps);
  }
  return DEFAULT_BUBBLE_DURATION;
};

const panelDurationFrames = (panel: Panel, fps: number): number => {
  if (panel.bubbles.length === 0) {
    if (STATIC_PANELS.has(panel.panel_id)) return STATIC_PANEL_DURATION;
    return 45;
  }
  let total = 0;
  for (const b of panel.bubbles) {
    total += bubbleDurationFrames(b, fps) + BUBBLE_PADDING;
  }
  return total + PANEL_TRANSITION;
};

// ── Tail direction inference ───────────────────────────────────────────────

const inferTailDirection = (bubble: Bubble, panelW: number): TailDirection => {
  if (bubble.tail_direction) return bubble.tail_direction as TailDirection;
  if (bubble.type === "narration" || bubble.type === "emphasis") return "none";
  // Dialogue: infer from position
  const centerX = bubble.x + bubble.width / 2;
  return centerX > panelW / 2 ? "bottom-left" : "bottom-right";
};

const inferBubbleStyle = (bubble: Bubble): BubbleStyle => {
  if (bubble.bubble_style) return bubble.bubble_style as BubbleStyle;
  if (bubble.type === "emphasis") return "shout";
  return "normal";
};

// ── Font size scaling ──────────────────────────────────────────────────────
// Use actual font_size from PSD data (narration=96, dialogue=83, emphasis=285)

const scaledFontSize = (bubble: Bubble, scaleFactor: number): number => {
  return bubble.font_size * scaleFactor;
};

// ── TextBubble component ─────────────────────────────────────────────────

const TextBubble: React.FC<{
  bubble: Bubble;
  originalWidth: number;
  originalHeight: number;
}> = ({ bubble, originalWidth, originalHeight }) => {
  const { width: videoWidth, height: videoHeight } = useVideoConfig();

  const scaleX = videoWidth / originalWidth;
  const scaleY = videoHeight / originalHeight;
  const scaleFactor = Math.min(scaleX, scaleY);

  const offsetX = (videoWidth - originalWidth * scaleFactor) / 2;
  const offsetY = (videoHeight - originalHeight * scaleFactor) / 2;

  const bx = offsetX + bubble.x * scaleFactor;
  const by = offsetY + bubble.y * scaleFactor;
  const bw = bubble.width * scaleFactor;
  const bh = bubble.height * scaleFactor;

  const tailDir = inferTailDirection(bubble, originalWidth);
  const bubbleStyle = inferBubbleStyle(bubble);
  const fontSize = scaledFontSize(bubble, scaleFactor);

  // Dialogue: large borderRadius for oval shape. Narration: subtle rounding.
  const radius = bubble.type === "dialogue" ? Math.min(bw, bh) * 0.35
    : bubble.type === "emphasis" ? 15
    : 20;

  return (
    <ComicBubble
      x={bx}
      y={by}
      width={bw}
      height={bh}
      text={bubble.text}
      style={bubbleStyle}
      tailDirection={tailDir}
      fontSize={fontSize}
      borderRadius={radius}
      roughness={bubble.type === "narration" ? 0.5 : bubble.type === "emphasis" ? 0.8 : 1.0}
      animate={true}
    />
  );
};

// ── AnimatedPanel ─────────────────────────────────────────────────────────

const AnimatedPanel: React.FC<{ panel: Panel }> = ({ panel }) => {
  const { fps } = useVideoConfig();

  let cumulativeFrame = 0;
  const bubbleTimings = panel.bubbles.map((bubble) => {
    const startFrame = cumulativeFrame;
    const duration = bubbleDurationFrames(bubble, fps);
    cumulativeFrame += duration + BUBBLE_PADDING;
    return { bubble, startFrame, duration };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fff", justifyContent: "center", alignItems: "center" }}>
      {panel.background && (
        <Img
          src={asset(panel.background)}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
      )}
      {bubbleTimings.map(({ bubble, startFrame, duration }) => (
        <Sequence key={bubble.id} from={startFrame} durationInFrames={duration + BUBBLE_PADDING}>
          <TextBubble
            bubble={bubble}
            originalWidth={panel.width}
            originalHeight={panel.height}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// ── Main composition ───────────────────────────────────────────────────────

export const TestTextBubblesComic: React.FC = () => {
  const { fps } = useVideoConfig();
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);

  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {panels.map((panel) => {
        const startFrame = cumulativeFrame;
        const duration = panelDurationFrames(panel, fps);
        cumulativeFrame += duration;

        return (
          <Sequence key={panel.panel_id} from={startFrame} durationInFrames={duration}>
            <AnimatedPanel panel={panel} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// ── Frame calculation ─────────────────────────────────────────────────────

export function calculateTestTextBubblesFrames(): number {
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}
