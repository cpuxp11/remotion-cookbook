import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { MathFormula } from "../../shared/components/MathFormula";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { LOG_DATA } from "../data";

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
      {/* Main logarithm definition formula — typewriter animation */}
      <MathFormula
        formula={LOG_DATA.formula}
        animation="typewriter"
        fontSize={typeMath.inline}
        theme="dark"
        platform="youtube"
        delay={10}
      />

      {/* Label below */}
      <SplitTextReveal
        text={LOG_DATA.formulaLabel}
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
