// ============================================================
// Sample Scenes for Transition Demo
// 전환 효과 시연용 샘플 씬 (A/B 쌍)
// ============================================================
import React from "react";
import { COLORS, FONT_FAMILY, TYPE, LAYOUT } from "../LotoSafety/data";

interface SceneProps {
  label: string;
  sublabel: string;
  bg: string;
  accent: string;
}

export const DemoScene: React.FC<SceneProps> = ({ label, sublabel, bg, accent }) => (
  <div
    style={{
      width: LAYOUT.width,
      height: LAYOUT.height,
      backgroundColor: bg,
      fontFamily: FONT_FAMILY,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* 배경 데코 — 원 */}
    <div
      style={{
        position: "absolute",
        width: 600,
        height: 600,
        borderRadius: "50%",
        border: `3px solid ${accent}`,
        opacity: 0.15,
        top: -100,
        right: -150,
      }}
    />
    <div
      style={{
        position: "absolute",
        width: 400,
        height: 400,
        borderRadius: "50%",
        border: `2px solid ${accent}`,
        opacity: 0.1,
        bottom: -80,
        left: -100,
      }}
    />

    {/* 메인 텍스트 */}
    <div
      style={{
        fontSize: TYPE.impact.size,
        fontWeight: 800,
        color: accent,
        letterSpacing: TYPE.impact.letterSpacing,
        lineHeight: TYPE.impact.lineHeight,
        textAlign: "center",
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: TYPE.subtitle.size,
        fontWeight: 500,
        color: accent,
        opacity: 0.6,
        marginTop: 20,
        letterSpacing: "0.05em",
      }}
    >
      {sublabel}
    </div>
  </div>
);

// 미리 정의된 씬 스타일 쌍
export const SCENE_PAIRS: Array<{ a: SceneProps; b: SceneProps }> = [
  // 다크 ↔ 밝은 노란
  { a: { label: "SCENE A", sublabel: "Before", bg: "#1A1A1A", accent: "#FFEB00" }, b: { label: "SCENE B", sublabel: "After", bg: "#FFEB00", accent: "#1A1A1A" } },
  // 네이비 ↔ 코랄
  { a: { label: "SCENE A", sublabel: "Before", bg: "#1B2838", accent: "#4ECDC4" }, b: { label: "SCENE B", sublabel: "After", bg: "#FF6B6B", accent: "#FFFFFF" } },
  // 딥퍼플 ↔ 민트
  { a: { label: "SCENE A", sublabel: "Before", bg: "#2D1B69", accent: "#A78BFA" }, b: { label: "SCENE B", sublabel: "After", bg: "#10B981", accent: "#FFFFFF" } },
];

// 씬 쌍 순환 가져오기
export const getScenePair = (index: number) => SCENE_PAIRS[index % SCENE_PAIRS.length];
