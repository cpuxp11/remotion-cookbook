import { AbsoluteFill } from "remotion";

export const ChromaticAberration: React.FC<{ intensity?: number }> = ({ intensity = 3 }) => (
  <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
    <AbsoluteFill
      style={{
        transform: `translateX(-${intensity}px)`,
        opacity: 0.08,
        backgroundColor: "red",
      }}
    />
    <AbsoluteFill
      style={{
        transform: `translateX(${intensity}px)`,
        opacity: 0.08,
        backgroundColor: "blue",
      }}
    />
  </AbsoluteFill>
);
