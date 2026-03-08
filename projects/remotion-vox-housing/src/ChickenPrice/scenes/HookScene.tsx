import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { HOOK_PRICE, OLD_PRICE, OLD_YEAR } from "../data";

// HookScene: 0~180프레임 (6초)
// 치킨 가격 카운터가 올라가면서 쇼크
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 숫자 카운트업 (0 → 32,000)
  const countUp = interpolate(frame, [20, 90], [0, HOOK_PRICE], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  });

  // 메인 숫자 bounce 등장
  const numScale = spring({ frame: frame - 15, fps, config: SPRING.bouncy });

  // "원" 단위 등장
  const wonAppear = spring({ frame: frame - 25, fps, config: SPRING.snappy });

  // 서브텍스트 등장 ("2024년 프랜차이즈 후라이드 기준")
  const subAppear = spring({ frame: frame - 70, fps, config: SPRING.smooth });

  // "10년 전엔" 비교 텍스트 등장
  const compareAppear = spring({ frame: frame - 100, fps, config: SPRING.snappy });

  // 하단 accent 라인
  const lineW = interpolate(
    spring({ frame: frame - 80, fps, config: SPRING.smooth }),
    [0, 1], [0, 400]
  );

  const formatted = Math.round(countUp).toLocaleString("ko-KR");

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 중앙 콘텐츠 */}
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
            marginBottom: 24,
          }}
        >
          2024년 프랜차이즈 후라이드 치킨
        </div>

        {/* 메인 가격 카운터 */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            transform: `scale(${Math.max(0, numScale)})`,
          }}
        >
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
              paddingBottom: 16,
              marginLeft: 12,
              opacity: Math.max(0, wonAppear),
            }}
          >
            원
          </span>
        </div>

        {/* accent 언더라인 */}
        <div
          style={{
            width: lineW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginTop: 20,
          }}
        />

        {/* 비교 텍스트 */}
        <div
          style={{
            marginTop: 48,
            opacity: Math.max(0, compareAppear),
            transform: `translateY(${(1 - compareAppear) * 20}px)`,
            textAlign: "center",
            fontFamily: FONT.pretendard,
          }}
        >
          <span style={{ color: colors.muted, fontSize: type.body }}>
            {OLD_YEAR}년엔{" "}
          </span>
          <span
            style={{
              color: colors.accent,
              fontSize: type.body,
              fontWeight: 800,
            }}
          >
            {OLD_PRICE.toLocaleString("ko-KR")}원
          </span>
          <span style={{ color: colors.muted, fontSize: type.body }}>
            {" "}이었다
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
