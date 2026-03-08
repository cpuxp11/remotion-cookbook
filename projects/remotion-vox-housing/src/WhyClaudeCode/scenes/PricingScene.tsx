// ============================================================
// PricingScene — 히어로 숫자: "$100~200 /월" (피크2)
// scale 3→1, damping:8 최대 bounce, 4개 features stagger
// "이게 직원이라면?" 슬라이드인, Warm 최고 에너지
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { PRICING_HERO } from "../data";

export const PricingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 히어로 숫자 bounce (scale 3 → 1)
  const priceSpring = Math.max(0, spring({ frame: frame - 8, fps, config: SPRING.bouncy }));
  const priceScale = interpolate(priceSpring, [0, 1], [3, 1]);

  // /월 등장
  const periodAppear = Math.max(0, spring({ frame: frame - 30, fps, config: SPRING.snappy }));

  // 4개 features stagger
  const featureAppears = PRICING_HERO.features.map((_, i) =>
    Math.max(0, spring({ frame: frame - 70 - i * 12, fps, config: SPRING.snappy }))
  );

  // "이게 직원이라면?" 슬라이드인
  const punchAppear = Math.max(0, spring({ frame: frame - 170, fps, config: SPRING.bouncy }));
  const punchX = interpolate(punchAppear, [0, 1], [200, 0]);

  // accent 라인
  const lineW = Math.max(0, spring({ frame: frame - 50, fps, config: SPRING.smooth })) * 300;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 히어로 가격 */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            marginBottom: 16,
            transform: `scale(${priceScale})`,
            opacity: priceSpring,
          }}
        >
          <span
            style={{
              fontSize: type.hero,
              fontWeight: 900,
              color: colors.accent,
              fontFamily: FONT.pretendard,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            {PRICING_HERO.price}
          </span>
          <span
            style={{
              fontSize: type.impact,
              fontWeight: 700,
              color: colors.sub,
              fontFamily: FONT.pretendard,
              lineHeight: 1,
              paddingBottom: 24,
              marginLeft: 12,
              opacity: periodAppear,
            }}
          >
            {PRICING_HERO.period}
          </span>
        </div>

        {/* accent 언더라인 */}
        <div
          style={{
            width: lineW,
            height: 4,
            backgroundColor: colors.accent,
            borderRadius: 2,
            marginBottom: 48,
          }}
        />

        {/* 4개 features */}
        <div
          style={{
            display: "flex",
            gap: 32,
            marginBottom: 64,
          }}
        >
          {PRICING_HERO.features.map((feat, i) => (
            <div
              key={i}
              style={{
                opacity: featureAppears[i],
                transform: `translateY(${(1 - featureAppears[i]) * 20}px)`,
                backgroundColor: colors.surface,
                borderRadius: 12,
                padding: "16px 32px",
                border: `2px solid ${colors.border}`,
              }}
            >
              <span
                style={{
                  fontSize: type.body,
                  fontWeight: 700,
                  color: colors.text,
                  fontFamily: FONT.pretendard,
                }}
              >
                {feat}
              </span>
            </div>
          ))}
        </div>

        {/* "이게 직원이라면?" */}
        <div
          style={{
            opacity: punchAppear,
            transform: `translateX(${punchX}px)`,
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.02em",
          }}
        >
          {PRICING_HERO.punchline}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
