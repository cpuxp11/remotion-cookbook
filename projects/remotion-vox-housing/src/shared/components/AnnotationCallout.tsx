import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

// ─── Props ───────────────────────────────────────────────────
interface AnnotationCalloutProps extends VoxBaseProps {
  // 화살표 시작점 (데이터 포인트)
  fromX: number;
  fromY: number;
  // 화살표 끝점 (레이블 위치)
  toX: number;
  toY: number;
  label: string;
  sublabel?: string;
  style?: "modern" | "rough"; // modern=SVG dashoffset, rough=직선+각진
  arrowColor?: string;        // 기본값: theme.accent
  strokeWidth?: number;
}

// ─── 화살촉 계산 ────────────────────────────────────────────────
function arrowHead(
  x: number, y: number,
  angle: number,
  size: number,
  color: string
): React.ReactElement {
  const a1 = angle + Math.PI * 0.8;
  const a2 = angle - Math.PI * 0.8;
  const p1 = `${x + Math.cos(a1) * size},${y + Math.sin(a1) * size}`;
  const p2 = `${x + Math.cos(a2) * size},${y + Math.sin(a2) * size}`;
  return (
    <polygon points={`${x},${y} ${p1} ${p2}`} fill={color} />
  );
}

// ─── 컴포넌트 ─────────────────────────────────────────────────
export const AnnotationCallout: React.FC<AnnotationCalloutProps> = ({
  fromX, fromY, toX, toY,
  label, sublabel,
  style = "modern",
  arrowColor,
  strokeWidth = 2.5,
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens(theme, platform);

  const color = arrowColor ?? colors.accent;

  // 선 길이 계산 (반드시 실제 거리 * 1.5 이상 — 조기 누출 방지)
  const dx = toX - fromX;
  const dy = toY - fromY;
  const pathLength = Math.sqrt(dx * dx + dy * dy) * 1.5;

  // 선 그려지는 진행도
  const drawProgress = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 레이블 등장
  const labelAppear = spring({
    frame: frame - delay - 18,
    fps,
    config: SPRING.snappy,
  });

  // 화살촉 각도
  const angle = Math.atan2(toY - fromY, toX - fromX);

  // 꺾인 경로 (중간에 한 번 꺾음 — Vox 스타일)
  // 수평 먼저 → 수직으로 꺾기
  const midX = toX;
  const midY = fromY;
  const pathD = `M ${fromX} ${fromY} L ${midX} ${midY} L ${toX} ${toY}`;
  const bentLength = (Math.abs(dx) + Math.abs(dy)) * 1.5;

  return (
    <svg
      style={{
        position: "absolute",
        left: 0, top: 0,
        width: "100%", height: "100%",
        overflow: "visible",
        pointerEvents: "none",
      }}
    >
      {/* 화살표 선 */}
      {style === "modern" ? (
        <path
          d={pathD}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={bentLength}
          strokeDashoffset={bentLength * (1 - drawProgress)}
        />
      ) : (
        // rough 스타일: 직선
        <line
          x1={fromX} y1={fromY}
          x2={toX} y2={toY}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={pathLength}
          strokeDashoffset={pathLength * (1 - drawProgress)}
        />
      )}

      {/* 화살촉 (선이 거의 다 그려졌을 때 등장) */}
      {drawProgress > 0.85 && arrowHead(toX, toY, angle, 10, color)}

      {/* 레이블 박스 */}
      {labelAppear > 0.05 && (
        <foreignObject
          x={toX + (dx > 0 ? 12 : -200)}
          y={toY - 30}
          width={200}
          height={80}
          style={{ overflow: "visible" }}
        >
          <div
            style={{
              opacity: Math.max(0, labelAppear),
              transform: `translateY(${(1 - labelAppear) * 8}px)`,
              fontFamily: FONT.pretendard,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontSize: type.label,
                fontWeight: 700,
                color: color,
                lineHeight: 1.2,
              }}
            >
              {label}
            </div>
            {sublabel && (
              <div
                style={{
                  fontSize: type.caption,
                  fontWeight: 500,
                  color: colors.muted,
                  marginTop: 4,
                }}
              >
                {sublabel}
              </div>
            )}
          </div>
        </foreignObject>
      )}
    </svg>
  );
};
