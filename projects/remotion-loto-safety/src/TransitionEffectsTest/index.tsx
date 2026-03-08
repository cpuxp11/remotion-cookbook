// ============================================================
// TransitionEffectsTest — 28가지 씬 전환 효과 시연
// Built-in (@remotion/transitions) 8개 + Custom 20개
// 각 전환: SceneA(60f) → Transition(30f) → SceneB(60f) = 90f 실효
// 총 28 × 90 = 2520f (84초)
// ============================================================
import React from "react";
import { Series } from "remotion";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import type { TransitionPresentation } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";

import { COLORS, FONT_FAMILY, TYPE, LAYOUT } from "../LotoSafety/data";
import { DemoScene, getScenePair } from "./scenes";
import {
  zoomThrough,
  iris,
  blinds,
  colorBlock,
  whipPan,
  glitch,
  diagonalWipe,
  pixelate,
  crossZoom,
  push,
  morphScale,
  lightLeak,
  rotateIn,
  split,
  squeeze,
  radialWipe,
  swirl,
  curtain,
  bounceDrop,
  wipeTrail,
} from "./transitions";

// --- 전환 효과 목록 정의 ---
interface TransitionDef {
  id: string;
  label: string;
  category: "built-in" | "custom";
  tier: "T1" | "T2" | "T3";
  description: string;
}

const TRANSITION_DEFS: TransitionDef[] = [
  // Built-in (8개)
  { id: "fade", label: "Fade", category: "built-in", tier: "T1", description: "기본 페이드. 톤 변화에 사용" },
  { id: "slide-right", label: "Slide →", category: "built-in", tier: "T1", description: "우측에서 슬라이드. 순차 데이터" },
  { id: "slide-left", label: "Slide ←", category: "built-in", tier: "T2", description: "좌측에서 슬라이드. 되돌아가기" },
  { id: "slide-up", label: "Slide ↑", category: "built-in", tier: "T2", description: "위로 슬라이드. 목록 스크롤" },
  { id: "wipe-right", label: "Wipe →", category: "built-in", tier: "T1", description: "수평 와이프. 새 챕터 시작" },
  { id: "wipe-bottom", label: "Wipe ↓", category: "built-in", tier: "T2", description: "수직 와이프. 계층 진입" },
  { id: "flip", label: "Flip", category: "built-in", tier: "T2", description: "카드 뒤집기. 비교/반전" },
  { id: "clock-wipe", label: "Clock Wipe", category: "built-in", tier: "T2", description: "시계 와이프. 시간/진행률" },

  // Custom (20개)
  { id: "zoom-through", label: "Zoom Through", category: "custom", tier: "T2", description: "확대하며 다음 씬 진입" },
  { id: "iris", label: "Iris (Circle)", category: "custom", tier: "T2", description: "원형 마스크 확대 노출" },
  { id: "blinds", label: "Blinds", category: "custom", tier: "T3", description: "블라인드 수평 분할" },
  { id: "color-block", label: "Color Block", category: "custom", tier: "T2", description: "색 블록이 밀고 씬 노출" },
  { id: "whip-pan", label: "Whip Pan", category: "custom", tier: "T1", description: "고속 수평 이동 + 블러" },
  { id: "glitch", label: "Glitch", category: "custom", tier: "T3", description: "RGB 분리 + 깜빡임" },
  { id: "diagonal-wipe", label: "Diagonal Wipe", category: "custom", tier: "T2", description: "대각선 와이프 (45°)" },
  { id: "pixelate", label: "Pixelate", category: "custom", tier: "T3", description: "픽셀화 디졸브" },
  { id: "cross-zoom", label: "Cross Zoom", category: "custom", tier: "T2", description: "양쪽 동시 확대 교차" },
  { id: "push-right", label: "Push →", category: "custom", tier: "T1", description: "밀어내기 (양쪽 동시 이동)" },
  { id: "push-up", label: "Push ↑", category: "custom", tier: "T1", description: "위로 밀어내기" },
  { id: "morph-scale", label: "Morph Scale", category: "custom", tier: "T3", description: "중앙 확대→축소 모프" },
  { id: "light-leak", label: "Light Leak", category: "custom", tier: "T2", description: "백색 플래시 전환" },
  { id: "rotate-in", label: "Rotate In", category: "custom", tier: "T3", description: "회전하며 등장 (90°)" },
  { id: "split-h", label: "Split H", category: "custom", tier: "T2", description: "수평 분할 열림" },
  { id: "split-v", label: "Split V", category: "custom", tier: "T2", description: "수직 분할 열림" },
  { id: "squeeze", label: "Squeeze", category: "custom", tier: "T3", description: "압축 후 확장" },
  { id: "radial-wipe", label: "Radial Wipe", category: "custom", tier: "T2", description: "시계 방향 원형 와이프" },
  { id: "curtain", label: "Curtain", category: "custom", tier: "T2", description: "커튼 양쪽 열림" },
  { id: "bounce-drop", label: "Bounce Drop", category: "custom", tier: "T3", description: "위에서 떨어지며 바운스" },
];

const SCENE_F = 60;  // 각 씬 프레임
const TRANS_F = 30;  // 전환 프레임
const LABEL_F = 60;  // 라벨 카드 프레임
const PER_EFFECT = SCENE_F + SCENE_F; // TransitionSeries 실효 = 120 - 30(overlap) = 90

// 총 프레임 계산: (라벨+전환데모) × 28개
// 라벨 카드(60f) + 전환 데모(120f - 30f overlap = 90f) = 150f per effect
// 150 × 28 = 4200f
export const TRANSITION_TOTAL_FRAMES = TRANSITION_DEFS.length * (LABEL_F + SCENE_F + SCENE_F - TRANS_F);

// --- 라벨 카드 씬 ---
const LabelCard: React.FC<{ def: TransitionDef; index: number }> = ({ def, index }) => (
  <div
    style={{
      width: LAYOUT.width,
      height: LAYOUT.height,
      backgroundColor: "#0A0A0F",
      fontFamily: FONT_FAMILY,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    }}
  >
    {/* 번호 */}
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 80,
        fontSize: TYPE.caption.size,
        fontWeight: 600,
        color: COLORS.accent,
        letterSpacing: "0.05em",
      }}
    >
      {String(index + 1).padStart(2, "0")} / {TRANSITION_DEFS.length}
    </div>

    {/* Tier 배지 */}
    <div
      style={{
        position: "absolute",
        top: 60,
        right: 80,
        fontSize: TYPE.caption.size,
        fontWeight: 700,
        color: def.tier === "T1" ? "#34C759" : def.tier === "T2" ? "#FF9500" : "#FF3B30",
        backgroundColor: "rgba(255,255,255,0.08)",
        padding: "8px 24px",
        borderRadius: 8,
      }}
    >
      {def.tier === "T1" ? "Tier 1 — 80% 사용" : def.tier === "T2" ? "Tier 2 — 15% 사용" : "Tier 3 — 5% 특수"}
    </div>

    {/* 카테고리 */}
    <div
      style={{
        fontSize: TYPE.label.size,
        fontWeight: 500,
        color: "rgba(255,255,255,0.4)",
        marginBottom: 16,
        letterSpacing: "0.1em",
        textTransform: "uppercase" as const,
      }}
    >
      {def.category}
    </div>

    {/* 이름 */}
    <div
      style={{
        fontSize: TYPE.impact.size,
        fontWeight: 800,
        color: "#FFFFFF",
        letterSpacing: TYPE.impact.letterSpacing,
      }}
    >
      {def.label}
    </div>

    {/* 설명 */}
    <div
      style={{
        fontSize: TYPE.body.size,
        fontWeight: 500,
        color: "rgba(255,255,255,0.6)",
        marginTop: 24,
      }}
    >
      {def.description}
    </div>
  </div>
);

// --- 전환 효과 → presentation 매핑 ---
// Each built-in/custom presentation has a different generic param; cast at the boundary.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getPresentation(id: string): TransitionPresentation<any> {
  switch (id) {
    // Built-in
    case "fade": return fade();
    case "slide-right": return slide({ direction: "from-right" });
    case "slide-left": return slide({ direction: "from-left" });
    case "slide-up": return slide({ direction: "from-top" });
    case "wipe-right": return wipe({ direction: "from-right" });
    case "wipe-bottom": return wipe({ direction: "from-bottom" });
    case "flip": return flip({ direction: "from-right" });
    case "clock-wipe": return clockWipe({ width: 1080, height: 1920 });
    // Custom
    case "zoom-through": return zoomThrough();
    case "iris": return iris();
    case "blinds": return blinds(8);
    case "color-block": return colorBlock("#FFEB00");
    case "whip-pan": return whipPan();
    case "glitch": return glitch();
    case "diagonal-wipe": return diagonalWipe(45);
    case "pixelate": return pixelate();
    case "cross-zoom": return crossZoom();
    case "push-right": return push("from-right");
    case "push-up": return push("from-top");
    case "morph-scale": return morphScale();
    case "light-leak": return lightLeak("#FFFFFF");
    case "rotate-in": return rotateIn(90);
    case "split-h": return split("horizontal");
    case "split-v": return split("vertical");
    case "squeeze": return squeeze();
    case "radial-wipe": return radialWipe();
    case "curtain": return curtain();
    case "bounce-drop": return bounceDrop();
    default: return fade();
  }
}

// --- 단일 전환 데모 ---
const TransitionDemo: React.FC<{ def: TransitionDef; index: number }> = ({ def, index }) => {
  const pair = getScenePair(index);
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_F}>
        <DemoScene {...pair.a} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={getPresentation(def.id)}
        timing={linearTiming({ durationInFrames: TRANS_F })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_F}>
        <DemoScene {...pair.b} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

// --- Main Composition ---
export const TransitionEffectsTest: React.FC = () => {
  return (
    <Series>
      {TRANSITION_DEFS.map((def, i) => (
        <React.Fragment key={def.id}>
          {/* 라벨 카드 */}
          <Series.Sequence durationInFrames={LABEL_F}>
            <LabelCard def={def} index={i} />
          </Series.Sequence>
          {/* 전환 데모 */}
          <Series.Sequence durationInFrames={SCENE_F + SCENE_F - TRANS_F}>
            <TransitionDemo def={def} index={i} />
          </Series.Sequence>
        </React.Fragment>
      ))}
    </Series>
  );
};
