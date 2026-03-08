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

const projectName = "silpae";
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
        "text": "한국에서 실패하면 왜 패배했다고 느낄까?",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 208.0,
        "x": 149,
        "y": 637,
        "width": 1592,
        "height": 682,
        "image": null,
        "audio": "audio/001_000.mp3",
        "audio_duration": 2.508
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
        "text": "최근 20,30대 실패를 주제로 인터뷰를 했다 “왜 한국은 실패에 관대하지 못할까?”",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 88,
        "y": 105,
        "width": 1659,
        "height": 292,
        "image": "panels/panel_002/bubble_000.png",
        "audio": "audio/002_000.mp3",
        "audio_duration": 5.146
      },
      {
        "id": 1,
        "text": "네? 제가요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1195,
        "y": 547,
        "width": 517,
        "height": 466,
        "image": "panels/panel_002/bubble_001.png",
        "audio": "audio/002_001.mp3",
        "audio_duration": 0.862
      },
      {
        "id": 2,
        "text": "저를 인터뷰 하는 이유가 있나요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 124,
        "y": 1545,
        "width": 746,
        "height": 458,
        "image": "panels/panel_002/bubble_002.png",
        "audio": "audio/002_002.mp3",
        "audio_duration": 1.672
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
        "text": "3년간 취준기간 동안 느낀 점이 많았을 것 같아서요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 866,
        "y": 213,
        "width": 917,
        "height": 621,
        "image": "panels/panel_003/bubble_000.png",
        "audio": "audio/003_000.mp3",
        "audio_duration": 3.109
      },
      {
        "id": 1,
        "text": "그걸 공유해주면 좋을 것 같아요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 53,
        "y": 1303,
        "width": 795,
        "height": 426,
        "image": "panels/panel_003/bubble_001.png",
        "audio": "audio/003_001.mp3",
        "audio_duration": 1.933
      },
      {
        "id": 2,
        "text": "스펙타클님 ‘사회적 실패’ 인터뷰이 모집 중",
        "type": "emphasis",
        "font": "Cafe24Ssurround",
        "font_size": 88.0,
        "x": 477,
        "y": 1759,
        "width": 1309,
        "height": 374,
        "image": "panels/panel_003/bubble_002.png",
        "audio": "audio/003_002.mp3",
        "audio_duration": 2.769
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
        "text": "먼저 사회가 RPG 게임 같다고 생각함",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 107,
        "y": 112,
        "width": 1414,
        "height": 202,
        "image": "panels/panel_004/bubble_000.png",
        "audio": "audio/004_000.mp3",
        "audio_duration": 2.168
      },
      {
        "id": 1,
        "text": "20대에는 좋은 대학 입학",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1127,
        "y": 365,
        "width": 652,
        "height": 396,
        "image": "panels/panel_004/bubble_001.png",
        "audio": "audio/004_001.mp3",
        "audio_duration": 1.698
      },
      {
        "id": 2,
        "text": "20대 후반~30대 초에는 좋은 직장",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 88,
        "y": 791,
        "width": 975,
        "height": 379,
        "image": "panels/panel_004/bubble_002.png",
        "audio": "audio/004_002.mp3",
        "audio_duration": 2.038
      },
      {
        "id": 3,
        "text": "30대 초~ 30대 중 결혼 해야 함",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 853,
        "y": 1642,
        "width": 975,
        "height": 379,
        "image": "panels/panel_004/bubble_003.png",
        "audio": "audio/004_003.mp3",
        "audio_duration": 2.038
      },
      {
        "id": 4,
        "text": "나이대별로 깨야하는 퀘스트가 있음",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 439,
        "y": 2063,
        "width": 1400,
        "height": 183,
        "image": "panels/panel_004/bubble_004.png",
        "audio": "audio/004_004.mp3",
        "audio_duration": 2.22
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
        "text": "그래서 나이대별 퀘스트를 깨지 못하면 그 사람을 이상하게 보는 듯 싶다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 86,
        "y": 97,
        "width": 1494,
        "height": 317,
        "image": "panels/panel_005/bubble_000.png",
        "audio": "audio/005_000.mp3",
        "audio_duration": 3.84
      },
      {
        "id": 1,
        "text": "나는 대학교 안 가고 창업할거야!",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1106,
        "y": 458,
        "width": 700,
        "height": 452,
        "image": "panels/panel_005/bubble_001.png",
        "audio": "audio/005_001.mp3",
        "audio_duration": 1.855
      },
      {
        "id": 2,
        "text": "대학이나 갈 것이지 무슨",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 100.0,
        "x": 513,
        "y": 1412,
        "width": 900,
        "height": 777,
        "image": "panels/panel_005/bubble_002.png",
        "audio": "audio/005_002.mp3",
        "audio_duration": 1.202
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
        "text": "이런 상황에서 자기 주관을 가지긴 힘들기에 남들 눈치를 볼 수 밖에 없게 된다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 104,
        "y": 105,
        "width": 1638,
        "height": 325,
        "image": "panels/panel_006/bubble_000.png",
        "audio": "audio/006_000.mp3",
        "audio_duration": 4.78
      },
      {
        "id": 1,
        "text": "남들  어떻게 하는지 잘 보고 있지?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1225,
        "y": 601,
        "width": 624,
        "height": 504,
        "image": "panels/panel_006/bubble_001.png",
        "audio": "audio/006_001.mp3",
        "audio_duration": 1.698
      },
      {
        "id": 2,
        "text": "ㅇㅇ 너 잘 보고 있지",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 210,
        "y": 1110,
        "width": 655,
        "height": 571,
        "image": "panels/panel_006/bubble_002.png",
        "audio": "audio/006_002.mp3",
        "audio_duration": 1.097
      },
      {
        "id": 3,
        "text": "???",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1236,
        "y": 1573,
        "width": 481,
        "height": 382,
        "image": "panels/panel_006/bubble_003.png",
        "audio": "audio/006_003.mp3",
        "audio_duration": 0.261
      },
      {
        "id": 4,
        "text": "그래서 남들이 가는 길을 따라가는 경우가 많다고 생각",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 668,
        "y": 1953,
        "width": 1171,
        "height": 301,
        "image": "panels/panel_006/bubble_004.png",
        "audio": "audio/006_004.mp3",
        "audio_duration": 2.926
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
        "text": "또한 한 번의 실패로 잃는게 많을 수 있음 특히 공무원, 공공기관 시험들",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 79,
        "y": 96,
        "width": 1606,
        "height": 287,
        "image": "panels/panel_007/bubble_000.png",
        "audio": "audio/007_000.mp3",
        "audio_duration": 4.127
      },
      {
        "id": 2,
        "text": "소금물 농도, 속도 구하는 능력을 사기업에서 써먹기는 힘들겠죠",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 491,
        "y": 1948,
        "width": 1348,
        "height": 298,
        "image": "panels/panel_007/bubble_002.png",
        "audio": "audio/007_002.mp3",
        "audio_duration": 3.762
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
        "text": "그래서 조금만 취업이 늦어져도 남들보다 사회에서 쓸 경험을 잃게 됨",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 102,
        "y": 93,
        "width": 1464,
        "height": 312,
        "image": "panels/panel_008/bubble_000.png",
        "audio": "audio/008_000.mp3",
        "audio_duration": 4.206
      },
      {
        "id": 1,
        "text": "친구들은 벌써 진급하고 결혼하는데",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1105,
        "y": 485,
        "width": 624,
        "height": 504,
        "image": "panels/panel_008/bubble_001.png",
        "audio": "audio/008_001.mp3",
        "audio_duration": 1.985
      },
      {
        "id": 2,
        "text": "저만 제자리인 것 같아요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 120,
        "y": 1326,
        "width": 714,
        "height": 393,
        "image": "panels/panel_008/bubble_002.png",
        "audio": "audio/008_002.mp3",
        "audio_duration": 1.28
      },
      {
        "id": 3,
        "text": "내가 부족한 것은 아니지만 사회적 기준에 의해 실패한 느낌이 들음",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 324,
        "y": 1926,
        "width": 1508,
        "height": 333,
        "image": "panels/panel_008/bubble_003.png",
        "audio": "audio/008_003.mp3",
        "audio_duration": 3.605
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
        "text": "또한 성적, 연봉, 외모에 대한 기준이 높음",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 102,
        "y": 93,
        "width": 1607,
        "height": 212,
        "image": "panels/panel_009/bubble_000.png",
        "audio": "audio/009_000.mp3",
        "audio_duration": 3.109
      },
      {
        "id": 1,
        "text": "상위 10%를 평균으로 보는 것 같아요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1011,
        "y": 395,
        "width": 793,
        "height": 523,
        "image": "panels/panel_009/bubble_001.png",
        "audio": "audio/009_001.mp3",
        "audio_duration": 2.168
      },
      {
        "id": 2,
        "text": "심지어 기준에 도달하기 쉽지는 않다고 생각",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 162,
        "y": 2016,
        "width": 1645,
        "height": 213,
        "image": "panels/panel_009/bubble_002.png",
        "audio": "audio/009_002.mp3",
        "audio_duration": 2.325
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
        "text": "하지만 내가 느끼기에 사회는 OMR 같았다 오로지 객관식 선택만 요구하는",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 93,
        "y": 108,
        "width": 1597,
        "height": 307,
        "image": "panels/panel_010/bubble_000.png",
        "audio": "audio/010_000.mp3",
        "audio_duration": 4.206
      },
      {
        "id": 1,
        "text": "여기안에 정답만 골라야 한다고!",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1026,
        "y": 535,
        "width": 760,
        "height": 549,
        "image": "panels/panel_010/bubble_001.png",
        "audio": "audio/010_001.mp3",
        "audio_duration": 1.672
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
        "text": "그런데 OMR 카드의 뒷면은 주관식이다",
        "type": "narration",
        "font": "SeoulNamsanCL",
        "font_size": 96.0,
        "x": 90,
        "y": 94,
        "width": 1486,
        "height": 208,
        "image": "panels/panel_011/bubble_000.png",
        "audio": "audio/011_000.mp3",
        "audio_duration": 2.22
      },
      {
        "id": 1,
        "text": "주관식에는 정해진 정답이 없듯이",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1049,
        "y": 417,
        "width": 700,
        "height": 568,
        "image": "panels/panel_011/bubble_001.png",
        "audio": "audio/011_001.mp3",
        "audio_duration": 2.038
      },
      {
        "id": 2,
        "text": "삶에도 정해진 답은 없는게 아닐까요",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 129,
        "y": 1374,
        "width": 790,
        "height": 598,
        "image": "panels/panel_011/bubble_002.png",
        "audio": "audio/011_002.mp3",
        "audio_duration": 1.985
      }
    ]
  },
  {
    "panel_id": "012",
    "panel_num": 12,
    "width": 1920,
    "height": 2400,
    "is_static": false,
    "is_skipped": false,
    "background": "panels/panel_012/background.png",
    "bubbles": [
      {
        "id": 0,
        "text": "여러분은 실패에 대해 어떻게  생각하시나요?",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 1038,
        "y": 292,
        "width": 784,
        "height": 613,
        "image": "panels/panel_012/bubble_000.png",
        "audio": "audio/012_000.mp3",
        "audio_duration": 2.351
      },
      {
        "id": 1,
        "text": "의견 남겨주시면 감사하겠습니다!",
        "type": "dialogue",
        "font": "KoPubWorldDotumBold",
        "font_size": 83.0,
        "x": 89,
        "y": 1288,
        "width": 824,
        "height": 367,
        "image": "panels/panel_012/bubble_001.png",
        "audio": "audio/012_001.mp3",
        "audio_duration": 1.802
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

export const SilpaeComic: React.FC = () => {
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

export function calculateSilpaeFrames(): number {
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}
