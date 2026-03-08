// ============================================================
// PriceHistoryScene — 가격 인상 타임라인
// strokeDasharray/offset으로 라인 드로잉, 42.6% 하이라이트 뱃지
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { PRICE_HISTORY, NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

// 타임라인 이벤트를 날짜 순으로 정렬
const SORTED_EVENTS = [...PRICE_HISTORY].sort((a, b) =>
  a.date.localeCompare(b.date)
);

export const PriceHistoryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 타임라인 레이아웃
  const TIMELINE_Y = 480;
  const TIMELINE_LEFT = layout.padX + 40;
  const TIMELINE_RIGHT = layout.width - layout.padX - 40;
  const TIMELINE_W = TIMELINE_RIGHT - TIMELINE_LEFT;

  // 날짜를 숫자로 변환 (타임라인 위치 계산용)
  const parseDate = (d: string) => {
    const [y, m] = d.split("-").map(Number);
    return y * 12 + m;
  };
  const dates = SORTED_EVENTS.map((e) => parseDate(e.date));
  const minDate = Math.min(...dates);
  const maxDate = Math.max(...dates);
  const dateRange = maxDate - minDate;

  const getX = (date: string) => {
    const d = parseDate(date);
    return TIMELINE_LEFT + ((d - minDate) / dateRange) * TIMELINE_W;
  };

  // 라인 드로잉 진행도
  const lineProgress = interpolate(
    spring({ frame: frame - 20, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 1]
  );
  const lineDrawnW = lineProgress * TIMELINE_W;

  const insightAppear = spring({ frame: frame - 160, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: layout.padY,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * 16}px)`,
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            marginBottom: 12,
          }}
        >
          가격 인상 이력 (2021–2025)
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          "조용한" 가격 인상의 역사
        </div>
      </div>

      {/* SVG 타임라인 */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: layout.width,
          height: layout.height,
        }}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
      >
        {/* 타임라인 기준선 */}
        <line
          x1={TIMELINE_LEFT}
          y1={TIMELINE_Y}
          x2={TIMELINE_LEFT + lineDrawnW}
          y2={TIMELINE_Y}
          stroke={colors.border}
          strokeWidth={3}
          strokeLinecap="round"
        />

        {/* 이벤트 점들 */}
        {SORTED_EVENTS.map((event, i) => {
          const x = getX(event.date);
          const dotDelay = 40 + i * 18;
          const dotAppear = Math.max(
            0,
            spring({ frame: frame - dotDelay, fps, config: SPRING.bouncy })
          );

          // 점이 라인 안에 있을 때만 표시
          if (x - TIMELINE_LEFT > lineDrawnW) return null;

          const isYoutube = event.platform === "youtube";
          const dotColor = isYoutube ? YOUTUBE_COLOR : NETFLIX_COLOR;
          const isHighlight = event.changePercent && event.changePercent >= 40;

          // 위/아래 교대 배치
          const isAbove = i % 2 === 0;
          const textY = isAbove ? TIMELINE_Y - 80 : TIMELINE_Y + 80;
          const lineEndY = isAbove ? TIMELINE_Y - 20 : TIMELINE_Y + 20;

          return (
            <g key={`${event.platform}-${event.date}-${i}`}>
              {/* 수직 연결선 */}
              <line
                x1={x}
                y1={TIMELINE_Y}
                x2={x}
                y2={lineEndY}
                stroke={dotColor}
                strokeWidth={2}
                opacity={dotAppear * 0.6}
              />

              {/* 이벤트 점 */}
              <circle
                cx={x}
                cy={TIMELINE_Y}
                r={isHighlight ? 16 * dotAppear : 10 * dotAppear}
                fill={dotColor}
                opacity={dotAppear}
              />

              {/* 하이라이트 외곽 링 */}
              {isHighlight && dotAppear > 0.5 && (
                <circle
                  cx={x}
                  cy={TIMELINE_Y}
                  r={28 * dotAppear}
                  fill="none"
                  stroke={dotColor}
                  strokeWidth={2}
                  opacity={dotAppear * 0.4}
                />
              )}

              {/* 날짜 레이블 */}
              <text
                x={x}
                y={isAbove ? lineEndY - 8 : lineEndY + 28}
                textAnchor="middle"
                fill={colors.muted}
                fontSize={type.caption}
                fontWeight={600}
                fontFamily={FONT.pretendard}
                opacity={dotAppear}
              >
                {event.date}
              </text>

              {/* 이벤트 설명 */}
              <text
                x={x}
                y={isAbove ? lineEndY - 44 : lineEndY + 60}
                textAnchor="middle"
                fill={dotColor}
                fontSize={type.caption}
                fontWeight={800}
                fontFamily={FONT.pretendard}
                opacity={dotAppear}
              >
                {event.event}
              </text>

              {/* 변화율 뱃지 */}
              {event.changePercent && dotAppear > 0.7 && (
                <g>
                  <rect
                    x={x - 52}
                    y={isAbove ? lineEndY - 100 : lineEndY + 76}
                    width={104}
                    height={36}
                    rx={8}
                    fill={isHighlight ? dotColor : `${dotColor}33`}
                    opacity={dotAppear}
                  />
                  <text
                    x={x}
                    y={isAbove ? lineEndY - 76 : lineEndY + 100}
                    textAnchor="middle"
                    fill={isHighlight ? colors.bg : dotColor}
                    fontSize={type.caption}
                    fontWeight={900}
                    fontFamily={FONT.pretendard}
                    opacity={dotAppear}
                  >
                    +{event.changePercent}%
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* 인사이트 카드 — 유튜브 42.6% 하이라이트 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, insightAppear),
          transform: `translateY(${(1 - insightAppear) * 20}px)`,
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding: "24px 40px",
          borderLeft: `5px solid ${YOUTUBE_COLOR}`,
          fontFamily: FONT.pretendard,
          display: "flex",
          alignItems: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            fontSize: type.impact,
            fontWeight: 900,
            color: YOUTUBE_COLOR,
            lineHeight: 1,
          }}
        >
          +42.6%
        </div>
        <div>
          <div
            style={{
              fontSize: type.body,
              fontWeight: 700,
              color: colors.text,
              marginBottom: 8,
            }}
          >
            유튜브 프리미엄 — 2023년 12월 기습 인상
          </div>
          <div
            style={{
              fontSize: type.label,
              fontWeight: 500,
              color: colors.muted,
            }}
          >
            10,450원 → 14,900원 | 단일 인상폭으로 역대 최대
          </div>
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
