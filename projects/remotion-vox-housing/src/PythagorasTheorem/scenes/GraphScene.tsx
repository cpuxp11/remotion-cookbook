import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { GraphPlot, SplitTextReveal } from "../../shared/components";

export const GraphScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  // Triangle overlay fade-in
  const triSpring = spring({
    frame: frame - 60,
    fps,
    config: SPRING.snappy,
  });
  const triOpacity = Math.max(0, triSpring);

  // SVG plot dimensions
  const plotW = 800;
  const plotH = 600;
  const padding = 80;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="3-4-5 직각삼각형 시각화"
        fontSize={type.subtitle}
        fontWeight={700}
        color={colors.text}
        align="center"
        theme="dark"
        platform="youtube"
        delay={0}
      />

      {/* Graph */}
      <div style={{ position: "relative" }}>
        <GraphPlot
          functions={[
            {
              fn: (x: number) => Math.sqrt(Math.max(0, 25 - x * x)),
              color: colors.accent,
              label: "x²+y²=25",
              strokeWidth: 3,
            },
          ]}
          xRange={[-1, 6]}
          yRange={[-1, 6]}
          gridLines={true}
          labels={{ x: "a", y: "b" }}
          markers={[
            { x: 3, showVertical: true, label: "a=3", color: colors.accent },
            { x: 0, label: "원점", color: colors.muted },
          ]}
          width={plotW}
          height={plotH}
          padding={padding}
          axisDrawFrames={20}
          curveDrawFrames={40}
          theme="dark"
          platform="youtube"
          delay={20}
        />

        {/* Right-triangle overlay drawn in SVG coordinates */}
        {(() => {
          // Map data coords to SVG coords (must match GraphPlot internals)
          const plotLeft = padding;
          const plotTop = padding;
          const plotActualW = plotW - padding * 2;
          const plotActualH = plotH - padding * 2;
          const xMin = -1, xMax = 6, yMin = -1, yMax = 6;
          const toX = (x: number) =>
            plotLeft + ((x - xMin) / (xMax - xMin)) * plotActualW;
          const toY = (y: number) =>
            plotTop + plotActualH - ((y - yMin) / (yMax - yMin)) * plotActualH;

          const p0 = { x: toX(0), y: toY(0) };
          const p1 = { x: toX(3), y: toY(0) };
          const p2 = { x: toX(3), y: toY(4) };
          const pts = `${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`;

          return (
            <svg
              width={plotW}
              height={plotH}
              viewBox={`0 0 ${plotW} ${plotH}`}
              style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
            >
              {/* Triangle fill */}
              <polygon
                points={pts}
                fill={colors.blue}
                fillOpacity={0.15 * triOpacity}
                stroke={colors.blue}
                strokeWidth={2.5}
                strokeOpacity={triOpacity}
              />
              {/* Right-angle box */}
              <rect
                x={p1.x - 14}
                y={p1.y - 14}
                width={14}
                height={14}
                fill="none"
                stroke={colors.blue}
                strokeWidth={1.5}
                opacity={triOpacity}
              />
              {/* Side labels */}
              <text
                x={(p0.x + p1.x) / 2}
                y={p1.y + 36}
                textAnchor="middle"
                fontSize={type.label}
                fontWeight={700}
                fill={colors.accent}
                opacity={triOpacity}
              >
                a = 3
              </text>
              <text
                x={p2.x + 36}
                y={(p1.y + p2.y) / 2}
                textAnchor="start"
                fontSize={type.label}
                fontWeight={700}
                fill={colors.safe}
                opacity={triOpacity}
              >
                b = 4
              </text>
              <text
                x={(p0.x + p2.x) / 2 - 50}
                y={(p0.y + p2.y) / 2 - 16}
                textAnchor="middle"
                fontSize={type.label}
                fontWeight={700}
                fill={colors.text}
                opacity={triOpacity}
              >
                c = 5
              </text>
            </svg>
          );
        })()}
      </div>
    </AbsoluteFill>
  );
};
