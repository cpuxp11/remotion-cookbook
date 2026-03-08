import React, { useMemo } from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { SPRING, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

interface FunctionDef {
  /** Pure function (x) => y */
  fn: (x: number) => number;
  color?: string;
  label?: string;
  strokeWidth?: number;
}

interface PointMarker {
  x: number;
  /** Show vertical dashed line at this x */
  showVertical?: boolean;
  /** Label to display at the point */
  label?: string;
  color?: string;
  /** Label position relative to the dot (default: "above") */
  labelAnchor?: "above" | "left" | "right";
}

interface GraphPlotProps extends VoxBaseProps {
  /** Array of functions to plot */
  functions: FunctionDef[];
  /** X axis range [min, max] */
  xRange: [number, number];
  /** Y axis range [min, max] */
  yRange: [number, number];
  /** Show grid lines (default true) */
  gridLines?: boolean;
  /** Axis labels */
  labels?: { x?: string; y?: string };
  /** Points to highlight on the graph */
  markers?: PointMarker[];
  /** SVG viewBox width (default from layout) */
  width?: number;
  /** SVG viewBox height (default from layout) */
  height?: number;
  /** Padding inside the plot area */
  padding?: number;
  /** Frames for axis draw animation (default 20) */
  axisDrawFrames?: number;
  /** Frames for curve draw animation (default 40) */
  curveDrawFrames?: number;
}

/**
 * SVG-based function graph with animated axis draw → grid appear → curve trace.
 * Uses @remotion/paths evolvePath() for curve drawing (same pattern as PriceHistoryScene).
 */
export const GraphPlot: React.FC<GraphPlotProps> = ({
  functions,
  xRange,
  yRange,
  gridLines = true,
  labels,
  markers,
  width: customWidth,
  height: customHeight,
  padding = 80,
  axisDrawFrames = 20,
  curveDrawFrames = 40,
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens(theme, platform);

  const W = customWidth ?? layout.width * 0.7;
  const H = customHeight ?? layout.height * 0.6;
  const plotLeft = padding;
  const plotTop = padding;
  const plotW = W - padding * 2;
  const plotH = H - padding * 2;

  // Coordinate mapping: data → SVG
  const toSvgX = (x: number) =>
    plotLeft + ((x - xRange[0]) / (xRange[1] - xRange[0])) * plotW;
  const toSvgY = (y: number) =>
    plotTop + plotH - ((y - yRange[0]) / (yRange[1] - yRange[0])) * plotH;

  // --- Animation progress ---
  const axisProgress = interpolate(
    frame - delay,
    [0, axisDrawFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const gridSpring = spring({
    frame: frame - delay - axisDrawFrames,
    fps,
    config: SPRING.smooth,
  });
  const gridOpacity = Math.max(0, gridSpring) * 0.3;

  // --- Build grid lines ---
  const xTicks = useMemo(() => {
    const step = niceStep(xRange[0], xRange[1]);
    const ticks: number[] = [];
    for (
      let v = Math.ceil(xRange[0] / step) * step;
      v <= xRange[1];
      v += step
    ) {
      ticks.push(v);
    }
    return ticks;
  }, [xRange]);

  const yTicks = useMemo(() => {
    const step = niceStep(yRange[0], yRange[1]);
    const ticks: number[] = [];
    for (
      let v = Math.ceil(yRange[0] / step) * step;
      v <= yRange[1];
      v += step
    ) {
      ticks.push(v);
    }
    return ticks;
  }, [yRange]);

  // --- Build function paths ---
  // Handles NaN/Infinity by breaking into separate sub-paths (M segments)
  const curvePaths = useMemo(() => {
    const SAMPLES = 200;
    return functions.map((def) => {
      const points: string[] = [];
      let inSegment = false;
      for (let i = 0; i <= SAMPLES; i++) {
        const x = xRange[0] + (i / SAMPLES) * (xRange[1] - xRange[0]);
        const y = def.fn(x);
        if (!Number.isFinite(y)) {
          inSegment = false;
          continue;
        }
        const sx = toSvgX(x);
        const sy = toSvgY(Math.max(yRange[0], Math.min(yRange[1], y)));
        points.push(`${inSegment ? "L" : "M"} ${sx.toFixed(2)} ${sy.toFixed(2)}`);
        inSegment = true;
      }
      // Fallback: if no valid points, return a zero-length path at origin
      return points.length > 0 ? points.join(" ") : `M ${plotLeft} ${plotTop + plotH}`;
    });
  }, [functions, xRange, yRange, plotLeft, plotTop, plotW, plotH]);

  // Axis paths
  const xAxisPath = `M ${plotLeft} ${plotTop + plotH} L ${plotLeft + plotW} ${plotTop + plotH}`;
  const yAxisPath = `M ${plotLeft} ${plotTop + plotH} L ${plotLeft} ${plotTop}`;
  const xAxisLen = plotW;
  const yAxisLen = plotH;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: "visible" }}
    >
      {/* Grid lines */}
      {gridLines && (
        <g opacity={gridOpacity}>
          {xTicks.map((v) => {
            const sx = toSvgX(v);
            return (
              <line
                key={`gx-${v}`}
                x1={sx}
                y1={plotTop}
                x2={sx}
                y2={plotTop + plotH}
                stroke={colors.border}
                strokeWidth={1}
              />
            );
          })}
          {yTicks.map((v) => {
            const sy = toSvgY(v);
            return (
              <line
                key={`gy-${v}`}
                x1={plotLeft}
                y1={sy}
                x2={plotLeft + plotW}
                y2={sy}
                stroke={colors.border}
                strokeWidth={1}
              />
            );
          })}
        </g>
      )}

      {/* X axis */}
      <path
        d={xAxisPath}
        stroke={colors.text}
        strokeWidth={2.5}
        fill="none"
        strokeDasharray={xAxisLen}
        strokeDashoffset={xAxisLen * (1 - axisProgress)}
      />

      {/* Y axis */}
      <path
        d={yAxisPath}
        stroke={colors.text}
        strokeWidth={2.5}
        fill="none"
        strokeDasharray={yAxisLen}
        strokeDashoffset={yAxisLen * (1 - axisProgress)}
      />

      {/* Tick labels (appear with grid) */}
      <g opacity={Math.max(0, gridSpring)}>
        {xTicks.map((v) => (
          <text
            key={`lx-${v}`}
            x={toSvgX(v)}
            y={plotTop + plotH + type.caption * 1.2}
            textAnchor="middle"
            fontSize={type.caption}
            fontFamily={FONT.mono}
            fontWeight={500}
            fill={colors.muted}
          >
            {formatTick(v)}
          </text>
        ))}
        {yTicks.map((v) => (
          <text
            key={`ly-${v}`}
            x={plotLeft - 12}
            y={toSvgY(v) + type.caption * 0.35}
            textAnchor="end"
            fontSize={type.caption}
            fontFamily={FONT.mono}
            fontWeight={500}
            fill={colors.muted}
          >
            {formatTick(v)}
          </text>
        ))}
      </g>

      {/* Axis labels */}
      {labels?.x && (
        <text
          x={plotLeft + plotW / 2}
          y={H - 10}
          textAnchor="middle"
          fontSize={type.label}
          fontFamily={FONT.pretendard}
          fontWeight={600}
          fill={colors.text}
          opacity={Math.max(0, gridSpring)}
        >
          {labels.x}
        </text>
      )}
      {labels?.y && (
        <text
          x={20}
          y={plotTop + 4}
          textAnchor="start"
          fontSize={type.label}
          fontFamily={FONT.pretendard}
          fontWeight={600}
          fill={colors.text}
          opacity={Math.max(0, gridSpring)}
        >
          {labels.y}
        </text>
      )}

      {/* Function curves */}
      {curvePaths.map((pathD, i) => {
        const curveDelay = delay + axisDrawFrames + 10 + i * 15;
        const curveProgress = interpolate(
          frame - curveDelay,
          [0, curveDrawFrames],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const pathLen = getLength(pathD);
        const { strokeDasharray, strokeDashoffset } = evolvePath(
          curveProgress,
          pathD
        );
        const fnDef = functions[i];

        return (
          <path
            key={`fn-${i}`}
            d={pathD}
            fill="none"
            stroke={fnDef.color ?? colors.accent}
            strokeWidth={fnDef.strokeWidth ?? 4}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
          />
        );
      })}

      {/* Function labels */}
      {functions.map((fnDef, i) => {
        if (!fnDef.label) return null;
        const curveDelay = delay + axisDrawFrames + 10 + i * 15;
        const labelSpring = spring({
          frame: frame - curveDelay - curveDrawFrames,
          fps,
          config: SPRING.snappy,
        });
        const labelOpacity = Math.max(0, labelSpring);
        // Place label at right end of curve
        const endX = toSvgX(xRange[1]);
        const endY = toSvgY(
          Math.max(
            yRange[0],
            Math.min(yRange[1], fnDef.fn(xRange[1]))
          )
        );
        return (
          <text
            key={`label-${i}`}
            x={endX + 10}
            y={endY + type.caption * 0.35}
            fontSize={type.caption}
            fontFamily={FONT.pretendard}
            fontWeight={600}
            fill={fnDef.color ?? colors.accent}
            opacity={labelOpacity}
          >
            {fnDef.label}
          </text>
        );
      })}

      {/* Point markers */}
      {markers?.map((m, i) => {
        const markerDelay =
          delay + axisDrawFrames + curveDrawFrames + 10 + i * 10;
        const markerSpring = spring({
          frame: frame - markerDelay,
          fps,
          config: SPRING.bouncy,
        });
        const ms = Math.max(0, markerSpring);
        const sx = toSvgX(m.x);
        // Find Y from first function
        const yVal = functions[0]?.fn(m.x) ?? 0;
        const sy = toSvgY(Math.max(yRange[0], Math.min(yRange[1], yVal)));
        const dotColor = m.color ?? colors.accent;

        return (
          <g key={`marker-${i}`} opacity={ms}>
            {/* Vertical dashed line */}
            {m.showVertical && (
              <line
                x1={sx}
                y1={sy}
                x2={sx}
                y2={plotTop + plotH}
                stroke={dotColor}
                strokeWidth={1.5}
                strokeDasharray="6 4"
                opacity={0.6}
              />
            )}
            {/* Dot */}
            <circle
              cx={sx}
              cy={sy}
              r={8 * ms}
              fill={dotColor}
              stroke={colors.bg}
              strokeWidth={2}
            />
            {/* Label with background pill */}
            {m.label && (() => {
              const anchor = m.labelAnchor ?? "above";
              const pad = 8;
              const charW = type.caption * 0.55;
              const textW = m.label.length * charW;
              const pillW = textW + pad * 2;
              const pillH = type.caption + pad * 2;
              // Position offsets based on anchor direction
              const oX = anchor === "left" ? -(pillW / 2 + 16)
                       : anchor === "right" ? (pillW / 2 + 16)
                       : 0;
              const oY = anchor === "above" ? -(pillH / 2 + 18) : 0;
              const tX = sx + oX;
              const tY = sy + oY;
              return (
                <>
                  <rect
                    x={tX - pillW / 2}
                    y={tY - pillH / 2}
                    width={pillW}
                    height={pillH}
                    rx={8}
                    fill={colors.bg}
                    stroke={dotColor}
                    strokeWidth={1.5}
                    opacity={0.95}
                  />
                  <text
                    x={tX}
                    y={tY + type.caption * 0.35}
                    textAnchor="middle"
                    fontSize={type.caption}
                    fontFamily={FONT.pretendard}
                    fontWeight={600}
                    fill={dotColor}
                  >
                    {m.label}
                  </text>
                </>
              );
            })()}
          </g>
        );
      })}
    </svg>
  );
};

// --- Helpers ---

/** Calculate a "nice" tick step for an axis range */
function niceStep(min: number, max: number, targetTicks = 5): number {
  const range = max - min;
  const rough = range / targetTicks;
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const residual = rough / mag;
  if (residual <= 1.5) return mag;
  if (residual <= 3) return 2 * mag;
  if (residual <= 7) return 5 * mag;
  return 10 * mag;
}

/** Format tick value (remove trailing zeros) */
function formatTick(v: number): string {
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1).replace(/\.0$/, "");
}
