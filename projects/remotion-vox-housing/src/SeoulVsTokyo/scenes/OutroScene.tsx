// ============================================================
// OutroScene — 핵심 인사이트 요약 + 출처
// SplitTextReveal로 결론 문장, 데이터 카드 3개 stagger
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
import { SEOUL_COLOR, TOKYO_COLOR, SOURCES } from "../data";

const INSIGHTS: { label: string; seoul: string; tokyo: string; winner: "seoul" | "tokyo" | "tie" }[] = [
  { label: "월급", seoul: "$2,603", tokyo: "$2,071", winner: "seoul" },
  { label: "월세(USD)", seoul: "$875", tokyo: "$869", winner: "tie" },
  { label: "교통비", seoul: "$46", tokyo: "$80", winner: "seoul" },
];

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 160px",
        }}
      >
        {/* 메인 결론 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
            marginBottom: 16,
          }}
        >
          <SplitTextReveal
            text="결국, 둘 다 빠듯하다."
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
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
            marginBottom: 64,
            textAlign: "center",
          }}
        >
          서울과 도쿄, 직장인의 지갑은 놀라울 정도로 비슷합니다
        </div>

        {/* 인사이트 카드 3개 */}
        <div style={{ display: "flex", gap: 40, marginBottom: 64 }}>
          {INSIGHTS.map((item, i) => {
            const cardAppear = spring({
              frame: frame - 40 - i * 10,
              fps,
              config: SPRING.bouncy,
            });
            const winColor =
              item.winner === "seoul"
                ? SEOUL_COLOR
                : item.winner === "tokyo"
                  ? TOKYO_COLOR
                  : colors.accent;

            return (
              <div
                key={item.label}
                style={{
                  opacity: Math.max(0, cardAppear),
                  transform: `scale(${0.7 + Math.max(0, cardAppear) * 0.3}) translateY(${(1 - Math.max(0, cardAppear)) * 20}px)`,
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  padding: "32px 40px",
                  minWidth: 280,
                  textAlign: "center",
                  fontFamily: FONT.pretendard,
                  borderTop: `4px solid ${winColor}`,
                }}
              >
                <div
                  style={{
                    fontSize: type.caption,
                    fontWeight: 700,
                    color: colors.muted,
                    letterSpacing: "0.1em",
                    marginBottom: 16,
                  }}
                >
                  {item.label}
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
                  <div>
                    <div
                      style={{
                        fontSize: type.subtitle,
                        fontWeight: 900,
                        color: SEOUL_COLOR,
                      }}
                    >
                      {item.seoul}
                    </div>
                    <div
                      style={{
                        fontSize: type.caption,
                        fontWeight: 600,
                        color: colors.muted,
                        marginTop: 4,
                      }}
                    >
                      서울
                    </div>
                  </div>
                  <div
                    style={{
                      width: 2,
                      backgroundColor: colors.border,
                      alignSelf: "stretch",
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: type.subtitle,
                        fontWeight: 900,
                        color: TOKYO_COLOR,
                      }}
                    >
                      {item.tokyo}
                    </div>
                    <div
                      style={{
                        fontSize: type.caption,
                        fontWeight: 600,
                        color: colors.muted,
                        marginTop: 4,
                      }}
                    >
                      도쿄
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 출처 */}
        <div
          style={{
            opacity: Math.max(
              0,
              spring({ frame: frame - 80, fps, config: SPRING.smooth })
            ),
            display: "flex",
            gap: 20,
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
                padding: "4px 12px",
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
