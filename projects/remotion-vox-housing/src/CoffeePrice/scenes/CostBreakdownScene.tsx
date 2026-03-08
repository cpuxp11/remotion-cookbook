// ============================================================
// CostBreakdownScene — 원가 구조 파이 차트
// @remotion/shapes makePie + 다중 세그먼트 stagger spring
// AnnotationCallout: 임대료 35% 강조
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
// @remotion/shapes: makeArc is not exported; using custom describeArc helper below
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { AnnotationCallout, FilmGrain } from "../../shared/components";
import { COFFEE_COST_BREAKDOWN } from "../data";

const PIE_CX = 680;
const PIE_CY = 540;
const PIE_R = 280;

// 각 파이 조각을 SVG arc path로 직접 그리는 헬퍼
function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export const CostBreakdownScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 파이: 단일 시계방향 sweep (0→360°) — 매끄러운 시계 바늘 효과
  const sweepProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 28, stiffness: 120 },
  });
  const totalSweep = sweepProgress * 360;

  // 범례 등장 (파이 다 나온 후)
  const legendAppear = spring({ frame: frame - 80, fps, config: SPRING.smooth });

  // AnnotationCallout 등장 (파이 후 늦게)
  const calloutDelay = 100;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill style={{ padding: "80px 160px", display: "flex", flexDirection: "column" }}>

        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 20}px)`,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
              marginBottom: 12,
            }}
          >
            5,000원의 구조
          </div>
          <div
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              fontFamily: FONT.pretendard,
              letterSpacing: "-0.02em",
            }}
          >
            커피값의{" "}
            <span style={{ color: colors.accent }}>65%</span>
            {" "}는 공간과 사람 비용
          </div>
        </div>

        {/* 메인 영역: 파이 + 범례 */}
        <div style={{ display: "flex", alignItems: "center", flex: 1, gap: 80 }}>

          {/* SVG 파이 차트 */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <svg
              width={PIE_R * 2 + 80}
              height={PIE_R * 2 + 80}
              viewBox={`${PIE_CX - PIE_R - 40} ${PIE_CY - PIE_R - 40} ${PIE_R * 2 + 80} ${PIE_R * 2 + 80}`}
              overflow="visible"
            >
              {/* 배경 원 */}
              <circle
                cx={PIE_CX}
                cy={PIE_CY}
                r={PIE_R}
                fill={colors.surface}
                opacity={0.4}
              />

              {/* 각 세그먼트 — 단일 sweep으로 시계방향 채우기 */}
              {(() => {
                let cumOffset = 0; // 12시(-90°) 기준 누적 오프셋
                return COFFEE_COST_BREAKDOWN.map((seg) => {
                  const segSweep = seg.ratio * 360;
                  const segStart = -90 + cumOffset;
                  const segEnd = -90 + cumOffset + segSweep;
                  cumOffset += segSweep;

                  // sweep이 이 세그먼트까지 도달했는지 확인
                  const visibleEnd = -90 + Math.min(cumOffset, totalSweep);
                  const visibleStart = segStart;

                  if (visibleEnd <= visibleStart + 0.5) return null;

                  const pathD = describeArc(PIE_CX, PIE_CY, PIE_R, visibleStart, visibleEnd);

                  return (
                    <path
                      key={seg.category}
                      d={pathD}
                      fill={seg.color}
                      stroke={colors.bg}
                      strokeWidth={3}
                    />
                  );
                });
              })()}

              {/* 도넛 구멍 (중앙 원) */}
              <circle
                cx={PIE_CX}
                cy={PIE_CY}
                r={PIE_R * 0.42}
                fill={colors.bg}
              />

              {/* 중앙 텍스트: "5,000원" */}
              <text
                x={PIE_CX}
                y={PIE_CY - 10}
                textAnchor="middle"
                fill={colors.text}
                fontSize={type.subtitle}
                fontWeight={900}
                fontFamily={FONT.pretendard}
              >
                5,000
              </text>
              <text
                x={PIE_CX}
                y={PIE_CY + 36}
                textAnchor="middle"
                fill={colors.muted}
                fontSize={type.caption}
                fontWeight={600}
                fontFamily={FONT.pretendard}
              >
                원
              </text>
            </svg>

            {/* AnnotationCallout: 임대료 35%
                 ⚠️ 좌표는 pixel 좌표계 사용 (parent div 기준 0~640)
                 viewBox→pixel 변환: pixelX = viewBoxX - (PIE_CX - PIE_R - 40)
                 임대료 세그먼트 중심각: -90° + 63° = -27° (12시 기준 시계방향) */}
            <AnnotationCallout
              fromX={430}
              fromY={80}
              toX={540}
              toY={30}
              label="가장 큰 비중"
              sublabel="임대료 35%"
              theme="dark"
              platform="youtube"
              delay={calloutDelay}
              arrowColor="#FF6B35"
            />
          </div>

          {/* 범례 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              opacity: Math.max(0, legendAppear),
              transform: `translateX(${(1 - legendAppear) * 24}px)`,
            }}
          >
            {COFFEE_COST_BREAKDOWN.map((seg) => (
              <div
                key={seg.category}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  fontFamily: FONT.pretendard,
                }}
              >
                {/* 색상 사각형 */}
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    backgroundColor: seg.color,
                    flexShrink: 0,
                  }}
                />
                {/* 카테고리 이름 */}
                <span
                  style={{
                    fontSize: type.body,
                    fontWeight: 600,
                    color: colors.text,
                    minWidth: 160,
                  }}
                >
                  {seg.category}
                </span>
                {/* 비율 */}
                <span
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 900,
                    color: seg.color,
                  }}
                >
                  {Math.round(seg.ratio * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
