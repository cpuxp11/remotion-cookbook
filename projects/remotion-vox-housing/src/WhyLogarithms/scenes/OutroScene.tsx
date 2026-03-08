import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { MathFormula } from "../../shared/components/MathFormula";
import { WHY_LOG } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Quote (delay 30)
  const quoteSpring = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });
  const quoteOpacity = Math.max(0, quoteSpring);
  const quoteY = (1 - Math.max(0, quoteSpring)) * 40;

  // Source (delay 60)
  const sourceSpring = spring({
    frame: frame - 60,
    fps,
    config: SPRING.smooth,
  });
  const sourceOpacity = Math.max(0, sourceSpring);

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
        gap: 40,
      }}
    >
      {/* Formula */}
      <MathFormula
        formula={WHY_LOG.formula}
        animation="fadeIn"
        delay={0}
        theme="dark"
        platform="youtube"
      />

      {/* Quote */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.subtitle,
          fontWeight: 700,
          color: colors.accent,
          opacity: quoteOpacity,
          transform: `translateY(${quoteY}px)`,
          textAlign: "center",
        }}
      >
        거대한 세상을 인간의 눈높이로 바꿔주는 렌즈
      </div>

      {/* Source */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.caption,
          fontWeight: 500,
          color: colors.muted,
          opacity: sourceOpacity,
          textAlign: "center",
        }}
      >
        {WHY_LOG.source}
      </div>
    </AbsoluteFill>
  );
};
