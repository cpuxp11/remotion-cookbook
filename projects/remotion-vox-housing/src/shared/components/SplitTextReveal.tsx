import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

interface SplitTextRevealProps extends VoxBaseProps {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  staggerFrames?: number; // 단어 간 지연 (기본 4프레임)
  align?: "left" | "center" | "right";
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  fontSize,
  fontWeight = 700,
  color,
  staggerFrames = 4,
  align = "left",
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens(theme, platform);

  const words = text.split(" ");
  const size = fontSize ?? type.title;
  const textColor = color ?? colors.text;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap" as const,
        gap: `0 ${size * 0.28}px`,
        justifyContent:
          align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start",
        fontFamily: FONT.pretendard,
        lineHeight: 1.25,
      }}
    >
      {words.map((word, i) => {
        const wordSpring = spring({
          frame: frame - delay - i * staggerFrames,
          fps,
          config: SPRING.snappy,
        });
        const y = (1 - wordSpring) * 60;
        const opacity = Math.max(0, wordSpring);

        return (
          // overflow:hidden이 "마스크" 역할 → 인쇄체 느낌
          <span
            key={i}
            style={{
              display: "inline-block",
              overflow: "hidden",
              lineHeight: 1.35,
            }}
          >
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${y}px)`,
                opacity,
                fontSize: size,
                fontWeight,
                color: textColor,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
