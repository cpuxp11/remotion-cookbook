import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

interface SplitScreenProps extends VoxBaseProps {
  left: React.ReactNode;
  right: React.ReactNode;
  leftLabel?: string;
  rightLabel?: string;
  // 분할 비율: 0.5 = 정중앙, 0.4 = 왼쪽 좁게
  splitRatio?: number;
  // 분할선 색상
  dividerColor?: string;
  showDivider?: boolean;
  // 애니메이션: "reveal" = 오른쪽이 왼→오 reveal, "simultaneous" = 동시
  animation?: "reveal" | "simultaneous";
}

export const SplitScreen: React.FC<SplitScreenProps> = ({
  left,
  right,
  leftLabel,
  rightLabel,
  splitRatio = 0.5,
  dividerColor,
  showDivider = true,
  animation = "reveal",
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens(theme, platform);

  const W = layout.width;
  const H = layout.height;
  const splitX = W * splitRatio;
  const divColor = dividerColor ?? colors.accent;

  // 오른쪽 패널 reveal (왼→오 wipe)
  const revealProgress = spring({
    frame: frame - delay,
    fps,
    config: animation === "reveal" ? SPRING.snappy : SPRING.smooth,
  });
  const clipRight = interpolate(Math.max(0, revealProgress), [0, 1], [0, W - splitX]);

  // 왼쪽은 항상 보임 (simultaneous면 같이 fade)
  const leftOpacity = animation === "simultaneous"
    ? Math.max(0, spring({ frame: frame - delay, fps, config: SPRING.smooth }))
    : 1;

  // 레이블 등장
  const labelAppear = spring({ frame: frame - delay - 10, fps, config: SPRING.smooth });

  return (
    <div style={{ position: "relative", width: W, height: H }}>
      {/* 왼쪽 패널 */}
      <div
        style={{
          position: "absolute",
          left: 0, top: 0,
          width: splitX, height: H,
          overflow: "hidden",
          opacity: leftOpacity,
        }}
      >
        {left}

        {leftLabel && (
          <div
            style={{
              position: "absolute",
              left: layout.padX,
              bottom: layout.padY,
              fontSize: type.label,
              fontWeight: 700,
              color: colors.text,
              opacity: Math.max(0, labelAppear),
              backgroundColor: `${colors.bg}CC`,
              padding: "6px 16px",
              borderRadius: 4,
            }}
          >
            {leftLabel}
          </div>
        )}
      </div>

      {/* 오른쪽 패널 (clipPath으로 reveal) */}
      <div
        style={{
          position: "absolute",
          left: splitX, top: 0,
          width: W - splitX, height: H,
          overflow: "hidden",
          clipPath: `inset(0 ${W - splitX - clipRight}px 0 0)`,
        }}
      >
        {right}

        {rightLabel && (
          <div
            style={{
              position: "absolute",
              left: layout.padX,
              bottom: layout.padY,
              fontSize: type.label,
              fontWeight: 700,
              color: colors.text,
              opacity: Math.max(0, labelAppear),
              backgroundColor: `${colors.bg}CC`,
              padding: "6px 16px",
              borderRadius: 4,
            }}
          >
            {rightLabel}
          </div>
        )}
      </div>

      {/* 구분선 */}
      {showDivider && (
        <div
          style={{
            position: "absolute",
            left: splitX - 2,
            top: 0,
            width: 4,
            height: H,
            backgroundColor: divColor,
            opacity: Math.max(0, revealProgress),
          }}
        />
      )}
    </div>
  );
};
