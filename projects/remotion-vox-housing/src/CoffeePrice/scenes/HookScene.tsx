// ============================================================
// HookScene — 아메리카노 5,000원 카운터
// Trail(motion-blur) + noise2D 활용
// ⚠️ Trail 규칙: useCurrentFrame()은 반드시 Inner 컴포넌트 안에서!
// ============================================================
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Trail } from "@remotion/motion-blur";
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { HOOK_PRICE, HOOK_RAW_COST } from "../data";

// ── Inner 컴포넌트: Trail이 여러 번 렌더링하므로 useCurrentFrame을 여기서 호출 ──
// ⚠️ "원" 단위도 여기에 포함해야 함. Trail은 flex에서 0px 너비로 렌더되므로
//    외부에 "원"을 두면 숫자와 겹침. Inner 안에서 flex-end 배치하면 해결.
const CounterInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const countUp = interpolate(frame, [10, 80], [0, HOOK_PRICE], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  });

  const formatted = Math.round(countUp).toLocaleString("ko-KR");
  const wonAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });

  return (
    <div style={{ display: "flex", alignItems: "flex-end" }}>
      <span
        style={{
          fontSize: type.hero,
          fontWeight: 900,
          color: colors.text,
          fontFamily: FONT.pretendard,
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        {formatted}
      </span>
      <span
        style={{
          fontSize: type.impact,
          fontWeight: 700,
          color: colors.accent,
          fontFamily: FONT.pretendard,
          lineHeight: 1,
          paddingBottom: 20,
          marginLeft: 16,
          opacity: Math.max(0, wonAppear),
        }}
      >
        원
      </span>
    </div>
  );
};

// ── 메인 씬 ──────────────────────────────────────────────────
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 숫자 bounce 등장
  const numScale = spring({ frame: frame - 8, fps, config: SPRING.bouncy });

  // 서브레이블 등장 ("2025년 스타벅스 아메리카노")
  const subAppear = spring({ frame: frame - 60, fps, config: SPRING.smooth });

  // "그런데 왜 5,000원일까?" 등장
  const questionAppear = spring({ frame: frame - 100, fps, config: SPRING.snappy });

  // 원두 원가 텍스트에 noise2D 미세 떨림
  const rawCostAppear = spring({ frame: frame - 70, fps, config: SPRING.smooth });
  const wobbleX = noise2D("coffee-wobble-x", frame * 0.04, 0) * 2.5;
  const wobbleY = noise2D("coffee-wobble-y", 0, frame * 0.04) * 2.5;

  // 하단 accent 라인
  const lineW = interpolate(
    spring({ frame: frame - 85, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 360]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* 서브 레이블 */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            transform: `translateY(${(1 - subAppear) * 16}px)`,
            fontSize: type.label,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.08em",
            marginBottom: 28,
          }}
        >
          2025년 스타벅스 아메리카노
        </div>

        {/* 메인 가격 카운터 — Trail로 잔상, "원"은 CounterInner 안에 포함
             ⚠️ Trail은 내부적으로 absolute positioning → flex에서 0×0px 렌더
             → 명시적 크기를 지정해야 아래 요소와 겹치지 않음 */}
        <div
          style={{
            width: 760,
            height: 240,
            transform: `scale(${Math.max(0, numScale)})`,
            marginBottom: 16,
          }}
        >
          <Trail layers={6} lagInFrames={0.25} trailOpacity={0.4}>
            <CounterInner />
          </Trail>
        </div>

        {/* accent 언더라인 */}
        <div
          style={{
            width: lineW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
          }}
        />

        {/* 원두 원가 텍스트 (noise 떨림) */}
        <div
          style={{
            marginTop: 48,
            opacity: Math.max(0, rawCostAppear),
            transform: `translate(${wobbleX}px, ${(1 - rawCostAppear) * 20 + wobbleY}px)`,
            textAlign: "center",
            fontFamily: FONT.pretendard,
          }}
        >
          <span style={{ color: colors.muted, fontSize: type.body }}>
            원두 원가는 겨우{" "}
          </span>
          <span
            style={{
              color: colors.accent,
              fontSize: type.body,
              fontWeight: 800,
            }}
          >
            {HOOK_RAW_COST.toLocaleString("ko-KR")}원
          </span>
        </div>

        {/* "그런데 왜 5,000원일까?" */}
        <div
          style={{
            marginTop: 32,
            opacity: Math.max(0, questionAppear),
            transform: `translateY(${(1 - questionAppear) * 20}px)`,
            fontSize: type.subtitle,
            fontWeight: 700,
            color: colors.sub,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.01em",
          }}
        >
          그런데 왜 5,000원일까?
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
