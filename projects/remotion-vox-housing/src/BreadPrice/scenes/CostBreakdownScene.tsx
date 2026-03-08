import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { WaffleChart, FilmGrain } from "../../shared/components";
import { COST_BREAKDOWN, HOOK_PRICE } from "../data";

// CostBreakdownScene: 빵 3,500원의 원가 구조
// 좌측: 비용 항목 가로 바 / 우측: WaffleChart (밀가루 38칸 강조)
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

  // 오른쪽 WaffleChart: 밀가루·원재료 38칸 강조
  const flourIdx = 0; // COST_BREAKDOWN[0] = 밀가루·원재료
  const flourItem = COST_BREAKDOWN[flourIdx];

  // 설명 텍스트 등장
  const captionAppear = spring({ frame: frame - 90, fps, config: SPRING.smooth });

  // 최대 pct 기준 (바 너비 계산용)
  const maxPct = 38;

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
            빵 한 개 {HOOK_PRICE.toLocaleString("ko-KR")}원의 구조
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
              const isFlour = i === flourIdx;
              // 바 너비: 최대 360px (maxPct 기준)
              const barW = interpolate(Math.max(0, s), [0, 1], [0, (item.pct / maxPct) * 360]);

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
                        fontWeight: isFlour ? 800 : 600,
                        color: isFlour ? item.color : colors.text,
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontSize: type.body,
                        fontWeight: 800,
                        color: isFlour ? item.color : colors.sub,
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

                  {/* 밀가루 강조 설명 */}
                  {isFlour && (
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
                      ↑ 최대 원가 항목 — 환율 직격탄
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 오른쪽: WaffleChart — 밀가루 38칸 강조 */}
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
              밀가루가 차지하는 몫
            </div>
            <WaffleChart
              total={100}
              highlighted={flourItem.pct}
              label="밀가루·원재료"
              icon="square"
              theme="dark"
              platform="youtube"
              delay={40}
            />
            <div
              style={{
                fontSize: type.body,
                fontWeight: 700,
                color: flourItem.color,
                fontFamily: FONT.pretendard,
                opacity: Math.max(0, captionAppear),
                transform: `translateY(${(1 - captionAppear) * 10}px)`,
              }}
            >
              {Math.round(HOOK_PRICE * flourItem.pct / 100).toLocaleString("ko-KR")}원 / 개당
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
