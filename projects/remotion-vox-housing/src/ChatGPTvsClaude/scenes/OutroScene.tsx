// ============================================================
// OutroScene — 출처 + 구독 CTA
// SplitTextReveal 결론 + 출처 배지 + 팔로우 CTA
// Platform: reels (1080x1920)
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { GPT_COLOR, CLAUDE_COLOR, SOURCES } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 두 모델 스코어카드
  const SCORE_CARDS = [
    {
      name: "ChatGPT-4o",
      color: GPT_COLOR,
      wins: ["가성비", "응답 속도", "이미지 생성"],
      score: "3",
    },
    {
      name: "Claude Opus 4",
      color: CLAUDE_COLOR,
      wins: ["코딩 능력", "수학/추론", "컨텍스트"],
      score: "3",
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "280px 80px 280px",
        }}
      >
        {/* 결론 헤드라인 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 16}px)`,
            width: "100%",
            marginBottom: 8,
          }}
        >
          <SplitTextReveal
            text="승자 없음, 용도가 다를 뿐"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="reels"
            align="center"
            staggerFrames={5}
            delay={5}
          />
        </div>

        {/* 부제 */}
        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 35, fps, config: SPRING.smooth })),
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            marginBottom: 48,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          각 모델의 강점을 알고 써라
        </div>

        {/* 스코어카드 */}
        <div
          style={{
            display: "flex",
            gap: 20,
            width: "100%",
            marginBottom: 48,
          }}
        >
          {SCORE_CARDS.map((card, i) => {
            const cardDelay = 50 + i * 15;
            const cardAppear = spring({ frame: frame - cardDelay, fps, config: SPRING.bouncy });
            const cardOpacity = Math.max(0, cardAppear);
            const cardScale = 0.85 + Math.max(0, cardAppear) * 0.15;

            return (
              <div
                key={card.name}
                style={{
                  flex: 1,
                  opacity: cardOpacity,
                  transform: `scale(${cardScale})`,
                  backgroundColor: colors.surface,
                  borderRadius: 20,
                  padding: "24px 20px",
                  borderTop: `5px solid ${card.color}`,
                  fontFamily: FONT.pretendard,
                  textAlign: "center",
                }}
              >
                {/* 모델명 */}
                <div
                  style={{
                    fontSize: type.label,
                    fontWeight: 900,
                    color: card.color,
                    marginBottom: 8,
                    lineHeight: 1.2,
                  }}
                >
                  {card.name}
                </div>

                {/* 승점 */}
                <div
                  style={{
                    fontSize: type.hero * 0.6,
                    fontWeight: 900,
                    color: card.color,
                    lineHeight: 1.0,
                    marginBottom: 16,
                  }}
                >
                  {card.score}
                </div>
                <div
                  style={{
                    fontSize: type.caption,
                    fontWeight: 600,
                    color: colors.muted,
                    marginBottom: 16,
                  }}
                >
                  항목 승리
                </div>

                {/* 강점 목록 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  {card.wins.map((win) => (
                    <div
                      key={win}
                      style={{
                        fontSize: type.caption,
                        fontWeight: 600,
                        color: colors.sub,
                        backgroundColor: `${card.color}18`,
                        borderRadius: 6,
                        padding: "4px 8px",
                      }}
                    >
                      {win}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: Math.max(
              0,
              spring({ frame: frame - 90, fps, config: SPRING.smooth })
            ),
            backgroundColor: colors.accent,
            borderRadius: 16,
            padding: "20px 40px",
            width: "100%",
            textAlign: "center",
            marginBottom: 40,
            fontFamily: FONT.pretendard,
          }}
        >
          <div
            style={{
              fontSize: type.body,
              fontWeight: 900,
              color: "#000",
            }}
          >
            팔로우하면 AI 비교 시리즈 계속됩니다
          </div>
        </div>

        {/* 출처 */}
        <div
          style={{
            opacity: Math.max(
              0,
              spring({ frame: frame - 100, fps, config: SPRING.smooth })
            ),
            display: "flex",
            gap: 10,
            flexWrap: "wrap" as const,
            justifyContent: "center",
            fontFamily: FONT.pretendard,
          }}
        >
          {SOURCES.map((src) => (
            <span
              key={src}
              style={{
                fontSize: type.caption,
                fontWeight: 500,
                color: colors.muted,
                backgroundColor: colors.surface,
                padding: "4px 10px",
                borderRadius: 4,
              }}
            >
              {src}
            </span>
          ))}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
