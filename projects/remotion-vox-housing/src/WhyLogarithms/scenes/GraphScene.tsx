import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { MathFormula } from "../../shared/components/MathFormula";
import { GraphPlot } from "../../shared/components/GraphPlot";
import { WHY_LOG } from "../data";

export const GraphScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Bottom text (delay 80)
  const bottomSpring = spring({
    frame: frame - 80,
    fps,
    config: SPRING.snappy,
  });
  const bottomOpacity = Math.max(0, bottomSpring);
  const bottomY = (1 - Math.max(0, bottomSpring)) * 30;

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
        gap: 32,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="로그의 힘"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        delay={0}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Formula */}
      <MathFormula
        formula={WHY_LOG.graphFormula}
        animation="fadeIn"
        delay={10}
        theme="dark"
        platform="youtube"
      />

      {/* Graph */}
      <GraphPlot
        functions={[
          {
            fn: (x) => (x > 0.01 ? Math.log10(x) : NaN),
            color: colors.accent,
            label: "y = log₁₀(x)",
            strokeWidth: 4,
          },
        ]}
        xRange={[0, 1200]}
        yRange={[-1, 4]}
        markers={[
          {
            x: 1,
            label: "log(1)=0",
            labelAnchor: "left",
            color: colors.accent,
          },
          {
            x: 10,
            label: "log(10)=1",
            labelAnchor: "above",
            color: colors.accent,
          },
          {
            x: 100,
            label: "log(100)=2",
            labelAnchor: "above",
            color: colors.safe,
          },
          {
            x: 1000,
            label: "log(1000)=3",
            labelAnchor: "left",
            color: colors.safe,
          },
        ]}
        gridLines
        labels={{ x: "x", y: "y" }}
        theme="dark"
        platform="youtube"
        delay={20}
        axisDrawFrames={20}
        curveDrawFrames={50}
      />

      {/* Bottom text */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.body,
          fontWeight: 500,
          color: colors.muted,
          opacity: bottomOpacity,
          transform: `translateY(${bottomY}px)`,
        }}
      >
        폭발적 성장을 한 눈에 읽을 수 있게
      </div>
    </AbsoluteFill>
  );
};
