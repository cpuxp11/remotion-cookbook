import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { WaffleChart, FilmGrain } from "../../shared/components";
import { COST_BREAKDOWN, HOOK_PRICE } from "../data";

// CostBreakdownScene: 치킨 32,000원의 원가 구조
// 상단: 비용 항목 목록 / 우측: WaffleChart (배달앱 수수료 15칸 강조)
export const CostBreakdownScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 각 비용 항목 stagger 등장
  const itemSprings = COST_BREAKDOWN.map((_, i) =>
    spring({ frame: frame - 20 - i * 12, fps, config: SPRING.snappy })
  );

  // 오른쪽 WaffleChart: 배달앱 수수료 15칸 강조
  const deliveryIdx = 2; // COST_BREAKDOWN[2] = 배달앱 수수료
  const deliveryItem = COST_BREAKDOWN[deliveryIdx];

  // 설명 텍스트 등장
  const captionAppear = spring({ frame: frame - 90, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          padding: `${layout.padY}px ${layout.padX}px`,
        }}
      >
        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 20}px)`,
            marginBottom: 60,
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
            치킨 한 마리 {HOOK_PRICE.toLocaleString("ko-KR")}원의 구조
          </div>
          <div
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              fontFamily: FONT.pretendard,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            돈은 어디로 가는가
          </div>
        </div>

        {/* 2컬럼 레이아웃 */}
        <div style={{ display: "flex", flex: 1, gap: 80, alignItems: "center" }}>
          {/* 왼쪽: 비용 항목 바 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
            {COST_BREAKDOWN.map((item, i) => {
              const s = itemSprings[i];
              const isDelivery = i === deliveryIdx;
              const barW = interpolate(Math.max(0, s), [0, 1], [0, (item.pct / 42) * 360]);

              return (
                <div
                  key={item.label}
                  style={{
                    opacity: Math.max(0, s),
                    transform: `translateX(${(1 - s) * -40}px)`,
                  }}
                >
                  {/* 레이블 행 */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 8,
                      fontFamily: FONT.pretendard,
                    }}
                  >
                    <span
                      style={{
                        fontSize: type.label,
                        fontWeight: isDelivery ? 800 : 600,
                        color: isDelivery ? item.color : colors.text,
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontSize: type.body,
                        fontWeight: 800,
                        color: isDelivery ? item.color : colors.sub,
                      }}
                    >
                      {item.pct}%
                    </span>
                  </div>

                  {/* 바 */}
                  <div
                    style={{
                      height: layout.barHeight,
                      backgroundColor: colors.surface,
                      borderRadius: 6,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: barW,
                        height: "100%",
                        backgroundColor: item.color,
                        borderRadius: 6,
                        transition: "none",
                      }}
                    />
                  </div>

                  {/* 배달앱 수수료 강조 설명 */}
                  {isDelivery && (
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: type.caption,
                        fontWeight: 600,
                        color: item.color,
                        fontFamily: FONT.pretendard,
                        opacity: Math.max(0, captionAppear),
                      }}
                    >
                      ↑ 10년 새 3배 급등
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 오른쪽: WaffleChart — 배달앱 15칸 강조 */}
          <div
            style={{
              flex: 0.9,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 32,
            }}
          >
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 800,
                color: colors.text,
                fontFamily: FONT.pretendard,
                textAlign: "center",
              }}
            >
              배달앱이 가져가는 몫
            </div>
            <WaffleChart
              total={100}
              highlighted={deliveryItem.pct}
              label="배달앱 수수료"
              icon="square"
              theme="dark"
              platform="youtube"
              delay={40}
            />
            <div
              style={{
                fontSize: type.body,
                fontWeight: 700,
                color: deliveryItem.color,
                fontFamily: FONT.pretendard,
                opacity: Math.max(0, captionAppear),
                transform: `translateY(${(1 - captionAppear) * 10}px)`,
              }}
            >
              {(HOOK_PRICE * deliveryItem.pct / 100).toLocaleString("ko-KR")}원 / 마리
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
