import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { MathFormula, SplitTextReveal, FilmGrain } from "../../shared/components";
import { PYTHAGORAS_DATA } from "../data";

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
      {/* Formula with highlight animation */}
      <MathFormula
        formula="a^{2} + b^{2} = c^{2}"
        fontSize={typeMath.display}
        animation="highlight"
        highlightVars={{
          a: colors.accent,
          b: colors.blue,
          c: colors.safe,
        }}
        theme="dark"
        platform="youtube"
        delay={0}
      />

      {/* Closing quote */}
      <SplitTextReveal
        text="수학의 아름다움은 단순함에 있다"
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
        출처: {PYTHAGORAS_DATA.source}
      </div>

      {/* Film grain overlay */}
      <FilmGrain opacity={0.05} animated={true} blendMode="overlay" />
    </AbsoluteFill>
  );
};
