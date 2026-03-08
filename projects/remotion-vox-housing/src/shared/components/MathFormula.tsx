import React, { useMemo } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import katex from "katex";
import { SPRING, FONT, getTokens, TYPE_MATH } from "../tokens";
import type { VoxBaseProps } from "../tokens";

type MathAnimation = "fadeIn" | "typewriter" | "highlight";

interface MathFormulaProps extends VoxBaseProps {
  /** LaTeX string (e.g. "E = mc^2") */
  formula: string;
  fontSize?: number;
  color?: string;
  /** Map variable names to highlight colors: { x: "#FF6B35", y: "#4ECDC4" } */
  highlightVars?: Record<string, string>;
  animation?: MathAnimation;
  /** For typewriter: how many frames per character reveal (default 2) */
  typewriterSpeed?: number;
}

/**
 * Renders a LaTeX formula using KaTeX MathML output with spring-based animation.
 * Uses MathML (Chrome native) to avoid KaTeX CSS/font loading issues in Remotion.
 */
export const MathFormula: React.FC<MathFormulaProps> = ({
  formula,
  fontSize,
  color,
  highlightVars,
  animation = "fadeIn",
  typewriterSpeed = 2,
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, typeMath } = getTokens(theme, platform);

  const size = fontSize ?? typeMath.display;
  const textColor = color ?? colors.text;

  // Inject \textcolor for highlighted variables
  const processedFormula = useMemo(() => {
    if (!highlightVars) return formula;
    let result = formula;
    for (const [varName, varColor] of Object.entries(highlightVars)) {
      const escaped = varName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(?<!\\\\)\\b${escaped}\\b`, "g");
      result = result.replace(regex, `\\textcolor{${varColor}}{${varName}}`);
    }
    return result;
  }, [formula, highlightVars]);

  // Render KaTeX to MathML string (no CSS/font dependencies)
  const katexHtml = useMemo(() => {
    try {
      return katex.renderToString(processedFormula, {
        throwOnError: false,
        displayMode: true,
        output: "mathml",
      });
    } catch {
      return `<span style="color:red">LaTeX Error</span>`;
    }
  }, [processedFormula]);

  // --- Animation values ---
  const entranceSpring = spring({
    frame: frame - delay,
    fps,
    config: SPRING.snappy,
  });
  const s = Math.max(0, entranceSpring);

  let opacity = 1;
  let scale = 1;
  let clipRight = "0%";

  switch (animation) {
    case "fadeIn": {
      opacity = s;
      scale = 0.85 + s * 0.15;
      break;
    }
    case "typewriter": {
      opacity = Math.min(1, s * 2);
      const totalChars = formula.length;
      const revealFrames = totalChars * typewriterSpeed;
      const elapsed = frame - delay;
      const revealProgress = Math.min(1, Math.max(0, elapsed / revealFrames));
      clipRight = `${(1 - revealProgress) * 100}%`;
      break;
    }
    case "highlight": {
      opacity = s;
      const glowFrame = frame - delay - 20;
      const glowSpring = spring({
        frame: glowFrame,
        fps,
        config: SPRING.bouncy,
      });
      scale = 1 + Math.max(0, glowSpring) * 0.05;
      break;
    }
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        opacity,
        transform: `scale(${scale})`,
        // Typewriter clip on OUTER wrapper — clipPath on the math element itself
        // breaks MathML sqrt layout in Remotion's Chrome
        clipPath:
          animation === "typewriter"
            ? `inset(0 ${clipRight} 0 0)`
            : undefined,
      }}
    >
      <div
        style={{
          fontSize: size,
          fontFamily: FONT.math,
          color: textColor,
          lineHeight: 1.4,
        }}
        dangerouslySetInnerHTML={{ __html: katexHtml }}
      />
    </div>
  );
};
