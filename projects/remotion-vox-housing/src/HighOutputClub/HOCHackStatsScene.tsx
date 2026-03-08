import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

// 개별 스탯 카드 — 로컬 frame 기준으로 카운터 실행
const StatCard: React.FC<{
  frame: number;
  fps: number;
  value: number;
  unit: string;
  desc: string;
  startFrame: number;
  counterDuration?: number;
}> = ({ frame, fps, value, unit, desc, startFrame, counterDuration = 50 }) => {
  // 스터터 효과 (12fps 질감)
  const stutterFrame = Math.floor(frame / 2) * 2;

  const appear = spring({ frame: frame - startFrame, fps, config: { damping: 20, stiffness: 140 } });

  const count = interpolate(
    stutterFrame,
    [startFrame + 5, startFrame + counterDuration],
    [0, value],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const unitAppear = spring({
    frame: frame - (startFrame + counterDuration - 10),
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  return (
    <div
      style={{
        opacity: Math.max(0, appear),
        transform: `translateY(${(1 - appear) * 40}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flex: 1,
        padding: "0 24px",
      }}
    >
      {/* 숫자 */}
      <div
        style={{
          fontSize: 180,
          fontWeight: 900,
          color: COLORS.accent,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.04em",
          textShadow: `0 0 80px rgba(255,226,52,0.25)`,
        }}
      >
        {Math.round(count)}
      </div>

      {/* 단위 */}
      <div
        style={{
          opacity: Math.max(0, unitAppear),
          transform: `scale(${0.8 + 0.2 * Math.max(0, unitAppear)})`,
          fontSize: 44,
          fontWeight: 700,
          color: COLORS.text,
          marginTop: 4,
          letterSpacing: "0.02em",
        }}
      >
        {unit}
      </div>

      {/* 설명 */}
      <div
        style={{
          opacity: Math.max(0, unitAppear) * 0.6,
          fontSize: 22,
          color: COLORS.textMuted,
          marginTop: 10,
          letterSpacing: "0.06em",
          textAlign: "center",
        }}
      >
        {desc}
      </div>
    </div>
  );
};

// 수직 구분선
const Divider: React.FC<{ frame: number; fps: number; startFrame: number }> = ({
  frame,
  fps,
  startFrame,
}) => {
  const grow = spring({ frame: frame - startFrame, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        width: 1,
        height: `${Math.max(0, grow) * 220}px`,
        backgroundColor: "rgba(255,255,255,0.18)",
        alignSelf: "center",
        flexShrink: 0,
      }}
    />
  );
};

export const HOCHackStatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀 (0~20f)
  const titleAppear = spring({ frame, fps, config: { damping: 20, stiffness: 150 } });

  // 구분선 (8~25f)
  const dividerGrow = spring({ frame: frame - 8, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        padding: "0 80px",
        overflow: "hidden",
      }}
    >
      {/* 미세 그리드 배경 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,226,52,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,226,52,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* 타이틀 */}
      <div
        style={{
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * 20}px)`,
          fontSize: 26,
          fontWeight: 600,
          color: COLORS.textMuted,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          marginBottom: 20,
          position: "relative",
        }}
      >
        오늘 5시간 동안 일어난 일
      </div>

      {/* 구분선 */}
      <div
        style={{
          width: `${Math.max(0, dividerGrow) * 240}px`,
          height: 3,
          backgroundColor: COLORS.accent,
          borderRadius: 2,
          marginBottom: 60,
          boxShadow: `0 0 12px rgba(255,226,52,0.4)`,
        }}
      />

      {/* 3개 스탯 — 순차 등장 (20f 간격) */}
      <div
        style={{
          display: "flex",
          width: "100%",
          alignItems: "flex-start",
          position: "relative",
        }}
      >
        <StatCard
          frame={frame}
          fps={fps}
          value={70}
          unit="명"
          desc="참가"
          startFrame={20}
          counterDuration={50}
        />

        <Divider frame={frame} fps={fps} startFrame={55} />

        <StatCard
          frame={frame}
          fps={fps}
          value={5}
          unit="시간"
          desc="몰입"
          startFrame={65}
          counterDuration={30}
        />

        <Divider frame={frame} fps={fps} startFrame={95} />

        <StatCard
          frame={frame}
          fps={fps}
          value={70}
          unit="개"
          desc="프로젝트 완성"
          startFrame={105}
          counterDuration={50}
        />
      </div>
    </AbsoluteFill>
  );
};
