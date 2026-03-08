import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

interface VoxLabelProps {
  children: React.ReactNode;
  delay?: number;
  color?: string;
  fontSize?: number;
}

export const VoxLabel: React.FC<VoxLabelProps> = ({
  children,
  delay = 0,
  color = COLORS.accent,
  fontSize = 28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  return (
    <span
      style={{
        display: "inline-block",
        color,
        fontSize,
        fontWeight: 700,
        opacity: appear,
        transform: `translateY(${(1 - appear) * 12}px)`,
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {children}
    </span>
  );
};
