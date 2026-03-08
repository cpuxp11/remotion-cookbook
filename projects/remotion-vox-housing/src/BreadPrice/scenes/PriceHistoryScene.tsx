import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { BREAD_PRICE_HISTORY } from "../data";

// PriceHistoryScene: 빵값 타임라인 (2015→2025)
// 수평 점선 + 가격 말풍선 (홀짝 교대 위아래 배치)
export const PriceHistoryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  const chartPadX = layout.padX;
  const chartWidth = 1920 - chartPadX * 2;
  const dotY = 540; // 중간선 y좌표

  const n = BREAD_PRICE_HISTORY.length;
  const minPrice = BREAD_PRICE_HISTORY[0].price;
  const maxPrice = BREAD_PRICE_HISTORY[n - 1].price;

  // 각 점 x좌표
  const dotXs = BREAD_PRICE_HISTORY.map(
    (_, i) => chartPadX + (i / (n - 1)) * chartWidth
  );

  // 연결선 전체 draw progress
  const lineProgress = interpolate(frame - 20, [0, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 각 점 및 레이블 stagger 등장
  const dotSprings = BREAD_PRICE_HISTORY.map((_, i) =>
    spring({
      frame: frame - 30 - i * 10,
      fps,
      config: SPRING.bouncy,
    })
  );

  // 가격 상승폭 강조 (마지막 항목)
  const growthAppear = spring({ frame: frame - 95, fps, config: SPRING.snappy });

  const growthRate = Math.round(((maxPrice - minPrice) / minPrice) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 20}px)`,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            빵값 추이 (2015 → 2025)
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
            <span style={{ color: colors.accent }}>3배</span>
          </div>
        </div>

        {/* 타임라인 그래픽 */}
        <div style={{ position: "relative", flex: 1 }}>
          {/* 수평 연결선 (SVG) */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            {/* 배경 track 점선 */}
            <line
              x1={chartPadX}
              y1={dotY - layout.padY}
              x2={1920 - chartPadX}
              y2={dotY - layout.padY}
              stroke={colors.surface}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            {/* 진행 선 */}
            <line
              x1={chartPadX}
              y1={dotY - layout.padY}
              x2={chartPadX + lineProgress * chartWidth}
              y2={dotY - layout.padY}
              stroke={colors.accent}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </svg>

          {/* 각 데이터 포인트 */}
          {BREAD_PRICE_HISTORY.map((d, i) => {
            const s = dotSprings[i];
            const dotSize = 18 + Math.max(0, s) * 4;
            const x = dotXs[i];
            const isFirst = i === 0;
            const isLast = i === n - 1;
            const dotColor = isLast ? "#FF4B4B" : colors.accent;
            // 홀짝 교대 위아래 배치
            const labelAbove = i % 2 === 0;
            const labelOffsetY = labelAbove ? -150 : 60;

            return (
              <div
                key={d.year}
                style={{
                  position: "absolute",
                  left: x,
                  top: dotY - layout.padY,
                  transform: "translate(-50%, -50%)",
                  opacity: Math.max(0, s),
                }}
              >
                {/* 점 */}
                <div
                  style={{
                    width: dotSize,
                    height: dotSize,
                    borderRadius: "50%",
                    backgroundColor: dotColor,
                    border: `3px solid ${colors.bg}`,
                    transform: `scale(${0.5 + Math.max(0, s) * 0.5})`,
                    transition: "none",
                  }}
                />

                {/* 레이블 컨테이너 */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: labelOffsetY,
                    transform: isLast
                      ? "translateX(-100%)"
                      : isFirst
                      ? "translateX(0%)"
                      : "translateX(-50%)",
                    textAlign: isLast ? "right" : isFirst ? "left" : "center",
                    fontFamily: FONT.pretendard,
                    whiteSpace: "nowrap",
                  }}
                >
                  <div
                    style={{
                      fontSize: isLast ? type.subtitle : type.label,
                      fontWeight: 900,
                      color: isLast ? "#FF4B4B" : colors.text,
                      lineHeight: 1.1,
                    }}
                  >
                    {d.price.toLocaleString("ko-KR")}원
                  </div>
                  <div
                    style={{
                      fontSize: type.caption,
                      fontWeight: 600,
                      color: isFirst || isLast ? colors.accent : colors.muted,
                      marginTop: 4,
                    }}
                  >
                    {d.year}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 하단 성장률 강조 */}
        <div
          style={{
            opacity: Math.max(0, growthAppear),
            transform: `translateY(${(1 - growthAppear) * 16}px)`,
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: FONT.pretendard,
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: "#FF4B4B",
            }}
          >
            +{growthRate}%
          </span>
          <span style={{ fontSize: type.body, color: colors.muted }}>
            10년간 가격 상승률
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
