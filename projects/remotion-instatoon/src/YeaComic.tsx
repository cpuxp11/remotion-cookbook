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

// ── Data ───────────────────────────────────────────────────────────────────

const projectName = "4yea";
const panelsData: Panel[] = [
  {
    "panel_id": "001",
    "panel_num": 1,
    "width": 1920,
    "height": 2400,
    "is_static": true,
    "is_skipped": false,
    "background": "panels/panel_001/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "4년 무경력자도 합격하는 취업 전략",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 155.0,
        "x": 150,
        "y": 300,
        "width": 1528,
        "height": 713,
        "image": null,
        "audio": "audio/001_000.aiff",
        "audio_duration": 2.644,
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
    "background": "panels/panel_002/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "공공기관 퇴사 후 사기업 취업에 도전했지만",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1432,
        "height": 441,
        "image": null,
        "audio": "audio/002_000.aiff",
        "audio_duration": 2.808,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "현실은 생각보다 냉혹했습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 250,
        "y": 2003,
        "width": 1464,
        "height": 297,
        "image": null,
        "audio": "audio/002_001.aiff",
        "audio_duration": 2.139,
        "tail_direction": "none",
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
    "background": "panels/panel_003/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "졸업 후 4년 공백",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 900,
        "y": 450,
        "width": 762,
        "height": 257,
        "image": null,
        "audio": "audio/003_000.aiff",
        "audio_duration": 1.27,
        "tail_direction": "bottom-left",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "인턴 경험 0회",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 285.0,
        "x": 150,
        "y": 300,
        "width": 1405,
        "height": 1311,
        "image": null,
        "audio": "audio/003_001.aiff",
        "audio_duration": 1.213,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 2,
        "text": "사실상 무경력이나 다름없는 상황",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 100,
        "y": 1600,
        "width": 851,
        "height": 381,
        "image": null,
        "audio": "audio/003_002.aiff",
        "audio_duration": 2.33,
        "tail_direction": "bottom-right",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "004",
    "panel_num": 4,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_004/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "그때 저는 역제안 방법을 알게 되었습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1464,
        "height": 441,
        "image": null,
        "audio": "audio/004_000.aiff",
        "audio_duration": 2.579,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "005",
    "panel_num": 5,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_005/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "면접관님, 면접을 시작하기 전에",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 900,
        "y": 450,
        "width": 818,
        "height": 381,
        "image": null,
        "audio": "audio/005_000.aiff",
        "audio_duration": 2.536,
        "tail_direction": "bottom-left",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "제가 준비한 자료를 보여드려도 될까요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 100,
        "y": 1600,
        "width": 878,
        "height": 381,
        "image": null,
        "audio": "audio/005_001.aiff",
        "audio_duration": 2.257,
        "tail_direction": "bottom-right",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "006",
    "panel_num": 6,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_006/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "이 방법에는 중요한 포인트가 있습니다",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 155.0,
        "x": 150,
        "y": 300,
        "width": 1590,
        "height": 713,
        "image": null,
        "audio": "audio/006_000.aiff",
        "audio_duration": 2.269,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "007",
    "panel_num": 7,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_007/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "단순히 자료만 보여주는 것이 아니라",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1432,
        "height": 441,
        "image": null,
        "audio": "audio/007_000.aiff",
        "audio_duration": 2.228,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "진정성 있는 노력의 결과물을 제시해야 합니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 250,
        "y": 1859,
        "width": 1432,
        "height": 441,
        "image": null,
        "audio": "audio/007_001.aiff",
        "audio_duration": 2.849,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "008",
    "panel_num": 8,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_008/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "이렇게 준비하면 면접관의 관심을 끌 수 있고",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1496,
        "height": 441,
        "image": null,
        "audio": "audio/008_000.aiff",
        "audio_duration": 2.861,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "경쟁자들과 차별화할 수 있습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 250,
        "y": 1859,
        "width": 1496,
        "height": 441,
        "image": null,
        "audio": "audio/008_001.aiff",
        "audio_duration": 2.181,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "009",
    "panel_num": 9,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_009/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "결과적으로 4년 공백에도 불구하고",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 100,
        "width": 1458,
        "height": 441,
        "image": null,
        "audio": "audio/009_000.aiff",
        "audio_duration": 2.332,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "원하는 회사에 합격할 수 있었습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 250,
        "y": 1859,
        "width": 1432,
        "height": 441,
        "image": null,
        "audio": "audio/009_001.aiff",
        "audio_duration": 2.281,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  },
  {
    "panel_id": "010",
    "panel_num": 10,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_010/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "여러분도 포기하지 마세요!",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 195.0,
        "x": 150,
        "y": 300,
        "width": 1546,
        "height": 897,
        "image": null,
        "audio": "audio/010_000.aiff",
        "audio_duration": 1.631,
        "tail_direction": "none",
        "bubble_style": "normal"
      },
      {
        "id": 1,
        "text": "준비된 자료와 전략이 있다면 반드시 기회가 올 것입니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 250,
        "y": 1859,
        "width": 1432,
        "height": 441,
        "image": null,
        "audio": "audio/010_001.aiff",
        "audio_duration": 3.488,
        "tail_direction": "none",
        "bubble_style": "normal"
      }
    ]
  }
];

// ── Config ─────────────────────────────────────────────────────────────────

const DEFAULT_BUBBLE_DURATION = 60; // 2s at 30fps
const BUBBLE_PADDING = 20;
const PANEL_TRANSITION = 15;
const STATIC_PANEL_DURATION = 90; // 3s
const SKIP_PANELS = new Set([]);
const STATIC_PANELS = new Set(["001"]);

// ── Helper: asset path ─────────────────────────────────────────────────────

const asset = (relPath: string) =>
  staticFile(`projects/${projectName}/${relPath}`);

// ── Bubble duration in frames ──────────────────────────────────────────────

const bubbleDurationFrames = (bubble: Bubble, fps: number): number => {
  if (bubble.audio_duration && bubble.audio_duration > 0) {
    return Math.ceil(bubble.audio_duration * fps);
  }
  return DEFAULT_BUBBLE_DURATION;
};

// ── Panel duration ─────────────────────────────────────────────────────────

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

// ── SpeechBubble component ─────────────────────────────────────────────────

const SpeechBubble: React.FC<{
  bubble: Bubble;
  originalWidth: number;
  originalHeight: number;
}> = ({ bubble, originalWidth, originalHeight }) => {
  const frame = useCurrentFrame();
  const { fps, width: videoWidth, height: videoHeight } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.5 },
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

  const bx = offsetX + bubble.x * scaleFactor;
  const by = offsetY + bubble.y * scaleFactor;
  const bw = bubble.width * scaleFactor;
  const bh = bubble.height * scaleFactor;

  return (
    <>
      {bubble.audio && (
        <Audio src={asset(bubble.audio)} volume={1} />
      )}
      {bubble.image && (
        <Img
          src={asset(bubble.image)}
          style={{
            position: "absolute",
            left: bx,
            top: by,
            width: bw,
            height: bh,
            opacity,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.2))",
          }}
        />
      )}
    </>
  );
};

// ── AnimatedPanel component ────────────────────────────────────────────────

const AnimatedPanel: React.FC<{
  panel: Panel;
}> = ({ panel }) => {
  const { fps } = useVideoConfig();

  if (panel.is_static && panel.background) {
    // Static panel: show full image (with bubbles baked in) + play audio
    let audioFrame = 0;
    const audioTimings = panel.bubbles
      .filter((b) => b.audio)
      .map((bubble) => {
        const startFrame = audioFrame;
        const duration = bubbleDurationFrames(bubble, fps);
        audioFrame += duration + BUBBLE_PADDING;
        return { bubble, startFrame, duration };
      });

    return (
      <AbsoluteFill style={{ backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
        <Img
          src={asset(panel.background)}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
        {audioTimings.map(({ bubble, startFrame, duration }) => (
          <Sequence key={bubble.id} from={startFrame} durationInFrames={duration + BUBBLE_PADDING}>
            <Audio src={asset(bubble.audio!)} volume={1} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  }

  let cumulativeFrame = 0;
  const bubbleTimings = panel.bubbles.map((bubble) => {
    const startFrame = cumulativeFrame;
    const duration = bubbleDurationFrames(bubble, fps);
    cumulativeFrame += duration + BUBBLE_PADDING;
    return { bubble, startFrame, duration };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
      {panel.background && (
        <Img
          src={asset(panel.background)}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
        />
      )}
      {bubbleTimings.map(({ bubble, startFrame, duration }) => (
        <Sequence key={bubble.id} from={startFrame} durationInFrames={duration + BUBBLE_PADDING}>
          <SpeechBubble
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

export const YeaComic: React.FC = () => {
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

// ── Frame calculation (for Root.tsx registration) ──────────────────────────

export function calculateYeaFrames(): number {
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}
