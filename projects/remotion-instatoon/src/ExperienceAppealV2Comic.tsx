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

const projectName = "experience_appeal_v2";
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
        "text": "4년 무경력도 합격하는 실리콘밸리 역제안 전략",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 285.0,
        "x": 152,
        "y": 331,
        "width": 1611,
        "height": 1194,
        "image": null,
        "audio": "audio/001_000.mp3",
        "audio_duration": 3.762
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
        "text": "공공기관 퇴사 후 사기업 취업 도전 저는 뼈저리는 현실과 마주치게 되었죠",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 116,
        "y": 104,
        "width": 1498,
        "height": 330,
        "image": "panels/panel_002/bubble_000.png",
        "audio": "audio/002_000.mp3",
        "audio_duration": 4.833
      },
      {
        "id": 1,
        "text": "졸업 후 4년 공백 인턴 경험 0회",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1002,
        "y": 571,
        "width": 741,
        "height": 533,
        "image": "panels/panel_002/bubble_001.png",
        "audio": "audio/002_001.mp3",
        "audio_duration": 2.351
      },
      {
        "id": 2,
        "text": "물경력 같은 무경력이 되어 버렸죠",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 103,
        "y": 1573,
        "width": 932,
        "height": 411,
        "image": "panels/panel_002/bubble_002.png",
        "audio": "audio/002_002.mp3",
        "audio_duration": 2.325
      },
      {
        "id": 3,
        "text": "이때 저는 역제안 방법을 알게 됩니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 398,
        "y": 2030,
        "width": 1425,
        "height": 216,
        "image": "panels/panel_002/bubble_003.png",
        "audio": "audio/002_003.mp3",
        "audio_duration": 2.116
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
        "text": "실리콘밸리의 라마미트 세티는 면접 때 역제안 방법을 제시한다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 87,
        "y": 96,
        "width": 1259,
        "height": 326,
        "image": "panels/panel_003/bubble_000.png",
        "audio": "audio/003_000.mp3",
        "audio_duration": 3.344
      },
      {
        "id": 1,
        "text": "이제부터 면접을 봅시다",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1035,
        "y": 486,
        "width": 668,
        "height": 446,
        "image": "panels/panel_003/bubble_001.png",
        "audio": "audio/003_001.mp3",
        "audio_duration": 1.384
      },
      {
        "id": 2,
        "text": "그 전에 제가 준비한 걸  보여드려도 될까요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 160,
        "y": 1592,
        "width": 886,
        "height": 440,
        "image": "panels/panel_003/bubble_002.png",
        "audio": "audio/003_002.mp3",
        "audio_duration": 2.22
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
        "text": "역제안 내용에는 먼저 상대방의 비즈니스 문제가 적혀 있다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 91,
        "y": 108,
        "width": 1426,
        "height": 335,
        "image": "panels/panel_004/bubble_000.png",
        "audio": "audio/004_000.mp3",
        "audio_duration": 3.056
      },
      {
        "id": 1,
        "text": "제가 미리  회사 홈페이지를 보았는데요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 956,
        "y": 480,
        "width": 847,
        "height": 518,
        "image": "panels/panel_004/bubble_001.png",
        "audio": "audio/004_001.mp3",
        "audio_duration": 1.802
      },
      {
        "id": 2,
        "text": "구매 전환율이 다소 낮더라고요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 159,
        "y": 1687,
        "width": 842,
        "height": 484,
        "image": "panels/panel_004/bubble_002.png",
        "audio": "audio/004_002.mp3",
        "audio_duration": 1.62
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
        "text": "그리고 구체적인 해결책과 예상 기간을 제시한다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 87,
        "y": 96,
        "width": 1066,
        "height": 327,
        "image": "panels/panel_005/bubble_000.png",
        "audio": "audio/005_000.mp3",
        "audio_duration": 2.638
      },
      {
        "id": 1,
        "text": "이를 해결하려면 결제 페이지 디자인 수정이 필요하고요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 728,
        "y": 488,
        "width": 1075,
        "height": 486,
        "image": "panels/panel_005/bubble_001.png",
        "audio": "audio/005_001.mp3",
        "audio_duration": 3.344
      },
      {
        "id": 2,
        "text": "1개월 정도 시간이 걸릴 것 같네요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 91,
        "y": 1720,
        "width": 870,
        "height": 412,
        "image": "panels/panel_005/bubble_002.png",
        "audio": "audio/005_002.mp3",
        "audio_duration": 1.802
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
        "text": "역제안을 통해 상대방은 당신이 이 문제를 해결할 적임자라 생각하게 됩니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 87,
        "y": 96,
        "width": 1649,
        "height": 333,
        "image": "panels/panel_006/bubble_000.png",
        "audio": "audio/006_000.mp3",
        "audio_duration": 4.598
      },
      {
        "id": 1,
        "text": "저는 이를 보고 취준 방법을 찾았습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 310,
        "y": 2063,
        "width": 1513,
        "height": 183,
        "image": "panels/panel_006/bubble_001.png",
        "audio": "audio/006_001.mp3",
        "audio_duration": 2.351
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
        "text": "회사에서 개선할 점을 찾은 다음에",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 912,
        "y": 319,
        "width": 883,
        "height": 501,
        "image": "panels/panel_007/bubble_000.png",
        "audio": "audio/007_000.mp3",
        "audio_duration": 1.75
      },
      {
        "id": 1,
        "text": "해결 방안을  제시하면 되겠구나",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 130,
        "y": 1675,
        "width": 833,
        "height": 518,
        "image": "panels/panel_007/bubble_001.png",
        "audio": "audio/007_001.mp3",
        "audio_duration": 1.802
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
        "text": "그래서 먼저 제가 지원할  회사 서비스의 개선점을 파악했습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 88,
        "y": 110,
        "width": 1474,
        "height": 314,
        "image": "panels/panel_008/bubble_000.png",
        "audio": "audio/008_000.mp3",
        "audio_duration": 3.579
      },
      {
        "id": 1,
        "text": "팟캐스트는 너무 길어서 보기 어려워",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 648,
        "y": 483,
        "width": 959,
        "height": 531,
        "image": "panels/panel_008/bubble_001.png",
        "audio": "audio/008_001.mp3",
        "audio_duration": 1.802
      },
      {
        "id": 2,
        "text": "요즘은 숏츠나 다들 요약 된 내용을 원하거든",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 303,
        "y": 1652,
        "width": 824,
        "height": 557,
        "image": "panels/panel_008/bubble_002.png",
        "audio": "audio/008_002.mp3",
        "audio_duration": 2.586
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
        "text": "그리고 개선할 점을 제시했었죠",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 92,
        "y": 90,
        "width": 1267,
        "height": 223,
        "image": "panels/panel_009/bubble_000.png",
        "audio": "audio/009_000.mp3",
        "audio_duration": 1.698
      },
      {
        "id": 1,
        "text": "그러면 카드뉴스나 텍스트로 요약하면 어떨까?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 627,
        "y": 450,
        "width": 1075,
        "height": 531,
        "image": "panels/panel_009/bubble_001.png",
        "audio": "audio/009_001.mp3",
        "audio_duration": 2.508
      },
      {
        "id": 2,
        "text": "그런데 여기서 중요한 점이 하나 있습니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 254,
        "y": 2063,
        "width": 1573,
        "height": 183,
        "image": "panels/panel_009/bubble_002.png",
        "audio": "audio/009_002.mp3",
        "audio_duration": 2.038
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
        "text": "내가 이 문제를 가장 잘 해결할  사람임을 증명해야 하기 때문입니다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 84,
        "y": 101,
        "width": 1405,
        "height": 334,
        "image": "panels/panel_010/bubble_000.png",
        "audio": "audio/010_000.mp3",
        "audio_duration": 3.291
      },
      {
        "id": 1,
        "text": "그래서 문제를 해결한 내 경험을 제시해야 하는데요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 726,
        "y": 570,
        "width": 1055,
        "height": 598,
        "image": "panels/panel_010/bubble_001.png",
        "audio": "audio/010_001.mp3",
        "audio_duration": 3.004
      },
      {
        "id": 2,
        "text": "그런데 경험이 없다고요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 144,
        "y": 1781,
        "width": 745,
        "height": 399,
        "image": "panels/panel_010/bubble_002.png",
        "audio": "audio/010_002.mp3",
        "audio_duration": 1.437
      }
    ]
  },
  {
    "panel_id": "011",
    "panel_num": 11,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_011/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "다음 시간에는 내 경험을  스펙으로 만드는 시간을 가져볼게요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 122,
        "y": 170,
        "width": 893,
        "height": 676,
        "image": "panels/panel_011/bubble_000.png",
        "audio": "audio/011_000.mp3",
        "audio_duration": 3.109
      },
      {
        "id": 1,
        "text": "재밌게 보았다면 구독 좋아요  눌러주시면 감사하겠습니다:)",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 622,
        "y": 1953,
        "width": 1192,
        "height": 293,
        "image": "panels/panel_011/bubble_001.png",
        "audio": "audio/011_001.mp3",
        "audio_duration": 2.926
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

export const ExperienceAppealV2Comic: React.FC = () => {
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

export function calculateExperienceAppealV2Frames(): number {
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}
