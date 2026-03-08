import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { AnnotationCallout, FilmGrain } from "../../shared/components";
import { DELIVERY_FEE_HISTORY } from "../data";

// DeliveryFeeScene: 배달앱 수수료율 변화 (2019→2024)
// 가로 바 차트 + AnnotationCallout (2021 대폭 인상)
export const DeliveryFeeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  const maxFee = 20; // 최대 수수료율 기준 (%)
  const chartLeft = layout.padX;
  const chartRight = 1920 - layout.padX - 100;
  const chartWidth = chartRight - chartLeft;

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 각 바 stagger 등장
  const barSprings = DELIVERY_FEE_HISTORY.map((_, i) =>
    spring({ frame: frame - 25 - i * 10, fps, config: SPRING.snappy })
  );

  // AnnotationCallout: 2021년 급등 포인트 (frame 60 이후 등장)
  const calloutDelay = 70;

  // 바 높이 관련
  const barAreaTop = 240;
  const barAreaHeight = 540;
  const barGap = 20;
  const totalBars = DELIVERY_FEE_HISTORY.length;
  const barH = (barAreaHeight - barGap * (totalBars - 1)) / totalBars;

  // 2021 바의 y좌표 계산 (인덱스 2)
  const anno2021Idx = 2;
  const anno2021Y = barAreaTop + anno2021Idx * (barH + barGap) + barH / 2;
  const anno2021X =
    chartLeft +
    (DELIVERY_FEE_HISTORY[anno2021Idx].fee / maxFee) * chartWidth;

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
            배달앱 수수료율 변화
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
            조용히 오른{" "}
            <span style={{ color: "#FF4B4B" }}>수수료</span>
          </div>
        </div>

        {/* 바 차트 */}
        <div style={{ position: "relative", flex: 1 }}>
          {DELIVERY_FEE_HISTORY.map((d, i) => {
            const s = barSprings[i];
            const barWidth = interpolate(
              Math.max(0, s),
              [0, 1],
              [0, (d.fee / maxFee) * chartWidth]
            );
            const y = i * (barH + barGap);
            const isSpike = i === anno2021Idx;
            const barColor = isSpike ? "#FF4B4B" : colors.accent;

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
                  {d.fee}%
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
          출처: 배달의민족·쿠팡이츠 공시 기준 평균 / 2024
        </div>
      </AbsoluteFill>

      {/* AnnotationCallout — 2021 급등 포인트 */}
      <AnnotationCallout
        fromX={anno2021X + 60}
        fromY={anno2021Y}
        toX={anno2021X + 220}
        toY={anno2021Y - 140}
        label="코로나 이후"
        sublabel="수수료 +4%p 급등"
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
