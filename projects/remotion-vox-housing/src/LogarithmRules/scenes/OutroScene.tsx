import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { MathFormula, SplitTextReveal, FilmGrain } from "../../shared/components";
import { LOG_DATA } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, typeMath, font } = getTokens("dark", "youtube");

  // Source fade-in
  const sourceSpring = spring({
    frame: frame - 40,
    fps,
    config: SPRING.smooth,
  });
  const sourceOpacity = Math.max(0, sourceSpring);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 56,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
      }}
    >
      {/* Main formula with fadeIn animation */}
      <MathFormula
        formula={LOG_DATA.formula}
        fontSize={typeMath.display}
        animation="fadeIn"
        theme="dark"
        platform="youtube"
        delay={0}
      />

      {/* Closing quote */}
      <SplitTextReveal
        text="수학은 세상을 이해하는 언어입니다"
        fontSize={type.subtitle}
        fontWeight={500}
        color={colors.sub}
        align="center"
        theme="dark"
        platform="youtube"
        delay={20}
      />

      {/* Source */}
      <div
        style={{
          position: "absolute",
          bottom: layout.sourceBottom,
          left: layout.padX,
          right: layout.padX,
          textAlign: "center",
          fontSize: type.caption,
          fontFamily: font.mono,
          fontWeight: 500,
          color: colors.muted,
          opacity: sourceOpacity,
        }}
      >
        출처: {LOG_DATA.source}
      </div>

      {/* Film grain overlay */}
      <FilmGrain opacity={0.05} animated={true} blendMode="overlay" />
    </AbsoluteFill>
  );
};
