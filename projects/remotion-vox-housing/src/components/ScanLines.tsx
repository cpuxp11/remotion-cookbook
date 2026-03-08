import { AbsoluteFill } from "remotion";

export const ScanLines: React.FC<{ opacity?: number }> = ({ opacity = 0.12 }) => (
  <AbsoluteFill style={{ mixBlendMode: "overlay", opacity, pointerEvents: "none" }}>
    <svg width="100%" height="100%">
      <defs>
        <pattern
          id="scanlines"
          x="0"
          y="0"
          width="100%"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <rect width="100%" height="2" fill="black" opacity="0.6" />
          <rect y="2" width="100%" height="2" fill="transparent" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#scanlines)" />
    </svg>
  </AbsoluteFill>
);
