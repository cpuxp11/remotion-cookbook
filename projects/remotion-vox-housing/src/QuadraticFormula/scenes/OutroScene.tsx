import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { MathFormula } from "../../shared/components/MathFormula";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { FilmGrain } from "../../shared/components/FilmGrain";
import { QUADRATIC_DATA } from "../data";

export const OutroScene: React.FC = () => {
  const { colors, layout, type, typeMath } = getTokens("dark", "youtube");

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
        gap: 48,
      }}
    >
      {/* Final formula with highlight animation */}
      <MathFormula
        formula={QUADRATIC_DATA.formula}
        animation="highlight"
        fontSize={typeMath.display}
        color={colors.accent}
        theme="dark"
        platform="youtube"
        delay={10}
      />

      {/* Closing statement */}
      <SplitTextReveal
        text="공식 하나로 모든 이차방정식을 풀 수 있다"
        fontSize={type.subtitle}
        fontWeight={600}
        color={colors.text}
        theme="dark"
        platform="youtube"
        delay={40}
        align="center"
      />

      {/* Source credit */}
      <div
        style={{
          position: "absolute",
          bottom: layout.sourceBottom,
          right: layout.padX,
          fontSize: type.caption,
          color: colors.muted,
          fontFamily: "'Apple SD Gothic Neo', 'Pretendard Variable', Pretendard, sans-serif",
          fontWeight: 500,
        }}
      >
        출처: {QUADRATIC_DATA.source}
      </div>

      {/* Film grain overlay */}
      <FilmGrain opacity={0.05} animated={true} blendMode="overlay" />
    </AbsoluteFill>
  );
};
