// ============================================================
// VerdictScene — 총평: 상황별 누가 유리한가?
// 4개 verdict 카드 stagger 등장
// Platform: reels (1080x1920)
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { VERDICTS, GPT_COLOR, CLAUDE_COLOR } from "../data";

export const VerdictScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 결론 아이콘 흔들림
  const trophyWobX = noise2D("trophy-x", frame * 0.03, 0) * 3;
  const trophyWobY = noise2D("trophy-y", 0, frame * 0.03) * 3;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "280px 80px 280px",
        }}
      >
        {/* 섹션 레이블 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            marginBottom: 12,
          }}
        >
          최종 판정
        </div>

        {/* 메인 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
            marginBottom: 12,
          }}
        >
          <SplitTextReveal
            text="결국 둘 다 챔피언"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="reels"
            align="left"
            staggerFrames={5}
            delay={5}
          />
        </div>

        {/* 부제 */}
        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 30, fps, config: SPRING.smooth })),
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            marginBottom: 40,
            lineHeight: 1.5,
          }}
        >
          상황에 따라 다르다
        </div>

        {/* Verdict 카드 목록 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            flex: 1,
          }}
        >
          {VERDICTS.map((verdict, i) => {
            const delay = 40 + i * 14;
            const cardAppear = spring({ frame: frame - delay, fps, config: SPRING.bouncy });
            const cardOpacity = Math.max(0, cardAppear);
            const cardScale = 0.88 + Math.max(0, cardAppear) * 0.12;

            const winColor = verdict.winner === "gpt" ? GPT_COLOR : CLAUDE_COLOR;
            const winLabel = verdict.winner === "gpt" ? "GPT-4o" : "Claude Opus 4";

            return (
              <div
                key={i}
                style={{
                  opacity: cardOpacity,
                  transform: `scale(${cardScale})`,
                  backgroundColor: colors.surface,
                  borderRadius: 18,
                  padding: "22px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  fontFamily: FONT.pretendard,
                  borderLeft: `5px solid ${winColor}`,
                }}
              >
                {/* 승자 색상 원형 배지 */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    backgroundColor: winColor,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: type.caption,
                      fontWeight: 900,
                      color: "#000",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {verdict.winner === "gpt" ? "GPT" : "AI"}
                  </span>
                </div>

                {/* 텍스트 영역 */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* 상황 */}
                  <div
                    style={{
                      fontSize: type.label,
                      fontWeight: 700,
                      color: colors.text,
                      marginBottom: 6,
                      lineHeight: 1.3,
                    }}
                  >
                    {verdict.situation}
                  </div>
                  {/* 이유 */}
                  <div
                    style={{
                      fontSize: type.caption,
                      fontWeight: 500,
                      color: colors.muted,
                    }}
                  >
                    {verdict.reason}
                  </div>
                </div>

                {/* 승자 레이블 */}
                <div
                  style={{
                    backgroundColor: `${winColor}22`,
                    border: `2px solid ${winColor}`,
                    borderRadius: 8,
                    padding: "6px 12px",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: type.caption,
                      fontWeight: 800,
                      color: winColor,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {winLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 하단 결론 요약 */}
        <div
          style={{
            marginTop: 32,
            opacity: Math.max(
              0,
              spring({ frame: frame - 100, fps, config: SPRING.smooth })
            ),
            backgroundColor: colors.bgLight,
            borderRadius: 16,
            padding: "20px 24px",
            border: `1px solid ${colors.border}`,
            fontFamily: FONT.pretendard,
            transform: `translate(${trophyWobX * 0.3}px, ${trophyWobY * 0.3}px)`,
          }}
        >
          <div
            style={{
              fontSize: type.body,
              fontWeight: 800,
              color: colors.text,
              marginBottom: 8,
              textAlign: "center",
            }}
          >
            결론
          </div>
          <div
            style={{
              fontSize: type.label,
              fontWeight: 500,
              color: colors.sub,
              lineHeight: 1.6,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div>
              <span style={{ color: CLAUDE_COLOR, fontWeight: 800 }}>Claude</span>
              {" = 코딩·추론·긴 문서"}
            </div>
            <div>
              <span style={{ color: GPT_COLOR, fontWeight: 800 }}>GPT-4o</span>
              {" = 가성비·속도·이미지 생성"}
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
