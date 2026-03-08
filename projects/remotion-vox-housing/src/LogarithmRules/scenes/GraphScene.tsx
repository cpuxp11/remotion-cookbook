import React from "react";
import { AbsoluteFill } from "remotion";
import { getTokens } from "../../shared/tokens";
import { GraphPlot } from "../../shared/components/GraphPlot";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { MathFormula } from "../../shared/components/MathFormula";
import { LOG_DATA } from "../data";

export const GraphScene: React.FC = () => {
  const { colors, layout, type, typeMath } = getTokens("dark", "youtube");

  const logCurve = (x: number) => (x > 0.01 ? Math.log2(x) : NaN);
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
        text="로그 함수의 그래프"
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
        formula="y = \\log_2 x"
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
            fn: logCurve,
            color: colors.accent,
            label: LOG_DATA.graphLabel,
            strokeWidth: 4,
          },
          {
            fn: xAxis,
            color: colors.muted,
            label: "y=0",
            strokeWidth: 2,
          },
        ]}
        xRange={LOG_DATA.graphXRange}
        yRange={LOG_DATA.graphYRange}
        gridLines={true}
        labels={{ x: "x", y: "y" }}
        markers={[
          {
            x: 1,
            showVertical: true,
            label: "log₂(1)=0",
            color: colors.accent,
            labelAnchor: "left",
          },
          {
            x: 2,
            showVertical: true,
            label: "log₂(2)=1",
            color: colors.accent,
            labelAnchor: "right",
          },
          {
            x: 4,
            showVertical: true,
            label: "log₂(4)=2",
            color: colors.safe,
            labelAnchor: "above",
          },
          {
            x: 8,
            showVertical: true,
            label: "log₂(8)=3",
            color: colors.safe,
            labelAnchor: "left",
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
