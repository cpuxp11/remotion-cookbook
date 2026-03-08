import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { THEME, SPRING, TYPE, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";
import { spring } from "remotion";
import { useVideoConfig } from "remotion";

// ─── Props ───────────────────────────────────────────────────
interface WaffleChartProps extends VoxBaseProps {
  total: number;       // 전체 칸 수 (보통 100)
  highlighted: number; // 강조할 칸 수
  label?: string;      // 하단 설명 레이블
  gridCols?: number;   // 가로 칸 수 (기본 10)
  cellSize?: number;   // 각 셀 크기 px (기본 자동)
  icon?: "square" | "circle" | "person"; // 셀 모양
}

// ─── Person SVG 아이콘 (사람 실루엣) ────────────────────────────
const PersonIcon: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <circle cx="12" cy="6" r="3.5" />
    <path d="M12 11c-4 0-7 2-7 4.5V18h14v-2.5c0-2.5-3-4.5-7-4.5z" />
  </svg>
);

// ─── 컴포넌트 ─────────────────────────────────────────────────
export const WaffleChart: React.FC<WaffleChartProps> = ({
  total = 100,
  highlighted,
  label,
  gridCols = 10,
  cellSize,
  icon = "square",
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens(theme, platform);

  const gridRows = Math.ceil(total / gridCols);
  const autoSize = platform === "youtube" ? 56 : 44;
  const size = cellSize ?? autoSize;
  const gap = Math.round(size * 0.18);

  // 칸이 순차적으로 채워지는 애니메이션 (0 → highlighted, 60프레임)
  const fillProgress = interpolate(
    frame - delay,
    [0, 60],
    [0, highlighted],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const filledCount = Math.round(fillProgress);

  // 전체 그리드 opacity 등장
  const appear = spring({ frame: frame - delay, fps, config: SPRING.snappy });

  // 레이블 등장
  const labelAppear = spring({
    frame: frame - delay - 50,
    fps,
    config: SPRING.smooth,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
        opacity: appear,
        transform: `scale(${0.9 + appear * 0.1})`,
      }}
    >
      {/* 그리드 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${gridCols}, ${size}px)`,
          gap: gap,
        }}
      >
        {Array.from({ length: total }, (_, i) => {
          const isFilled = i < filledCount;
          // 마지막으로 채워진 셀은 펄스 효과
          const isEdge = i === filledCount - 1;
          const pulse = isEdge
            ? 1 + Math.sin((frame - delay) * 0.4) * 0.08
            : 1;

          const cellColor = isFilled ? colors.accent : colors.surface;

          if (icon === "person") {
            return (
              <div
                key={i}
                style={{
                  width: size,
                  height: size,
                  transform: `scale(${pulse})`,
                  transition: "none",
                }}
              >
                <PersonIcon color={cellColor} size={size} />
              </div>
            );
          }

          return (
            <div
              key={i}
              style={{
                width: size,
                height: size,
                borderRadius: icon === "circle" ? "50%" : size * 0.12,
                backgroundColor: cellColor,
                transform: `scale(${pulse})`,
                transition: "none",
              }}
            />
          );
        })}
      </div>

      {/* 레이블 */}
      {label && (
        <div
          style={{
            opacity: Math.max(0, labelAppear),
            transform: `translateY(${(1 - labelAppear) * 12}px)`,
            fontSize: type.label,
            fontWeight: 600,
            color: colors.text,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span style={{ color: colors.accent, fontWeight: 800 }}>
            {highlighted}
          </span>
          <span style={{ color: colors.muted }}> / {total} </span>
          {label}
        </div>
      )}
    </div>
  );
};
