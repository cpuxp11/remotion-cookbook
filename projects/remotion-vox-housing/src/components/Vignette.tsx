import { AbsoluteFill } from "remotion";

export const Vignette: React.FC<{ intensity?: number }> = ({ intensity = 0.55 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,${intensity}) 100%)`,
      }}
    />
  </AbsoluteFill>
);
