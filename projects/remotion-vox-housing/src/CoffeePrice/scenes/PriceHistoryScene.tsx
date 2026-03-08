// ============================================================
// PriceHistoryScene — 커피값 10년 라인 차트
// @remotion/paths: evolvePath + getPointAtLength
// @remotion/noise: noise2D 데이터 포인트 미세 떨림
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { getSafeX } from "../../shared/layoutHelpers";
import { COFFEE_PRICE_HISTORY, PRICE_GROWTH_RATE } from "../data";

// 차트 레이아웃 상수 — CHART_RIGHT에 레이블 폭 여유분 확보
const CHART_LEFT   = 200;
const CHART_RIGHT  = 1640;
const CHART_TOP    = 220;
const CHART_BOTTOM = 820;
const CHART_W      = CHART_RIGHT - CHART_LEFT;
const CHART_H      = CHART_BOTTOM - CHART_TOP;

const DATA = COFFEE_PRICE_HISTORY as unknown as { year: number; price: number }[];
const N    = DATA.length;
const MIN_PRICE = DATA[0].price;
const MAX_PRICE = DATA[N - 1].price;
const PRICE_RANGE = MAX_PRICE - MIN_PRICE;

function toX(i: number) {
  return CHART_LEFT + (i / (N - 1)) * CHART_W;
}
function toY(price: number) {
  return CHART_BOTTOM - ((price - MIN_PRICE + 200) / (PRICE_RANGE + 400)) * CHART_H;
}

// SVG 라인 path 생성
function buildLinePath(): string {
  return DATA.map((d, i) => {
    const x = toX(i);
    const y = toY(d.price);
    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(" ");
}

const LINE_PATH = buildLinePath();
const LINE_LENGTH = getLength(LINE_PATH);

export const PriceHistoryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 라인이 왼→오로 그려지는 진행도 (evolvePath)
  const lineProgress = interpolate(frame - 20, [0, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // evolvePath: strokeDasharray, strokeDashoffset 계산
  const { strokeDasharray, strokeDashoffset } = evolvePath(lineProgress, LINE_PATH);

  // 따라가는 점의 위치 (getPointAtLength)
  const currentLength = Math.min(lineProgress * LINE_LENGTH, LINE_LENGTH);
  const dotPoint = getPointAtLength(LINE_PATH, currentLength);

  // 데이터 포인트 stagger 등장
  const dotSprings = DATA.map((_, i) =>
    spring({
      frame: frame - 30 - i * 10,
      fps,
      config: SPRING.bouncy,
    })
  );

  // noise2D — 데이터 포인트에 미세 떨림
  const pointNoiseX = (i: number) =>
    noise2D(`pt-x-${i}`, frame * 0.04, i * 0.5) * 2;
  const pointNoiseY = (i: number) =>
    noise2D(`pt-y-${i}`, i * 0.5, frame * 0.04) * 2;

  // 가격 상승 배지 등장
  const badgeAppear = spring({ frame: frame - 110, fps, config: SPRING.bouncy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill style={{ padding: "80px 160px", display: "flex", flexDirection: "column" }}>

        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 20}px)`,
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
            커피 가격 추이 (2015 → 2025)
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
            10년 만에{" "}
            <span style={{ color: "#FF6B35" }}>+{PRICE_GROWTH_RATE}%</span>
          </div>
        </div>

        {/* 차트 영역 */}
        <div style={{ position: "relative", flex: 1 }}>
          <svg
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            {/* Y축 그리드 라인 */}
            {[3500, 4000, 4500, 5000].map((price) => {
              const y = toY(price) - CHART_TOP + 80;
              return (
                <g key={price}>
                  <line
                    x1={CHART_LEFT - 160}
                    y1={y}
                    x2={CHART_RIGHT}
                    y2={y}
                    stroke={colors.border}
                    strokeWidth={1}
                    strokeDasharray="8 6"
                    opacity={0.5}
                  />
                  <text
                    x={CHART_LEFT - 170}
                    y={y + 6}
                    textAnchor="end"
                    fill={colors.muted}
                    fontSize={type.caption}
                    fontWeight={600}
                    fontFamily={FONT.pretendard}
                  >
                    {price.toLocaleString("ko-KR")}원
                  </text>
                </g>
              );
            })}

            {/* 메인 라인 (evolvePath) */}
            <path
              d={LINE_PATH}
              stroke={colors.accent}
              strokeWidth={5}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              transform={`translate(0, ${-(CHART_TOP - 80)})`}
            />

            {/* 라인 아래 그라데이션 영역 */}
            <defs>
              <linearGradient id="coffee-line-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors.accent} stopOpacity={0.25} />
                <stop offset="100%" stopColor={colors.accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <path
              d={`${LINE_PATH} L ${toX(N - 1)} ${CHART_BOTTOM - CHART_TOP + 80} L ${toX(0)} ${CHART_BOTTOM - CHART_TOP + 80} Z`}
              fill="url(#coffee-line-grad)"
              opacity={lineProgress}
              transform={`translate(0, ${-(CHART_TOP - 80)})`}
            />

            {/* 따라가는 빨간 점 (getPointAtLength) */}
            {lineProgress > 0.01 && (
              <circle
                cx={dotPoint.x}
                cy={dotPoint.y - (CHART_TOP - 80)}
                r={10}
                fill="#FF4B4B"
                stroke={colors.bg}
                strokeWidth={3}
              />
            )}

            {/* 데이터 포인트 (noise 떨림 적용) */}
            {DATA.map((d, i) => {
              const s = Math.max(0, dotSprings[i]);
              const x = toX(i) + pointNoiseX(i);
              const y = toY(d.price) - CHART_TOP + 80 + pointNoiseY(i);
              const isLast = i === N - 1;
              const labelFontSize = isLast ? type.label : type.caption;
              const priceLabel = `${d.price.toLocaleString("ko-KR")}원`;
              // getSafeX: 레이블이 차트 영역 밖으로 잘리지 않도록 x좌표 보정
              const safeLabelX = getSafeX(x, priceLabel, labelFontSize, CHART_RIGHT, 20);

              return (
                <g key={d.year} opacity={s}>
                  {/* 점 */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isLast ? 12 : 8}
                    fill={isLast ? "#FF4B4B" : colors.accent}
                    stroke={colors.bg}
                    strokeWidth={3}
                    transform={`scale(${0.3 + s * 0.7})`}
                    style={{ transformOrigin: `${x}px ${y}px` }}
                  />

                  {/* 가격 레이블 — getSafeX로 잘림 방지 */}
                  <text
                    x={safeLabelX}
                    y={y - 60}
                    textAnchor="middle"
                    fill={isLast ? "#FF4B4B" : colors.text}
                    fontSize={labelFontSize}
                    fontWeight={900}
                    fontFamily={FONT.pretendard}
                  >
                    {priceLabel}
                  </text>
                  <text
                    x={safeLabelX}
                    y={y - 32}
                    textAnchor="middle"
                    fill={colors.muted}
                    fontSize={type.caption}
                    fontWeight={600}
                    fontFamily={FONT.pretendard}
                  >
                    {d.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* 하단 배지 */}
        <div
          style={{
            opacity: Math.max(0, badgeAppear),
            transform: `scale(${0.6 + Math.max(0, badgeAppear) * 0.4})`,
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontFamily: FONT.pretendard,
            marginTop: 24,
          }}
        >
          <div
            style={{
              backgroundColor: "#FF6B35",
              borderRadius: 12,
              padding: "12px 28px",
            }}
          >
            <span
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: colors.text,
              }}
            >
              +{PRICE_GROWTH_RATE}%
            </span>
          </div>
          <span style={{ fontSize: type.body, color: colors.muted }}>
            2015년 대비 2025년 가격 상승률
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
