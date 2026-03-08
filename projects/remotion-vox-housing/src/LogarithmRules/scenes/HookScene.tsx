import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { getTokens } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { LOG_DATA } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, spring: SPRING } = getTokens("dark", "youtube");

  // Counter: 0 → 10 over first 60 frames
  const counterProgress = interpolate(frame, [0, 60], [0, 10], {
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
          fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
          lineHeight: 1,
          transform: `scale(${heroScale})`,
          opacity: Math.max(0, heroSpring),
        }}
      >
        {counterValue}
        {LOG_DATA.hookUnit}
      </div>

      {/* Main hook text */}
      <SplitTextReveal
        text={LOG_DATA.hookHeadline}
        fontSize={type.title}
        fontWeight={700}
        theme="dark"
        platform="youtube"
        delay={20}
        align="center"
      />

      {/* Subtitle */}
      <SplitTextReveal
        text={LOG_DATA.hookSubtitle}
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
