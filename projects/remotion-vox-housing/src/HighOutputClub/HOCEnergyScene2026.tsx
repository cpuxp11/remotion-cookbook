import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

const LightningBolt: React.FC<{ size: number; progress: number }> = ({ size, progress }) => (
  <svg width={size * 0.6} height={size} viewBox="0 0 60 100">
    <clipPath id="bolt-energy">
      <rect x="0" y="0" width="60" height={100 * Math.max(0, progress)} />
    </clipPath>
    <path
      d="M38 0 L8 52 L30 52 L22 100 L52 48 L30 48 Z"
      fill={COLORS.accent}
      clipPath="url(#bolt-energy)"
    />
  </svg>
);

export const HOCEnergyScene2026: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 번개 (0~20f)
  const boltProgress = spring({ frame, fps, config: { damping: 200 } });

  // "오늘" 레이블 (5~25f)
  const labelAppear = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 160 } });

  // 숫자 카운터 0→70 (15~75f)
  const stutterFrame = Math.floor(frame / 2) * 2;
  const count = interpolate(stutterFrame, [15, 75], [0, 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayCount = Math.round(count);

  // "+" 플러스 (75~85f)
  const plusAppear = spring({ frame: frame - 75, fps, config: { damping: 20, stiffness: 200 } });

  // "명이 모였다" (70~95f)
  const sub1Appear = spring({ frame: frame - 70, fps, config: { damping: 20, stiffness: 140 } });

  // 구분선 (85~105f)
  const dividerGrow = spring({ frame: frame - 85, fps, config: { damping: 200 } });

  // "생각을 행동으로" (90~110f)
  const line1Appear = spring({ frame: frame - 90, fps, config: { damping: 20, stiffness: 140 } });

  // "행동을 결과로" (105~125f)
  const line2Appear = spring({ frame: frame - 105, fps, config: { damping: 20, stiffness: 140 } });

  // "결국 해내는 사람들" (120~140f)
  const sloganAppear = spring({ frame: frame - 120, fps, config: { damping: 20, stiffness: 120 } });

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
      {/* 배경 원형 그로우 */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,226,52,0.08) 0%, transparent 70%)",
          transform: `scale(${Math.max(0, boltProgress)})`,
        }}
      />

      {/* 번개 */}
      <div style={{ marginBottom: 12 }}>
        <LightningBolt size={80} progress={boltProgress} />
      </div>

      {/* "오늘" 레이블 */}
      <div
        style={{
          opacity: Math.max(0, labelAppear),
          transform: `translateY(${(1 - labelAppear) * 20}px)`,
          fontSize: 32,
          fontWeight: 600,
          color: "rgba(255,255,255,0.55)",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        오늘 해커톤에
      </div>

      {/* 카운터 + 단위 */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 4,
          opacity: Math.max(0, boltProgress),
        }}
      >
        <span
          style={{
            fontSize: 260,
            fontWeight: 900,
            color: COLORS.accent,
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "-0.04em",
          }}
        >
          {displayCount}
        </span>
        <span
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: COLORS.accent,
            opacity: Math.max(0, plusAppear),
            transform: `scale(${Math.max(0, plusAppear)})`,
            display: "inline-block",
          }}
        >
          +
        </span>
      </div>

      {/* "명이 모였다" */}
      <div
        style={{
          opacity: Math.max(0, sub1Appear),
          transform: `translateY(${(1 - sub1Appear) * 24}px)`,
          fontSize: 48,
          fontWeight: 700,
          color: "#FFFFFF",
          marginTop: -8,
          letterSpacing: "-0.01em",
        }}
      >
        명이 모였다
      </div>

      {/* 구분선 */}
      <div
        style={{
          width: `${Math.max(0, dividerGrow) * 200}px`,
          height: 3,
          backgroundColor: COLORS.accent,
          borderRadius: 2,
          marginTop: 28,
          marginBottom: 28,
        }}
      />

      {/* 슬로건 라인들 */}
      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
          opacity: Math.max(0, line1Appear),
          transform: `translateX(${(1 - line1Appear) * -24}px)`,
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 28, fontWeight: 500, color: "rgba(255,255,255,0.60)", letterSpacing: "0.05em" }}>
          생각을 행동으로
        </span>
        <span style={{ fontSize: 22, color: COLORS.accent, opacity: 0.6 }}>→</span>
        <span
          style={{
            opacity: Math.max(0, line2Appear),
            transform: `translateX(${(1 - line2Appear) * 16}px)`,
            display: "inline-block",
            fontSize: 28,
            fontWeight: 500,
            color: "rgba(255,255,255,0.60)",
            letterSpacing: "0.05em",
          }}
        >
          행동을 결과로
        </span>
      </div>

      {/* 핵심 슬로건 */}
      <div
        style={{
          opacity: Math.max(0, sloganAppear),
          transform: `scale(${0.95 + 0.05 * Math.max(0, sloganAppear)})`,
          fontSize: 36,
          fontWeight: 800,
          color: "#FFFFFF",
          letterSpacing: "0.08em",
          marginTop: 4,
        }}
      >
        결국 해내는 사람들
      </div>
    </AbsoluteFill>
  );
};
