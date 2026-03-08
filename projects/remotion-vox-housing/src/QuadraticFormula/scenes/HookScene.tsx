import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { getTokens } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { QUADRATIC_DATA } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, spring: SPRING } = getTokens("dark", "youtube");

  // Counter: 0% → 100% over first 60 frames
  const counterProgress = interpolate(frame, [0, 60], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const counterValue = Math.round(counterProgress);

  // Hero number entrance
  const heroSpring = spring({ frame, fps, config: SPRING.bouncy });
  const heroScale = Math.max(0, heroSpring);

  // Subtitle delay
  const subtitleDelay = 50;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        gap: 40,
      }}
    >
      {/* Counter hero number */}
      <div
        style={{
          fontSize: type.hero,
          fontWeight: 900,
          color: colors.accent,
          fontFamily: "'Apple SD Gothic Neo', 'Pretendard Variable', Pretendard, sans-serif",
          lineHeight: 1,
          transform: `scale(${heroScale})`,
          opacity: Math.max(0, heroSpring),
        }}
      >
        {counterValue}%
      </div>

      {/* Main hook text */}
      <SplitTextReveal
        text="수학 시험에 꼭 나오는 그 공식"
        fontSize={type.title}
        fontWeight={700}
        theme="dark"
        platform="youtube"
        delay={20}
        align="center"
      />

      {/* Subtitle */}
      <SplitTextReveal
        text="이것만 외우면 이차방정식 끝"
        fontSize={type.subtitle}
        fontWeight={500}
        color={colors.muted}
        theme="dark"
        platform="youtube"
        delay={subtitleDelay}
        align="center"
      />
    </AbsoluteFill>
  );
};
