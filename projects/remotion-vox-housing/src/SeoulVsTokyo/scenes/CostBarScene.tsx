// ============================================================
// CostBarScene — 양방향 바 차트 (서울 vs 도쿄 USD 비교)
// CoffeePrice의 파이차트/라인차트와 완전히 다른 비주얼
// 중앙 기준선에서 좌(서울)/우(도쿄) 양방향 바 그래프
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { AnnotationCallout, FilmGrain } from "../../shared/components";
import { COST_BARS, SEOUL_COLOR, TOKYO_COLOR } from "../data";

const CENTER_X = 960; // 1920/2
const BAR_HEIGHT = 56;
const BAR_GAP = 40;
const START_Y = 320;
const MAX_BAR_W = 600; // 한 쪽 최대 길이

export const CostBarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 최대값 (스케일 기준)
  const maxVal = Math.max(
    ...COST_BARS.map((b) => Math.max(b.seoul, b.tokyo))
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{ padding: "80px 160px", display: "flex", flexDirection: "column" }}
      >
        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
            marginBottom: 16,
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
            USD 기준 월간 비용 비교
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
            <span style={{ color: SEOUL_COLOR }}>서울</span>
            {" vs "}
            <span style={{ color: TOKYO_COLOR }}>도쿄</span>
            {", 어디가 더 비쌀까?"}
          </div>
        </div>

        {/* 범례 */}
        <div
          style={{
            display: "flex",
            gap: 40,
            marginBottom: 32,
            opacity: Math.max(0, titleAppear),
            fontFamily: FONT.pretendard,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                backgroundColor: SEOUL_COLOR,
              }}
            />
            <span style={{ fontSize: type.caption, color: colors.text, fontWeight: 600 }}>
              서울
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                backgroundColor: TOKYO_COLOR,
              }}
            />
            <span style={{ fontSize: type.caption, color: colors.text, fontWeight: 600 }}>
              도쿄
            </span>
          </div>
        </div>
      </AbsoluteFill>

      {/* 바 차트 (SVG) */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          overflow: "visible",
        }}
      >
        {/* 중앙선 */}
        <line
          x1={CENTER_X}
          y1={START_Y - 20}
          x2={CENTER_X}
          y2={START_Y + COST_BARS.length * (BAR_HEIGHT + BAR_GAP) + 20}
          stroke={colors.border}
          strokeWidth={2}
          strokeDasharray="8 6"
          opacity={0.6}
        />

        {COST_BARS.map((bar, i) => {
          const y = START_Y + i * (BAR_HEIGHT + BAR_GAP);
          const barDelay = 25 + i * 10;

          // 서울 바 (왼쪽으로)
          const seoulProgress = spring({
            frame: frame - barDelay,
            fps,
            config: SPRING.snappy,
          });
          const seoulW = interpolate(
            Math.max(0, seoulProgress),
            [0, 1],
            [0, (bar.seoul / maxVal) * MAX_BAR_W]
          );

          // 도쿄 바 (오른쪽으로)
          const tokyoProgress = spring({
            frame: frame - barDelay - 5,
            fps,
            config: SPRING.snappy,
          });
          const tokyoW = interpolate(
            Math.max(0, tokyoProgress),
            [0, 1],
            [0, (bar.tokyo / maxVal) * MAX_BAR_W]
          );

          // 레이블 등장
          const labelAppear = Math.max(0, seoulProgress);

          return (
            <g key={bar.label}>
              {/* 카테고리 레이블 (중앙 위) */}
              <text
                x={CENTER_X}
                y={y - 8}
                textAnchor="middle"
                fill={colors.muted}
                fontSize={type.caption}
                fontWeight={600}
                fontFamily={FONT.pretendard}
                opacity={labelAppear}
              >
                {bar.label}
              </text>

              {/* 서울 바 (왼쪽) */}
              <rect
                x={CENTER_X - seoulW - 4}
                y={y}
                width={seoulW}
                height={BAR_HEIGHT}
                rx={8}
                fill={SEOUL_COLOR}
              />

              {/* 서울 금액 */}
              {seoulW > 40 && (
                <text
                  x={CENTER_X - seoulW - 16}
                  y={y + BAR_HEIGHT / 2 + 6}
                  textAnchor="end"
                  fill={SEOUL_COLOR}
                  fontSize={type.label}
                  fontWeight={900}
                  fontFamily={FONT.pretendard}
                  opacity={labelAppear}
                >
                  ${bar.seoul.toLocaleString()}
                </text>
              )}

              {/* 도쿄 바 (오른쪽) */}
              <rect
                x={CENTER_X + 4}
                y={y}
                width={tokyoW}
                height={BAR_HEIGHT}
                rx={8}
                fill={TOKYO_COLOR}
              />

              {/* 도쿄 금액 */}
              {tokyoW > 40 && (
                <text
                  x={CENTER_X + tokyoW + 16}
                  y={y + BAR_HEIGHT / 2 + 6}
                  textAnchor="start"
                  fill={TOKYO_COLOR}
                  fontSize={type.label}
                  fontWeight={900}
                  fontFamily={FONT.pretendard}
                  opacity={labelAppear}
                >
                  ${bar.tokyo.toLocaleString()}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* AnnotationCallout: 점심값 같음 강조 */}
      <AnnotationCallout
        fromX={CENTER_X + 200}
        fromY={START_Y + 3 * (BAR_HEIGHT + BAR_GAP) + BAR_HEIGHT / 2}
        toX={CENTER_X + 380}
        toY={START_Y + 3 * (BAR_HEIGHT + BAR_GAP) - 30}
        label="거의 동일!"
        sublabel="$147 vs $147"
        theme="dark"
        platform="youtube"
        delay={70}
        arrowColor={colors.accent}
      />

      {/* 하단 인사이트 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 160,
          right: 160,
          display: "flex",
          justifyContent: "center",
          opacity: Math.max(
            0,
            spring({ frame: frame - 90, fps, config: SPRING.smooth })
          ),
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: "16px 32px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span style={{ fontSize: type.body, color: colors.muted }}>
            월급은 서울이 높지만, 교통비도 서울이 압도적으로 저렴
          </span>
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
