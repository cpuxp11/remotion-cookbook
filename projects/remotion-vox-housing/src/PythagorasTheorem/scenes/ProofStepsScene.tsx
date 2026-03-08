import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { FormulaSteps, SplitTextReveal } from "../../shared/components";
import { PYTHAGORAS_DATA } from "../data";

export const ProofStepsScene: React.FC = () => {
  const { colors, layout, type } = getTokens("dark", "youtube");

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
      {/* Title */}
      <SplitTextReveal
        text="3-4-5 삼각형으로 증명"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        align="center"
        theme="dark"
        platform="youtube"
        delay={0}
      />

      {/* Steps */}
      <FormulaSteps
        steps={PYTHAGORAS_DATA.steps.map((s) => ({
          formula: s.formula,
          label: s.label,
          highlight: "highlight" in s ? ([...s.highlight] as string[]) : undefined,
        }))}
        staggerFrames={60}
        alignEquals={true}
        theme="dark"
        platform="youtube"
        delay={30}
      />
    </AbsoluteFill>
  );
};
