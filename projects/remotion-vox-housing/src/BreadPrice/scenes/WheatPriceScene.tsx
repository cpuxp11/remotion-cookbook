import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { AnnotationCallout, FilmGrain } from "../../shared/components";
import { WHEAT_PRICE_HISTORY } from "../data";

// WheatPriceScene: 수입밀 가격 변화 (2019→2024)
// 가로 바 차트 + AnnotationCallout (2022 우크라이나 전쟁 급등)
export const WheatPriceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  const maxPrice = 600; // 최대 기준 (원/kg)
  const chartLeft = layout.padX;
  const chartRight = 1920 - layout.padX - 100;
  const chartWidth = chartRight - chartLeft;

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 각 바 stagger 등장
  const barSprings = WHEAT_PRICE_HISTORY.map((_, i) =>
    spring({ frame: frame - 25 - i * 10, fps, config: SPRING.snappy })
  );

  // AnnotationCallout: 2022년 급등 포인트 (frame 70 이후 등장)
  const calloutDelay = 70;

  // 바 높이 관련
  const barAreaTop = 240;
  const barAreaHeight = 520;
  const barGap = 20;
  const totalBars = WHEAT_PRICE_HISTORY.length;
  const barH = (barAreaHeight - barGap * (totalBars - 1)) / totalBars;

  // 2022 바의 y좌표 계산 (인덱스 3)
  const anno2022Idx = 3;
  const anno2022Y = barAreaTop + anno2022Idx * (barH + barGap) + barH / 2;
  const anno2022X =
    chartLeft + 100 +
    (WHEAT_PRICE_HISTORY[anno2022Idx].price / maxPrice) * (chartWidth - 100);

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
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            수입밀 가격 변화 (원/kg)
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
            밀이 아니다,{" "}
            <span style={{ color: "#FF4B4B" }}>환율</span>이다
          </div>
        </div>

        {/* 바 차트 */}
        <div style={{ position: "relative", flex: 1 }}>
          {WHEAT_PRICE_HISTORY.map((d, i) => {
            const s = barSprings[i];
            const isSpike = i === anno2022Idx;
            const barColor = isSpike ? "#FF4B4B" : colors.accent;
            const barWidth = interpolate(
              Math.max(0, s),
              [0, 1],
              [0, (d.price / maxPrice) * (chartWidth - 100)]
            );
            const y = i * (barH + barGap);

            return (
              <div
                key={d.year}
                style={{
                  position: "absolute",
                  top: y,
                  left: 0,
                  right: 0,
                  opacity: Math.max(0, s),
                }}
              >
                {/* 연도 레이블 */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: barH / 2,
                    transform: "translateY(-50%)",
                    width: 80,
                    fontSize: type.label,
                    fontWeight: isSpike ? 800 : 600,
                    color: isSpike ? "#FF4B4B" : colors.muted,
                    fontFamily: FONT.pretendard,
                  }}
                >
                  {d.year}
                </div>

                {/* 바 트랙 */}
                <div
                  style={{
                    position: "absolute",
                    left: 100,
                    right: 0,
                    top: 0,
                    height: barH,
                    backgroundColor: colors.surface,
                    borderRadius: 6,
                    overflow: "hidden",
                  }}
                >
                  {/* 채워지는 바 */}
                  <div
                    style={{
                      width: barWidth,
                      height: "100%",
                      backgroundColor: barColor,
                      borderRadius: 6,
                      transition: "none",
                    }}
                  />
                </div>

                {/* 수치 레이블 */}
                <div
                  style={{
                    position: "absolute",
                    left: 100 + barWidth + 16,
                    top: barH / 2,
                    transform: "translateY(-50%)",
                    fontSize: type.body,
                    fontWeight: 800,
                    color: isSpike ? "#FF4B4B" : colors.text,
                    fontFamily: FONT.pretendard,
                    whiteSpace: "nowrap",
                  }}
                >
                  {d.price.toLocaleString("ko-KR")}원
                </div>
              </div>
            );
          })}
        </div>

        {/* 출처 */}
        <div
          style={{
            fontSize: type.caption,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            marginTop: 16,
          }}
        >
          출처: 한국농수산식품유통공사(aT) 수입밀 동향 · 관세청 수입통계 (TODO: verify)
        </div>
      </AbsoluteFill>

      {/* AnnotationCallout — 2022 우크라이나 전쟁 급등 포인트 */}
      <AnnotationCallout
        fromX={anno2022X + 60}
        fromY={anno2022Y}
        toX={anno2022X + 240}
        toY={anno2022Y - 150}
        label="우크라이나 전쟁"
        sublabel="밀 가격 +85% 폭등"
        style="modern"
        arrowColor="#FF4B4B"
        theme="dark"
        platform="youtube"
        delay={calloutDelay}
      />

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
