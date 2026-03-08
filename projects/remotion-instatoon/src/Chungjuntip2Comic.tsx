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

const projectName = "chungjuntip2";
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
        "text": "4년 무경력도 취뽀하는  경험 정리 3가지",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 241.0,
        "x": 134,
        "y": 306,
        "width": 1613,
        "height": 789,
        "image": null,
        "audio": "audio/001_000.mp3",
        "audio_duration": 2.586
      },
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
        "text": "회사에 지원할 때 가장 골치 아픈 일은 경험 정리입니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 78,
        "y": 103,
        "width": 1450,
        "height": 288,
        "image": "panels/panel_002/bubble_000.png",
        "audio": "audio/002_000.mp3",
        "audio_duration": 2.873
      },
      {
        "id": 1,
        "text": "인턴도 안 해봤고 공모전 수상도 없는데",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 845,
        "y": 443,
        "width": 847,
        "height": 487,
        "image": "panels/panel_002/bubble_001.png",
        "audio": "audio/002_001.mp3",
        "audio_duration": 2.351
      },
      {
        "id": 2,
        "text": "대체 경험을 어디서 쌓아야 하나요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 71,
        "y": 1762,
        "width": 906,
        "height": 472,
        "image": "panels/panel_002/bubble_002.png",
        "audio": "audio/002_002.mp3",
        "audio_duration": 1.802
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
        "text": "그런데 저도 마찬가지였죠 공공기관에서 커리어 전환을 했거든요",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 94,
        "y": 85,
        "width": 1392,
        "height": 298,
        "image": "panels/panel_003/bubble_000.png",
        "audio": "audio/003_000.mp3",
        "audio_duration": 3.605
      },
      {
        "id": 1,
        "text": "와 생각해보니 4년 무경력이네",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1154,
        "y": 457,
        "width": 624,
        "height": 504,
        "image": "panels/panel_003/bubble_001.png",
        "audio": "audio/003_001.mp3",
        "audio_duration": 1.985
      },
      {
        "id": 2,
        "text": "진짜 막막하네",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 88,
        "y": 1653,
        "width": 557,
        "height": 370,
        "image": "panels/panel_003/bubble_002.png",
        "audio": "audio/003_002.mp3",
        "audio_duration": 1.019
      },
      {
        "id": 3,
        "text": "3년 시험 준비 + 1년 공공기관 재직",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 480,
        "y": 2063,
        "width": 1355,
        "height": 183,
        "image": "panels/panel_003/bubble_003.png",
        "audio": "audio/003_003.mp3",
        "audio_duration": 2.534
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
        "text": "하지만 방법이 없는 건 아니었습니다 먼저 있는 경험을 쥐어 짰습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 97,
        "y": 105,
        "width": 1377,
        "height": 292,
        "image": "panels/panel_004/bubble_000.png",
        "audio": "audio/004_000.mp3",
        "audio_duration": 3.605
      },
      {
        "id": 1,
        "text": "없는 경험을 한탄하는 게 아니라",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1143,
        "y": 456,
        "width": 624,
        "height": 504,
        "image": "panels/panel_004/bubble_001.png",
        "audio": "audio/004_001.mp3",
        "audio_duration": 1.802
      },
      {
        "id": 2,
        "text": "있는 경험들을 우선 다  적어보았죠",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 121,
        "y": 1565,
        "width": 699,
        "height": 509,
        "image": "panels/panel_004/bubble_002.png",
        "audio": "audio/004_002.mp3",
        "audio_duration": 1.985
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
        "text": "동아리, 아르바이트, 팀프로젝트, 봉사활동 우선 다 적어봅니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 78,
        "y": 98,
        "width": 1568,
        "height": 307,
        "image": "panels/panel_005/bubble_000.png",
        "audio": "audio/005_000.mp3",
        "audio_duration": 3.579
      },
      {
        "id": 1,
        "text": "완벽하지 않아도 괜찮습니다",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1116,
        "y": 479,
        "width": 691,
        "height": 504,
        "image": "panels/panel_005/bubble_001.png",
        "audio": "audio/005_001.mp3",
        "audio_duration": 1.62
      },
      {
        "id": 2,
        "text": "일단 적는게 중요하거든요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 176,
        "y": 1685,
        "width": 654,
        "height": 397,
        "image": "panels/panel_005/bubble_002.png",
        "audio": "audio/005_002.mp3",
        "audio_duration": 1.567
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
        "text": "두 번째, AI를 이용해 경험을 다듬어봅니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 94,
        "y": 94,
        "width": 1581,
        "height": 202,
        "image": "panels/panel_006/bubble_000.png",
        "audio": "audio/006_000.mp3",
        "audio_duration": 2.638
      },
      {
        "id": 1,
        "text": "이때 STAR 방식으로 정리해달라고 해보세요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 859,
        "y": 401,
        "width": 928,
        "height": 525,
        "image": "panels/panel_006/bubble_001.png",
        "audio": "audio/006_001.mp3",
        "audio_duration": 2.168
      },
      {
        "id": 2,
        "text": "별?? STAR가 뭐야?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 133,
        "y": 1550,
        "width": 641,
        "height": 389,
        "image": "panels/panel_006/bubble_002.png",
        "audio": "audio/006_002.mp3",
        "audio_duration": 1.202
      },
      {
        "id": 3,
        "text": "1)내가 어떤 일을 할 때 2)문제가 생겼지만 3)내가 캐리해서 4) 엄청난 결과를 냈다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 194,
        "y": 1985,
        "width": 1635,
        "height": 270,
        "image": "panels/panel_006/bubble_003.png",
        "audio": "audio/006_003.mp3",
        "audio_duration": 5.016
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
        "text": "만약에 경험이 없다고요? 그러면 AI에게 이렇게 물어보세요",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 92,
        "y": 93,
        "width": 1304,
        "height": 297,
        "image": "panels/panel_007/bubble_000.png",
        "audio": "audio/007_000.mp3",
        "audio_duration": 2.873
      },
      {
        "id": 1,
        "text": "일상적인 경험을 통해 자소서를 쓰는 예시를 보여줄래요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 804,
        "y": 460,
        "width": 1007,
        "height": 579,
        "image": "panels/panel_007/bubble_001.png",
        "audio": "audio/007_001.mp3",
        "audio_duration": 3.187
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
        "text": "세 번째, 정리된 경험을 바탕으로  내가 조사한 회사랑 매칭 시켜보세요",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 89,
        "y": 98,
        "width": 1394,
        "height": 293,
        "image": "panels/panel_008/bubble_000.png",
        "audio": "audio/008_000.mp3",
        "audio_duration": 3.762
      },
      {
        "id": 1,
        "text": "제가 정리한 경험을 AI에게 주고",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 987,
        "y": 457,
        "width": 771,
        "height": 513,
        "image": "panels/panel_008/bubble_001.png",
        "audio": "audio/008_001.mp3",
        "audio_duration": 1.933
      },
      {
        "id": 2,
        "text": "어떤 경험이 회사 자소서에 쓰기 좋은지 물어 봤어요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 71,
        "y": 1547,
        "width": 829,
        "height": 590,
        "image": "panels/panel_008/bubble_002.png",
        "audio": "audio/008_002.mp3",
        "audio_duration": 2.508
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
        "text": "그래서 저는 눈오지 계정을 운영한 노하우를  회사에 어필하려고 했었습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 77,
        "y": 97,
        "width": 1666,
        "height": 293,
        "image": "panels/panel_009/bubble_000.png",
        "audio": "audio/009_000.mp3",
        "audio_duration": 3.788
      },
      {
        "id": 1,
        "text": "내가 인플루언서인거 알고 바로 뽑히면 어쩌지?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 774,
        "y": 453,
        "width": 1054,
        "height": 533,
        "image": "panels/panel_009/bubble_001.png",
        "audio": "audio/009_001.mp3",
        "audio_duration": 2.273
      },
      {
        "id": 2,
        "text": "나르시시즘 오지게 걸렸네",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 58,
        "y": 1278,
        "width": 664,
        "height": 553,
        "image": "panels/panel_009/bubble_002.png",
        "audio": "audio/009_002.mp3",
        "audio_duration": 1.672
      },
      {
        "id": 3,
        "text": "그런데 AI 생각은 달랐습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 712,
        "y": 2053,
        "width": 1122,
        "height": 205,
        "image": "panels/panel_009/bubble_003.png",
        "audio": "audio/009_003.mp3",
        "audio_duration": 1.802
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
        "text": "뜬금없이 다른 경험을 추천하더라고요?",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 89,
        "y": 90,
        "width": 1478,
        "height": 221,
        "image": "panels/panel_010/bubble_000.png",
        "audio": "audio/010_000.mp3",
        "audio_duration": 1.985
      },
      {
        "id": 1,
        "text": "눈오지 계정 말고 이걸 어필하라고?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1049,
        "y": 421,
        "width": 704,
        "height": 504,
        "image": "panels/panel_010/bubble_001.png",
        "audio": "audio/010_001.mp3",
        "audio_duration": 1.855
      },
      {
        "id": 2,
        "text": "이건 구독자 100명도 안되는 상태인데?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 108,
        "y": 1392,
        "width": 869,
        "height": 497,
        "image": "panels/panel_010/bubble_002.png",
        "audio": "audio/010_002.mp3",
        "audio_duration": 2.038
      },
      {
        "id": 3,
        "text": "과연 AI 추천 경험은 무엇이었을까요? (다음화에 계속!)",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 420,
        "y": 1957,
        "width": 1404,
        "height": 296,
        "image": "panels/panel_010/bubble_003.png",
        "audio": "audio/010_003.mp3",
        "audio_duration": 2.769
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

export const Chungjuntip2Comic: React.FC = () => {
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

export function calculateChungjuntip2Frames(): number {
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}
