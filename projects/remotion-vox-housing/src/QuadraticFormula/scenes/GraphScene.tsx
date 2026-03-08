import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { GraphPlot } from "../../shared/components/GraphPlot";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { MathFormula } from "../../shared/components/MathFormula";

export const GraphScene: React.FC = () => {
  const { colors, layout, type, typeMath } = getTokens("dark", "youtube");

  const parabola = (x: number) => x * x - 5 * x + 6;
  const xAxis = (_x: number) => 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        paddingTop: layout.padY,
        paddingBottom: layout.padY,
        gap: 32,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="포물선과 두 근"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        theme="dark"
        platform="youtube"
        delay={0}
        align="center"
      />

      {/* Formula label */}
      <MathFormula
        formula="f(x) = x^2 - 5x + 6"
        animation="fadeIn"
        fontSize={typeMath.inline}
        theme="dark"
        platform="youtube"
        delay={20}
      />

      {/* Graph */}
      <GraphPlot
        functions={[
          {
            fn: parabola,
            color: colors.accent,
            label: "f(x) = x²-5x+6",
            strokeWidth: 4,
          },
          {
            fn: xAxis,
            color: colors.muted,
            label: "y=0",
            strokeWidth: 2,
          },
        ]}
        xRange={[-1, 7]}
        yRange={[-2, 8]}
        gridLines={true}
        labels={{ x: "x", y: "f(x)" }}
        markers={[
          {
            x: 2,
            showVertical: true,
            label: "x=2",
            color: colors.accent,
          },
          {
            x: 3,
            showVertical: true,
            label: "x=3",
            color: colors.accent,
          },
        ]}
        theme="dark"
        platform="youtube"
        delay={10}
        axisDrawFrames={20}
        curveDrawFrames={50}
      />
    </AbsoluteFill>
  );
};
