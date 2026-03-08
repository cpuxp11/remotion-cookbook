import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

// HOC 로고 풀 재현 — H⚡GH / OUTPUT / CLUB 스택
const HOCLogoFull: React.FC<{ progress: number }> = ({ progress }) => {
  const p = Math.max(0, progress);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        opacity: p,
        transform: `scale(${0.85 + 0.15 * p})`,
        background: COLORS.bg,
        padding: "36px 44px",
        borderRadius: 20,
        border: `2px solid rgba(255,255,255,0.12)`,
        boxShadow: `0 0 80px rgba(255,226,52,0.15), inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      {/* H⚡GH */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 100,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        H
        <svg
          width={52}
          height={90}
          viewBox="0 0 60 100"
          style={{ margin: "0 -3px", marginTop: -6 }}
        >
          <path d="M38 0 L8 52 L30 52 L22 100 L52 48 L30 48 Z" fill="#FFFFFF" />
        </svg>
        GH
      </div>
      {/* OUTPUT */}
      <div
        style={{
          fontSize: 100,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          marginTop: -8,
        }}
      >
        OUTPUT
      </div>
      {/* CLUB */}
      <div
        style={{
          fontSize: 100,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          marginTop: -8,
        }}
      >
        CLUB
      </div>
    </div>
  );
};

export const HOCHackOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 로고 등장 — bouncy (0~30f)
  const logoAppear = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });

  // "HIGH OUTPUT" (20~45f)
  const line1 = spring({ frame: frame - 20, fps, config: { damping: 20, stiffness: 150 } });

  // "IS NOW." (36~62f)
  const line2 = spring({ frame: frame - 36, fps, config: { damping: 20, stiffness: 150 } });

  // 강조 바 (55~80f)
  const barGrow = spring({ frame: frame - 55, fps, config: { damping: 200 } });

  // "highoutput.club" URL
  const urlOpacity = interpolate(frame, [72, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 배경 펄스
  const pulse = 0.06 + Math.sin(frame * 0.1) * 0.02;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        gap: 80,
        overflow: "hidden",
      }}
    >
      {/* 배경 글로우 */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,226,52,${pulse}) 0%, transparent 70%)`,
        }}
      />

      {/* 왼쪽: HOC 로고 */}
      <HOCLogoFull progress={logoAppear} />

      {/* 오른쪽: 텍스트 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        {/* HIGH OUTPUT */}
        <div
          style={{
            opacity: Math.max(0, line1),
            transform: `translateX(${(1 - line1) * 30}px)`,
            fontSize: 96,
            fontWeight: 900,
            color: COLORS.text,
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          HIGH OUTPUT
        </div>

        {/* IS NOW. */}
        <div
          style={{
            opacity: Math.max(0, line2),
            transform: `translateX(${(1 - line2) * 30}px)`,
            fontSize: 96,
            fontWeight: 900,
            color: COLORS.accent,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            textShadow: `0 0 40px rgba(255,226,52,0.35)`,
          }}
        >
          IS NOW.
        </div>

        {/* 강조 바 */}
        <div
          style={{
            width: `${Math.max(0, barGrow) * 360}px`,
            height: 4,
            backgroundColor: COLORS.accent,
            borderRadius: 2,
            marginTop: 28,
            marginBottom: 20,
            boxShadow: `0 0 12px rgba(255,226,52,0.4)`,
          }}
        />

        {/* URL */}
        <div
          style={{
            opacity: urlOpacity * 0.55,
            fontSize: 22,
            color: COLORS.textMuted,
            letterSpacing: "0.05em",
            fontWeight: 400,
          }}
        >
          highoutput.club
        </div>
      </div>
    </AbsoluteFill>
  );
};
