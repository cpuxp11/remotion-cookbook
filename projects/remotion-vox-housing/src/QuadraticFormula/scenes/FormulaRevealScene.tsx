import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { MathFormula } from "../../shared/components/MathFormula";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { QUADRATIC_DATA } from "../data";

export const FormulaRevealScene: React.FC = () => {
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
        gap: 60,
      }}
    >
      {/* Main quadratic formula — inline size to prevent overflow */}
      <MathFormula
        formula={QUADRATIC_DATA.formula}
        animation="typewriter"
        fontSize={typeMath.inline}
        theme="dark"
        platform="youtube"
        delay={10}
      />

      {/* Label below */}
      <SplitTextReveal
        text="이차방정식의 근의 공식"
        fontSize={type.subtitle}
        fontWeight={700}
        color={colors.accent}
        theme="dark"
        platform="youtube"
        delay={80}
        align="center"
      />
    </AbsoluteFill>
  );
};
