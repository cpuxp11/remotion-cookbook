// ============================================================
// PricingScene — 가격 / 컨텍스트 / 속도 / 멀티모달 비교
// 카드 형식 stagger 등장 (세로형 스택)
// Platform: reels (1080x1920)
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
import { FilmGrain } from "../../shared/components";
import { PRICING_ITEMS, GPT_COLOR, CLAUDE_COLOR } from "../data";

export const PricingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "280px 80px 280px",
          gap: 0,
        }}
      >
        {/* 섹션 레이블 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 16}px)`,
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            marginBottom: 12,
          }}
        >
          가성비 비교
        </div>

        {/* 메인 타이틀 — 2줄 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              fontFamily: FONT.pretendard,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            <span style={{ color: GPT_COLOR }}>GPT</span>
            {" vs "}
            <span style={{ color: CLAUDE_COLOR }}>Claude</span>
          </div>
          <div
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              fontFamily: FONT.pretendard,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            실전 가성비
          </div>
        </div>

        {/* 범례 */}
        <div
          style={{
            display: "flex",
            gap: 32,
            marginBottom: 36,
            opacity: Math.max(0, spring({ frame: frame - 20, fps, config: SPRING.smooth })),
            fontFamily: FONT.pretendard,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 20, height: 20, borderRadius: 5, backgroundColor: GPT_COLOR }} />
            <span style={{ fontSize: type.label, fontWeight: 700, color: colors.text }}>ChatGPT-4o</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 20, height: 20, borderRadius: 5, backgroundColor: CLAUDE_COLOR }} />
            <span style={{ fontSize: type.label, fontWeight: 700, color: colors.text }}>Claude Opus 4</span>
          </div>
        </div>

        {/* 비교 카드 목록 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            flex: 1,
          }}
        >
          {PRICING_ITEMS.map((item, i) => {
            const cardDelay = 30 + i * 15;
            const cardAppear = spring({ frame: frame - cardDelay, fps, config: SPRING.snappy });
            const cardOpacity = Math.max(0, cardAppear);
            const cardY = (1 - Math.max(0, cardAppear)) * 30;

            const winnerColor = item.winner === "gpt" ? GPT_COLOR : CLAUDE_COLOR;
            const gptIsWinner = item.winner === "gpt";
            const claudeIsWinner = item.winner === "claude";

            // 가격 비교 — bar width 비율
            const maxVal = Math.max(item.gpt.value, item.claude.value);
            const gptBarRatio = item.gpt.value / maxVal;
            const claudeBarRatio = item.claude.value / maxVal;

            // 가격/컨텍스트는 낮은 게 유리, 속도/멀티모달은 높은 게 유리
            const lowerIsBetter = item.key === "input_price";
            const BAR_MAX_W = 240;

            const gptBarW = interpolate(
              Math.max(0, spring({ frame: frame - cardDelay - 5, fps, config: SPRING.snappy })),
              [0, 1],
              [0, gptBarRatio * BAR_MAX_W]
            );
            const claudeBarW = interpolate(
              Math.max(0, spring({ frame: frame - cardDelay - 10, fps, config: SPRING.snappy })),
              [0, 1],
              [0, claudeBarRatio * BAR_MAX_W]
            );

            // 속도와 멀티모달은 bar 방식 대신 텍스트 카드
            const isBarItem = item.key === "input_price" || item.key === "context_window";

            return (
              <div
                key={item.key}
                style={{
                  opacity: cardOpacity,
                  transform: `translateY(${cardY}px)`,
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  padding: "20px 24px",
                  borderLeft: `4px solid ${winnerColor}`,
                  fontFamily: FONT.pretendard,
                }}
              >
                {/* 카테고리 + 승자 뱃지 */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: type.label,
                        fontWeight: 800,
                        color: colors.text,
                      }}
                    >
                      {item.label}
                    </span>
                    {item.unit && (
                      <span
                        style={{
                          fontSize: type.caption,
                          fontWeight: 500,
                          color: colors.muted,
                          marginLeft: 8,
                        }}
                      >
                        ({item.unit})
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      backgroundColor: winnerColor,
                      color: "#000",
                      fontSize: type.caption,
                      fontWeight: 800,
                      padding: "4px 10px",
                      borderRadius: 6,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {item.winner === "gpt" ? "GPT WIN" : "Claude WIN"}
                  </div>
                </div>

                {/* 값 비교 */}
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  {/* GPT 값 */}
                  <div style={{ flex: 1, textAlign: "right" }}>
                    <div
                      style={{
                        fontSize: type.subtitle,
                        fontWeight: 900,
                        color: gptIsWinner ? GPT_COLOR : colors.muted,
                      }}
                    >
                      {item.gpt.display}
                    </div>
                    <div
                      style={{
                        fontSize: type.caption,
                        fontWeight: 600,
                        color: GPT_COLOR,
                        opacity: 0.8,
                        marginTop: 2,
                      }}
                    >
                      GPT-4o
                    </div>
                  </div>

                  {/* 구분선 */}
                  <div
                    style={{
                      width: 2,
                      height: 48,
                      backgroundColor: colors.border,
                      flexShrink: 0,
                    }}
                  />

                  {/* Claude 값 */}
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div
                      style={{
                        fontSize: type.subtitle,
                        fontWeight: 900,
                        color: claudeIsWinner ? CLAUDE_COLOR : colors.muted,
                      }}
                    >
                      {item.claude.display}
                    </div>
                    <div
                      style={{
                        fontSize: type.caption,
                        fontWeight: 600,
                        color: CLAUDE_COLOR,
                        opacity: 0.8,
                        marginTop: 2,
                      }}
                    >
                      Claude Opus 4
                    </div>
                  </div>
                </div>

                {/* 노트 */}
                {item.note && (
                  <div
                    style={{
                      marginTop: 10,
                      fontSize: type.caption,
                      fontWeight: 500,
                      color: colors.muted,
                    }}
                  >
                    {item.note}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
