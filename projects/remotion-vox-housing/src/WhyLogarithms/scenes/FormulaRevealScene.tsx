import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { MathFormula } from "../../shared/components/MathFormula";
import { WHY_LOG } from "../data";

export const FormulaRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, typeMath, font } = getTokens("dark", "youtube");

  // Meaning text (delay 60)
  const meaningSpring = spring({
    frame: frame - 60,
    fps,
    config: SPRING.snappy,
  });
  const meaningOpacity = Math.max(0, meaningSpring);
  const meaningY = (1 - Math.max(0, meaningSpring)) * 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        paddingTop: layout.padY,
        paddingBottom: layout.padY,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 64,
      }}
    >
      {/* Center formula */}
      <MathFormula
        formula={WHY_LOG.formula}
        animation="typewriter"
        fontSize={typeMath.inline}
        color={colors.text}
        delay={0}
        theme="dark"
        platform="youtube"
      />

      {/* Formula meaning below */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.subtitle,
          fontWeight: 600,
          color: colors.muted,
          opacity: meaningOpacity,
          transform: `translateY(${meaningY}px)`,
          textAlign: "center",
        }}
      >
        {WHY_LOG.formulaMeaning}
      </div>
    </AbsoluteFill>
  );
};
