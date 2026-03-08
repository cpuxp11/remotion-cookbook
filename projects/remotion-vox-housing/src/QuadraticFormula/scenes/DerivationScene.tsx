import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { FormulaSteps } from "../../shared/components/FormulaSteps";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { QUADRATIC_DATA } from "../data";

export const DerivationScene: React.FC = () => {
  const { colors, layout, type, typeMath } = getTokens("dark", "youtube");

  const steps = QUADRATIC_DATA.derivationSteps.map((s) => ({
    formula: s.formula,
    label: s.label,
    highlight: "highlight" in s ? ([...s.highlight] as string[]) : undefined,
  }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        paddingTop: layout.padY,
        paddingBottom: layout.padY,
        gap: 48,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="완전제곱식으로 유도하기"
        fontSize={type.title}
        fontWeight={700}
        color={colors.accent}
        theme="dark"
        platform="youtube"
        delay={0}
        align="left"
      />

      {/* Derivation steps */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <FormulaSteps
          steps={steps}
          staggerFrames={75}
          alignEquals={true}
          fontSize={typeMath.inline}
          theme="dark"
          platform="youtube"
          delay={30}
        />
      </div>
    </AbsoluteFill>
  );
};
