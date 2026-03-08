import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { FormulaSteps } from "../../shared/components/FormulaSteps";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { LOG_DATA } from "../data";

export const PropertiesScene: React.FC = () => {
  const { colors, layout, type, typeMath } = getTokens("dark", "youtube");

  const steps = LOG_DATA.derivationSteps.map((s) => ({
    formula: s.formula,
    label: s.label,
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
        text="로그의 4가지 핵심 성질"
        fontSize={type.title}
        fontWeight={700}
        color={colors.accent}
        theme="dark"
        platform="youtube"
        delay={0}
        align="left"
      />

      {/* Properties steps */}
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
