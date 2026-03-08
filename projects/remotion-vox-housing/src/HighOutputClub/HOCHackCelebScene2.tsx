import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

// HOC 로고 — 코드 재현 (H⚡GH OUTPUT CLUB)
const HOCLogoMini: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const s = scale;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12 * s,
      }}
    >
      {/* 번개 아이콘 */}
      <svg width={28 * s} height={44 * s} viewBox="0 0 60 96">
        <path d="M38 0 L8 52 L30 52 L22 96 L52 44 L30 44 Z" fill={COLORS.accent} />
      </svg>
      <span
        style={{
          fontSize: 24 * s,
          fontWeight: 700,
          color: COLORS.accent,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
        }}
      >
        HIGH OUTPUT CLUB
      </span>
      <svg width={28 * s} height={44 * s} viewBox="0 0 60 96">
        <path d="M38 0 L8 52 L30 52 L22 96 L52 44 L30 44 Z" fill={COLORS.accent} />
      </svg>
    </div>
  );
};

export const HOCHackCelebScene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 브랜드 (0~20f)
  const brandAppear = spring({ frame, fps, config: { damping: 20, stiffness: 150 } });

  // "HACKATHON 2026" 레이블 (15~35f)
  const hackLabel = spring({ frame: frame - 15, fps, config: { damping: 20, stiffness: 150 } });

  // 메인: "수고하셨습니다" — bouncy 등장 (35~70f)
  const mainAppear = spring({ frame: frame - 35, fps, config: { damping: 12, stiffness: 160 } });

  // 서브1 (65~90f)
  const sub1 = spring({ frame: frame - 65, fps, config: { damping: 20, stiffness: 140 } });

  // 서브2 (82~108f)
  const sub2 = spring({ frame: frame - 82, fps, config: { damping: 20, stiffness: 140 } });

  // 강조 바 (96~120f)
  const barGrow = spring({ frame: frame - 96, fps, config: { damping: 200 } });

  // 해시태그 (115~135f)
  const tagAppear = spring({ frame: frame - 115, fps, config: { damping: 20, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* 배경 글로우 */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,226,52,0.06) 0%, transparent 65%)",
          opacity: Math.max(0, mainAppear),
        }}
      />

      {/* 브랜드 로고 */}
      <div
        style={{
          opacity: Math.max(0, brandAppear),
          transform: `translateY(${(1 - brandAppear) * 20}px)`,
          marginBottom: 12,
        }}
      >
        <HOCLogoMini scale={1} />
      </div>

      {/* HACKATHON 2026 레이블 */}
      <div
        style={{
          opacity: Math.max(0, hackLabel),
          transform: `translateY(${(1 - hackLabel) * 16}px)`,
          fontSize: 20,
          color: COLORS.textMuted,
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          marginBottom: 48,
        }}
      >
        HACKATHON 2026
      </div>

      {/* 메인 메시지 — 수고하셨습니다 */}
      <div
        style={{
          opacity: Math.max(0, mainAppear),
          transform: `scale(${0.88 + 0.12 * Math.max(0, mainAppear)})`,
          fontSize: 104,
          fontWeight: 900,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        수고하셨습니다
      </div>

      {/* 서브1 */}
      <div
        style={{
          opacity: Math.max(0, sub1),
          transform: `translateY(${(1 - sub1) * 20}px)`,
          fontSize: 36,
          color: COLORS.textMuted,
          marginTop: 32,
          fontWeight: 500,
          textAlign: "center",
          letterSpacing: "0.01em",
        }}
      >
        머리가 빠질 만큼 몰입한 여러분
      </div>

      {/* 서브2 */}
      <div
        style={{
          opacity: Math.max(0, sub2) * 0.7,
          transform: `translateY(${(1 - sub2) * 16}px)`,
          fontSize: 26,
          color: COLORS.textMuted,
          marginTop: 14,
          fontWeight: 400,
          textAlign: "center",
          letterSpacing: "0.03em",
        }}
      >
        5시간 동안 직접 만들어낸 사람들
      </div>

      {/* 강조 바 */}
      <div
        style={{
          width: `${Math.max(0, barGrow) * 320}px`,
          height: 4,
          backgroundColor: COLORS.accent,
          borderRadius: 2,
          marginTop: 44,
          boxShadow: `0 0 16px rgba(255,226,52,0.45)`,
        }}
      />

      {/* 해시태그 */}
      <div
        style={{
          opacity: Math.max(0, tagAppear) * 0.5,
          fontSize: 20,
          color: COLORS.textMuted,
          marginTop: 22,
          letterSpacing: "0.06em",
        }}
      >
        #HOCHackathon2026 &nbsp;·&nbsp; #HighOutputClub
      </div>
    </AbsoluteFill>
  );
};
