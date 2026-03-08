import React, { useMemo } from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import katex from "katex";
import { SPRING, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

interface FormulaStep {
  /** LaTeX string for this step */
  formula: string;
  /** Optional label (e.g. "양변에 2를 곱하면") */
  label?: string;
  /** Variable names to highlight in this step */
  highlight?: string[];
}

interface FormulaStepsProps extends VoxBaseProps {
  steps: FormulaStep[];
  /** Frames between each step entrance (default 60) */
  staggerFrames?: number;
  /** Color for highlighted variables (default: accent) */
  highlightColor?: string;
  /** Align equals signs vertically (default true) */
  alignEquals?: boolean;
  fontSize?: number;
}

/**
 * Displays a sequence of formula derivation steps with staggered entrance.
 * Current step is accent-colored; previous steps are dimmed.
 *
 * Pattern: same as SplitTextReveal (VoxBaseProps + spring stagger).
 */
export const FormulaSteps: React.FC<FormulaStepsProps> = ({
  steps,
  staggerFrames = 60,
  highlightColor,
  alignEquals = true,
  fontSize,
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, typeMath, type } = getTokens(theme, platform);

  const size = fontSize ?? typeMath.display;
  const accentColor = highlightColor ?? colors.accent;
  const labelSize = type.label;

  // Split each formula at "=" for alignment
  const splitSteps = useMemo(() => {
    return steps.map((step) => {
      if (!alignEquals) return { left: step.formula, right: null, raw: step };
      const eqIdx = step.formula.indexOf("=");
      if (eqIdx === -1) return { left: step.formula, right: null, raw: step };
      return {
        left: step.formula.substring(0, eqIdx).trim(),
        right: step.formula.substring(eqIdx + 1).trim(),
        raw: step,
      };
    });
  }, [steps, alignEquals]);

  const renderKatex = (latex: string, highlights?: string[]) => {
    let processed = latex;
    if (highlights && highlights.length > 0) {
      for (const v of highlights) {
        const escaped = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(?<!\\\\)\\b${escaped}\\b`, "g");
        processed = processed.replace(
          regex,
          `\\textcolor{${accentColor}}{${v}}`
        );
      }
    }
    try {
      return katex.renderToString(processed, {
        throwOnError: false,
        displayMode: false,
        output: "mathml",
      });
    } catch {
      return `<span style="color:red">Error</span>`;
    }
  };

  // Determine which step is "current" (latest visible)
  const visibleCount = steps.reduce((count, _, i) => {
    const stepFrame = delay + i * staggerFrames;
    return frame >= stepFrame ? count + 1 : count;
  }, 0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: size * 0.6,
        fontFamily: FONT.math,
      }}
    >
      {splitSteps.map((split, i) => {
        const stepDelay = delay + i * staggerFrames;
        const stepSpring = spring({
          frame: frame - stepDelay,
          fps,
          config: SPRING.snappy,
        });
        const s = Math.max(0, stepSpring);

        const isCurrent = i === visibleCount - 1;
        const isPast = i < visibleCount - 1;

        // Dim past steps, accent current, hidden future
        const stepOpacity = s * (isPast ? 0.45 : 1);
        const stepColor = isCurrent ? colors.text : colors.muted;
        const y = (1 - s) * 40;

        return (
          <div
            key={i}
            style={{
              opacity: stepOpacity,
              transform: `translateY(${y}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {/* Optional label above the formula */}
            {split.raw.label && (
              <div
                style={{
                  fontSize: labelSize,
                  fontFamily: FONT.pretendard,
                  fontWeight: 500,
                  color: isCurrent ? accentColor : colors.muted,
                  paddingLeft: 4,
                }}
              >
                {split.raw.label}
              </div>
            )}

            {/* Formula row (aligned at =) */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: size,
                color: stepColor,
                gap: size * 0.2,
                whiteSpace: "nowrap",
              }}
            >
              {/* Left side */}
              <div
                style={{ textAlign: "right", flexShrink: 0 }}
                dangerouslySetInnerHTML={{
                  __html: renderKatex(split.left, split.raw.highlight),
                }}
              />

              {/* Equals sign */}
              {split.right !== null && (
                <>
                  <span
                    style={{
                      fontSize: size,
                      color: isCurrent ? accentColor : stepColor,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    =
                  </span>
                  <div
                    style={{ textAlign: "left", flexShrink: 0 }}
                    dangerouslySetInnerHTML={{
                      __html: renderKatex(split.right, split.raw.highlight),
                    }}
                  />
                </>
              )}
            </div>

            {/* Current step accent bar */}
            {isCurrent && (
              <div
                style={{
                  height: 3,
                  backgroundColor: accentColor,
                  borderRadius: 2,
                  width: `${s * 100}%`,
                  marginTop: 4,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
