// Scene 2 — Bar Chart: 연도별 빵값 추이 (2020~2025)
// VOX 스타일: stagger spring 바 애니메이션 + Yellow 최고값 강조
// 12fps 스터터: 배경 눈금선에만 적용
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { BREAD_PRICES, MAX_PRICE } from "../data";

const CHART_HEIGHT = 580;  // 차트 영역 높이 (px)
const BAR_WIDTH = 110;     // 바 너비 (px)
const BAR_GAP = 24;        // 바 간격 (px)
const STAGGER = 6;         // 프레임 stagger 간격
const LABEL_DELAY = 60;    // 값 라벨 등장 딜레이

export const Scene2BarChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀 등장
  const titleProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 0 })
  );
  const titleY = interpolate(titleProgress, [0, 1], [24, 0]);
  const titleOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 차트 전체 컨테이너 너비 계산
  const totalBars = BREAD_PRICES.length;
  const chartWidth = totalBars * BAR_WIDTH + (totalBars - 1) * BAR_GAP;
  const chartLeft = (1080 - SAFE.left - SAFE.right - chartWidth) / 2;

  return (
    <AbsoluteFill
      style={{ background: COLORS.bg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* 상단 VOX 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
        }}
      />

      {/* 메인 콘텐츠 */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
        }}
      >
        {/* 태그 라벨 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 6,
              height: 38,
              background: COLORS.accent,
              borderRadius: 3,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
            }}
          >
            연도별 가격 추이
          </span>
        </div>

        {/* 씬 제목 */}
        <div
          style={{
            fontSize: TYPE.title,
            fontWeight: 900,
            color: COLORS.fg,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 8,
          }}
        >
          크림빵 가격 변화
        </div>

        {/* 서브 제목 */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 500,
            color: COLORS.muted,
            letterSpacing: "-0.01em",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 64,
          }}
        >
          2020 → 2025 (단위: 원)
        </div>

        {/* ── 바 차트 영역 ── */}
        <div
          style={{
            position: "relative",
            height: CHART_HEIGHT,
            marginLeft: chartLeft,
          }}
        >
          {BREAD_PRICES.map((item, i) => {
            const barDelay = 16 + i * STAGGER;
            const barProgress = Math.max(
              0,
              spring({ frame, fps, config: SPRING.snappy, delay: barDelay })
            );
            const barHeightPx = interpolate(
              barProgress,
              [0, 1],
              [0, (item.value / MAX_PRICE) * CHART_HEIGHT]
            );

            const labelProgress = Math.max(
              0,
              spring({ frame, fps, config: SPRING.smooth, delay: LABEL_DELAY + i * STAGGER })
            );
            const labelOpacity = interpolate(frame, [LABEL_DELAY + i * STAGGER, LABEL_DELAY + i * STAGGER + 10], [0, 1], {
              extrapolateRight: "clamp",
            });
            const labelY = interpolate(labelProgress, [0, 1], [12, 0]);

            // 2025년 최고값 강조
            const isHighlight = item.year === "2025";
            const barColor = isHighlight ? COLORS.accent : COLORS.fg;
            const barOpacityValue = isHighlight ? 1 : 0.75;

            const xPos = i * (BAR_WIDTH + BAR_GAP);

            return (
              <div key={item.year}>
                {/* 가격 라벨 (바 위) */}
                <div
                  style={{
                    position: "absolute",
                    left: xPos,
                    bottom: CHART_HEIGHT - (item.value / MAX_PRICE) * CHART_HEIGHT - 48,
                    width: BAR_WIDTH,
                    textAlign: "center",
                    opacity: labelOpacity,
                    transform: `translateY(${labelY}px)`,
                  }}
                >
                  <span
                    style={{
                      fontSize: isHighlight ? TYPE.label : TYPE.caption,
                      fontWeight: isHighlight ? 900 : 700,
                      color: isHighlight ? COLORS.fg : COLORS.fg,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.label}
                  </span>
                </div>

                {/* 바 본체 */}
                <div
                  style={{
                    position: "absolute",
                    left: xPos,
                    bottom: 0,
                    width: BAR_WIDTH,
                    height: barHeightPx,
                    background: barColor,
                    opacity: barOpacityValue,
                    borderRadius: "8px 8px 0 0",
                  }}
                />

                {/* 연도 라벨 (바 아래) */}
                <div
                  style={{
                    position: "absolute",
                    left: xPos,
                    bottom: -44,
                    width: BAR_WIDTH,
                    textAlign: "center",
                    opacity: titleOpacity,
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPE.caption,
                      fontWeight: isHighlight ? 900 : 600,
                      color: isHighlight ? COLORS.fg : COLORS.fg,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {item.year}
                  </span>
                </div>
              </div>
            );
          })}

          {/* 기준선 (y=0) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: chartWidth,
              height: 3,
              background: COLORS.fg,
              borderRadius: 2,
            }}
          />
        </div>

        {/* 소스 표기 */}
        <div
          style={{
            marginTop: 72,
            fontSize: TYPE.caption,
            fontWeight: 500,
            color: COLORS.muted,
            letterSpacing: "0.01em",
            opacity: interpolate(frame, [85, 100], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          * placeholder 데이터 (통계청 추정)
        </div>
      </div>

      {/* 하단 VOX 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
        }}
      />
    </AbsoluteFill>
  );
};
