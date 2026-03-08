import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface Props {
  text: string;
  subtitle?: string;
  fadeIn?: number;
  fadeOut?: number;
  durationInFrames: number;
}

export const Title: React.FC<Props> = ({
  text,
  subtitle,
  fadeIn = 15,
  fadeOut = 15,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, fadeIn, durationInFrames - fadeOut, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const translateY = interpolate(frame, [0, fadeIn], [20, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          fontSize: 64,
          fontWeight: 800,
          color: "#2d1b0e",
          fontFamily: "Inter, system-ui, sans-serif",
          letterSpacing: -2,
        }}
      >
        {text}
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: "#8b6f47",
            fontFamily: "Inter, system-ui, sans-serif",
            marginTop: 8,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
