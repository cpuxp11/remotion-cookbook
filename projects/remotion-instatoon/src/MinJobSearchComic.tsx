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

const projectName = "10min_job_search";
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
        "text": "공공기관 퇴사  사기업 이직",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 259.0,
        "x": 129,
        "y": 439,
        "width": 1619,
        "height": 537,
        "image": null,
        "audio": "audio/001_000.mp3",
        "audio_duration": 1.567
      },
      {
        "id": 1,
        "text": "AI 기업분석 10분컷",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 266.0,
        "x": 94,
        "y": 1097,
        "width": 1691,
        "height": 168,
        "image": null,
        "audio": "audio/001_001.mp3",
        "audio_duration": 1.202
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
        "text": "취업을 위해 회사 기업 분석을 하는데 무엇을 어떻게 조사해야 할까요?",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 95,
        "y": 92,
        "width": 1426,
        "height": 321,
        "image": "panels/panel_002/bubble_000.png",
        "audio": "audio/002_000.mp3",
        "audio_duration": 3.762
      },
      {
        "id": 1,
        "text": "기업분석을 게임으로 비유해서 설명해볼게요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 975,
        "y": 509,
        "width": 809,
        "height": 588,
        "image": "panels/panel_002/bubble_001.png",
        "audio": "audio/002_001.mp3",
        "audio_duration": 2.325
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
        "text": "회사 홈페이지 = 길드원 모집 트레일러",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 123,
        "y": 108,
        "width": 1499,
        "height": 202,
        "image": "panels/panel_003/bubble_000.png",
        "audio": "audio/003_000.mp3",
        "audio_duration": 2.456
      },
      {
        "id": 1,
        "text": "길드에 들어오려면 레벨 50이상 필요합니다",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 779,
        "y": 448,
        "width": 1017,
        "height": 439,
        "image": "panels/panel_003/bubble_001.png",
        "audio": "audio/003_001.mp3",
        "audio_duration": 2.456
      },
      {
        "id": 2,
        "text": "회사 홈페이지를 통해 회사가 원하는 역량 파악이 가능합니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 391,
        "y": 1954,
        "width": 1434,
        "height": 396,
        "image": "panels/panel_003/bubble_002.png",
        "audio": "audio/003_002.mp3",
        "audio_duration": 3.892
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
        "text": "메인 퀘스트 = CEO 신년사",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 123,
        "y": 108,
        "width": 1094,
        "height": 202,
        "image": "panels/panel_004/bubble_000.png",
        "audio": "audio/004_000.mp3",
        "audio_duration": 1.802
      },
      {
        "id": 1,
        "text": "올해는 AI 용을 잡으러 가자!",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 870,
        "y": 396,
        "width": 774,
        "height": 424,
        "image": "panels/panel_004/bubble_001.png",
        "audio": "audio/004_001.mp3",
        "audio_duration": 1.855
      },
      {
        "id": 2,
        "text": "CEO의 신년사를 보면  회사에서 추구하는 방향성 확인 가능합니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 220,
        "y": 1961,
        "width": 1603,
        "height": 289,
        "image": "panels/panel_004/bubble_002.png",
        "audio": "audio/004_002.mp3",
        "audio_duration": 4.206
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
        "text": "서버 실시간 채팅 = 최근 6개월간 회사 뉴스",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 98,
        "y": 103,
        "width": 1652,
        "height": 202,
        "image": "panels/panel_005/bubble_000.png",
        "audio": "audio/005_000.mp3",
        "audio_duration": 2.691
      },
      {
        "id": 1,
        "text": "뉴스를 통해 회사 및 업계 이슈가  무엇인지 파악 가능합니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 567,
        "y": 1939,
        "width": 1256,
        "height": 307,
        "image": "panels/panel_005/bubble_001.png",
        "audio": "audio/005_001.mp3",
        "audio_duration": 3.187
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
        "text": "길드 상태창 = DART/ALIO 분석",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 99,
        "y": 96,
        "width": 1248,
        "height": 202,
        "image": "panels/panel_006/bubble_000.png",
        "audio": "audio/006_000.mp3",
        "audio_duration": 2.638
      },
      {
        "id": 1,
        "text": "길드원의  상태 및 재정을 알 수 있죠",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1006,
        "y": 376,
        "width": 749,
        "height": 508,
        "image": "panels/panel_006/bubble_001.png",
        "audio": "audio/006_001.mp3",
        "audio_duration": 2.273
      },
      {
        "id": 2,
        "text": "여기 길드원 스펙 미쳤네?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 114,
        "y": 1030,
        "width": 627,
        "height": 427,
        "image": "panels/panel_006/bubble_002.png",
        "audio": "audio/006_002.mp3",
        "audio_duration": 1.698
      },
      {
        "id": 3,
        "text": "사기업이면 DART를 공공기관이면 ALIO를 보면 됩니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 492,
        "y": 1951,
        "width": 1331,
        "height": 295,
        "image": "panels/panel_006/bubble_003.png",
        "audio": "audio/006_003.mp3",
        "audio_duration": 3.109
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
        "text": "하지만 문제는 기업분석 할 시간이 부족하다는 점입니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 99,
        "y": 100,
        "width": 1372,
        "height": 318,
        "image": "panels/panel_007/bubble_000.png",
        "audio": "audio/007_000.mp3",
        "audio_duration": 2.769
      },
      {
        "id": 1,
        "text": "심지어 저는  기업분석 할 시간이 1일 밖에 없었어요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1009,
        "y": 518,
        "width": 783,
        "height": 699,
        "image": "panels/panel_007/bubble_001.png",
        "audio": "audio/007_001.mp3",
        "audio_duration": 2.691
      },
      {
        "id": 2,
        "text": "심지어 자소서, 포트폴리오도 써야 하는데?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 131,
        "y": 1745,
        "width": 836,
        "height": 520,
        "image": "panels/panel_007/bubble_002.png",
        "audio": "audio/007_002.mp3",
        "audio_duration": 2.116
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
        "text": "그런데 클릭 한 번에 기업분석이 되면 어떻게 될까요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 850,
        "y": 200,
        "width": 927,
        "height": 605,
        "image": "panels/panel_008/bubble_000.png",
        "audio": "audio/008_000.mp3",
        "audio_duration": 2.743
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
        "text": "그러면 AI가 기업분석에 필요한 보고서를 10분만에 가지고 옵니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 96,
        "y": 99,
        "width": 1345,
        "height": 330,
        "image": "panels/panel_009/bubble_000.png",
        "audio": "audio/009_000.mp3",
        "audio_duration": 3.944
      },
      {
        "id": 1,
        "text": "이렇게 저는 기업분석에 시간을 엄청나게 줄일 수 있었습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 569,
        "y": 1953,
        "width": 1254,
        "height": 293,
        "image": "panels/panel_009/bubble_001.png",
        "audio": "audio/009_001.mp3",
        "audio_duration": 2.926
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
        "text": "기업분석 했던 AI툴과 해당 프롬프트는",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 943,
        "y": 163,
        "width": 887,
        "height": 535,
        "image": "panels/panel_010/bubble_000.png",
        "audio": "audio/010_000.mp3",
        "audio_duration": 2.743
      },
      {
        "id": 1,
        "text": "팔로워 하시고 인스타 댓글에 ‘기업분석’ 남기면 DM으로 보내드릴게요!",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 77,
        "y": 1272,
        "width": 1112,
        "height": 664,
        "image": "panels/panel_010/bubble_001.png",
        "audio": "audio/010_001.mp3",
        "audio_duration": 3.657
      },
      {
        "id": 2,
        "text": "다음시간에는 해당 기업자료를 어떻게 분석할지 알아볼게요!",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 592,
        "y": 1968,
        "width": 1231,
        "height": 278,
        "image": "panels/panel_010/bubble_002.png",
        "audio": "audio/010_002.mp3",
        "audio_duration": 3.291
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

export const MinJobSearchComic: React.FC = () => {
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

export function calculateMinJobSearchFrames(): number {
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}
