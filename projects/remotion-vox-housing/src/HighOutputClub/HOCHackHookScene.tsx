import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

// ⚡ 번개 SVG
const LightningBolt: React.FC<{ progress: number; size?: number }> = ({ progress, size = 72 }) => (
  <svg width={size * 0.6} height={size} viewBox="0 0 60 100">
    <clipPath id="bolt-hack-hook">
      <rect x="0" y="0" width="60" height={100 * Math.max(0, progress)} />
    </clipPath>
    <path
      d="M38 0 L8 52 L30 52 L22 100 L52 48 L30 48 Z"
      fill={COLORS.accent}
      clipPath="url(#bolt-hack-hook)"
    />
  </svg>
);

// 타이핑 텍스트 (frame 외부에서 받음 → 훅 규칙 안전)
const TypingText: React.FC<{
  text: string;
  frame: number;
  startFrame: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
}> = ({ text, frame, startFrame, charsPerFrame = 0.55, style }) => {
  const elapsed = Math.max(0, frame - startFrame);
  const visibleChars = Math.min(Math.floor(elapsed * charsPerFrame), text.length);
  const displayed = text.slice(0, visibleChars);
  const showCursor = visibleChars < text.length;

  return (
    <span style={style}>
      {displayed}
      {showCursor && (
        <span
          style={{
            opacity: Math.floor(frame / 7) % 2 === 0 ? 1 : 0,
            color: COLORS.accent,
            fontWeight: 400,
          }}
        >
          |
        </span>
      )}
    </span>
  );
};

export const HOCHackHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ⚡ 번개 드로우 (0~20f)
  const boltProgress = spring({ frame, fps, config: { damping: 200 } });

  // 배경 글로우 펄스
  const glowPulse = Math.sin(frame * 0.08) * 0.03 + 0.07;

  // HOC 레이블 (8~25f)
  const labelAppear = spring({ frame: frame - 8, fps, config: { damping: 20, stiffness: 150 } });

  // "코딩하다 머리 빠지겠다." 타이핑
  // 13자 × (1/0.55) ≈ 24f → 15~39f에 완성
  const typingStartFrame = 18;
  const hookText = "코딩하다 머리 빠지겠다.";

  // "...그런데" (70~95f)
  const reversalAppear = spring({ frame: frame - 72, fps, config: { damping: 20, stiffness: 140 } });

  // "해냈잖아. ⚡" — bouncy 등장 (95~130f)
  const punchlineAppear = spring({ frame: frame - 98, fps, config: { damping: 8, stiffness: 180 } });

  // 강조 바 (130~165f)
  const barGrow = spring({ frame: frame - 132, fps, config: { damping: 200 } });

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
      {/* 배경 방사형 글로우 */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,226,52,${glowPulse}) 0%, transparent 70%)`,
          transform: `scale(${Math.max(0, boltProgress)})`,
        }}
      />

      {/* ⚡ 번개 */}
      <div style={{ marginBottom: 20 }}>
        <LightningBolt progress={boltProgress} size={80} />
      </div>

      {/* HOC 레이블 */}
      <div
        style={{
          opacity: Math.max(0, labelAppear),
          transform: `translateY(${(1 - labelAppear) * 16}px)`,
          fontSize: 22,
          fontWeight: 600,
          color: COLORS.textMuted,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginBottom: 40,
        }}
      >
        HIGH OUTPUT CLUB · HACKATHON 2026
      </div>

      {/* 메인 타이핑 텍스트 */}
      <div
        style={{
          fontSize: 72,
          fontWeight: 900,
          color: COLORS.text,
          textAlign: "center",
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          minHeight: 90,
        }}
      >
        <TypingText text={hookText} frame={frame} startFrame={typingStartFrame} />
      </div>

      {/* 반전 "...그런데" */}
      <div
        style={{
          opacity: Math.max(0, reversalAppear),
          transform: `translateY(${(1 - reversalAppear) * 20}px)`,
          fontSize: 30,
          color: COLORS.textMuted,
          marginTop: 28,
          fontWeight: 400,
          letterSpacing: "0.08em",
        }}
      >
        ...그런데
      </div>

      {/* 펀치라인: 해냈잖아. ⚡ */}
      <div
        style={{
          opacity: Math.max(0, punchlineAppear),
          transform: `scale(${0.75 + 0.25 * Math.max(0, punchlineAppear)})`,
          fontSize: 88,
          fontWeight: 900,
          color: COLORS.accent,
          marginTop: 16,
          letterSpacing: "-0.03em",
          textAlign: "center",
          textShadow: `0 0 60px rgba(255,226,52,0.4)`,
        }}
      >
        해냈잖아. ⚡
      </div>

      {/* 강조 바 */}
      <div
        style={{
          width: `${Math.max(0, barGrow) * 300}px`,
          height: 4,
          backgroundColor: COLORS.accent,
          borderRadius: 2,
          marginTop: 44,
          boxShadow: `0 0 16px rgba(255,226,52,0.5)`,
        }}
      />
    </AbsoluteFill>
  );
};
