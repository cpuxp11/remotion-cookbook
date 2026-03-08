import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Counter entrance (opacity + scale)
  const counterEntrance = spring({
    frame: frame - 10,
    fps,
    config: SPRING.snappy,
  });
  const counterEntranceVal = Math.max(0, counterEntrance);

  // Counter animation: 0 → 2500
  const counterSpring = spring({
    frame: frame - 20,
    fps,
    config: SPRING.bouncy,
  });
  const counterVal = Math.round(Math.max(0, counterSpring) * 2500);
  const formattedCounter = counterVal.toLocaleString("ko-KR");

  // Subtitle fade-in
  const subtitleSpring = spring({
    frame: frame - 60,
    fps,
    config: SPRING.snappy,
  });
  const subtitleOpacity = Math.max(0, subtitleSpring);
  const subtitleY = (1 - Math.max(0, subtitleSpring)) * 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
      }}
    >
      {/* Headline */}
      <SplitTextReveal
        text="세상에서 가장 유명한 공식"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        align="center"
        theme="dark"
        platform="youtube"
        delay={0}
      />

      {/* Hero counter */}
      <div
        style={{
          fontSize: type.hero,
          fontWeight: 900,
          color: colors.accent,
          fontFamily: font.pretendard,
          lineHeight: 1,
          letterSpacing: "-4px",
          opacity: counterEntranceVal,
          transform: `scale(${0.8 + counterEntranceVal * 0.2})`,
        }}
      >
        {formattedCounter}년
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontSize: type.subtitle,
          fontWeight: 500,
          color: colors.muted,
          fontFamily: font.pretendard,
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          textAlign: "center",
        }}
      >
        피타고라스 정리의 역사
      </div>
    </AbsoluteFill>
  );
};
