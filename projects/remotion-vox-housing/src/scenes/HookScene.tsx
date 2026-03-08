import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, HOOK_YEARS, HOOK_PRICE, HOOK_MONTHLY_SAVE } from "../constants";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 배경 등장
  const bgReveal = spring({ frame, fps, config: { damping: 200 } });

  // 큰 숫자 카운터: 0 → 33
  const counterProgress = interpolate(frame, [10, 100], [0, HOOK_YEARS], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayYears = Math.round(counterProgress);

  // 서브텍스트 등장
  const subAppear = spring({ frame: frame - 40, fps, config: { damping: 20, stiffness: 150 } });
  const sub2Appear = spring({ frame: frame - 70, fps, config: { damping: 20, stiffness: 150 } });
  const sub3Appear = spring({ frame: frame - 95, fps, config: { damping: 20, stiffness: 150 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* 상단 레이블 */}
      <div
        style={{
          opacity: subAppear,
          transform: `translateY(${(1 - subAppear) * 20}px)`,
          fontSize: 32,
          color: COLORS.textMuted,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: 32,
          fontWeight: 500,
        }}
      >
        서울 아파트 {HOOK_PRICE}을 사려면
      </div>

      {/* 메인 카운터 */}
      <div
        style={{
          fontSize: 280,
          fontWeight: 900,
          color: COLORS.accent,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          opacity: bgReveal,
        }}
      >
        {displayYears}
        <span style={{ fontSize: 80, color: COLORS.text, marginLeft: 16 }}>년</span>
      </div>

      {/* 서브 설명 */}
      <div
        style={{
          opacity: sub2Appear,
          transform: `translateY(${(1 - sub2Appear) * 20}px)`,
          fontSize: 36,
          color: COLORS.text,
          marginTop: 40,
          fontWeight: 400,
        }}
      >
        {HOOK_MONTHLY_SAVE}원씩 한 푼도 안 쓰고 모아야 한다
      </div>

      {/* 강조 바 */}
      <div
        style={{
          width: `${sub3Appear * 200}px`,
          height: 4,
          backgroundColor: COLORS.accent,
          marginTop: 32,
          borderRadius: 2,
        }}
      />

      {/* 하단 출처 */}
      <div
        style={{
          opacity: sub3Appear * 0.5,
          fontSize: 20,
          color: COLORS.textMuted,
          marginTop: 24,
        }}
      >
        KB부동산 · 통계청 기준 (2024)
      </div>
    </AbsoluteFill>
  );
};
