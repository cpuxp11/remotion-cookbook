import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { MathFormula, SplitTextReveal } from "../../shared/components";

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
        gap: 60,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
      }}
    >
      {/* Main formula */}
      <MathFormula
        formula="a^{2} + b^{2} = c^{2}"
        fontSize={typeMath.display}
        animation="fadeIn"
        highlightVars={{
          a: colors.accent,
          b: colors.blue,
          c: colors.safe,
        }}
        theme="dark"
        platform="youtube"
        delay={0}
      />

      {/* Label below */}
      <SplitTextReveal
        text="피타고라스 정리 (Pythagorean Theorem)"
        fontSize={type.label}
        fontWeight={500}
        color={colors.muted}
        align="center"
        theme="dark"
        platform="youtube"
        delay={30}
      />
    </AbsoluteFill>
  );
};
