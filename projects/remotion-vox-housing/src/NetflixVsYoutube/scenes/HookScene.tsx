// ============================================================
// HookScene — "28,400원" 카운터
// 둘 다 구독하면 내는 월 구독료 임팩트
// ============================================================
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Trail } from "@remotion/motion-blur";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { HOOK_STAT, NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

// ── Inner 컴포넌트: Trail이 여러 번 렌더링하므로 useCurrentFrame을 여기서 호출 ──
const CounterInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { colors, type } = getTokens("dark", "youtube");

  const countUp = interpolate(frame, [10, 80], [0, HOOK_STAT.combinedMonthlyKRW], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  });

  const formatted = Math.round(countUp).toLocaleString("ko-KR");
  const { fps } = useVideoConfig();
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

  // 서브레이블 등장 ("2025년 당신의 구독료")
  const subAppear = spring({ frame: frame - 60, fps, config: SPRING.smooth });

  // "어느 걸 선택하시겠습니까?" 등장
  const questionAppear = spring({ frame: frame - 100, fps, config: SPRING.snappy });

  // accent 라인
  const lineW = interpolate(
    spring({ frame: frame - 85, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 400]
  );

  // 브랜드 배지 등장
  const badgeAppear = spring({ frame: frame - 30, fps, config: SPRING.snappy });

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
        {/* 브랜드 배지 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 32,
            opacity: Math.max(0, badgeAppear),
            transform: `translateY(${(1 - badgeAppear) * 16}px)`,
          }}
        >
          <span
            style={{
              fontSize: type.label,
              fontWeight: 800,
              color: NETFLIX_COLOR,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.04em",
            }}
          >
            NETFLIX
          </span>
          <span
            style={{
              fontSize: type.label,
              fontWeight: 400,
              color: colors.muted,
              fontFamily: FONT.pretendard,
            }}
          >
            +
          </span>
          <span
            style={{
              fontSize: type.label,
              fontWeight: 800,
              color: YOUTUBE_COLOR,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.04em",
            }}
          >
            YOUTUBE PREMIUM
          </span>
        </div>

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
          2025년 당신의 구독료
        </div>

        {/* 메인 가격 카운터 — Trail로 잔상 */}
        <div
          style={{
            width: 900,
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

        {/* 서브 질문 */}
        <div
          style={{
            marginTop: 40,
            opacity: Math.max(0, questionAppear),
            transform: `translateY(${(1 - questionAppear) * 20}px)`,
            fontSize: type.subtitle,
            fontWeight: 700,
            color: colors.sub,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.01em",
          }}
        >
          당신은 어디에 돈을 쓰고 있나요?
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
