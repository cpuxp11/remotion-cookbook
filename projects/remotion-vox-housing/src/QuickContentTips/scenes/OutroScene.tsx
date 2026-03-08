// ============================================================
// OutroScene — 3가지 팁 요약 + 출처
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
import { FilmGrain } from "../../shared/components";
import { TIPS, SOURCES } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  // 타이틀
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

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
        {/* 헤드라인 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 16}px)`,
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            marginBottom: 12,
            lineHeight: 1.2,
          }}
        >
          날먹 콘텐츠 3종 세트
        </div>

        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            marginBottom: 40,
            textAlign: "center",
          }}
        >
          시간 없을 때 써먹자
        </div>

        {/* 팁 요약 카드들 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            width: "100%",
            marginBottom: 40,
          }}
        >
          {TIPS.map((tip, i) => {
            const cardDelay = 25 + i * 12;
            const cardAppear = spring({
              frame: frame - cardDelay,
              fps,
              config: SPRING.bouncy,
            });

            return (
              <div
                key={tip.key}
                style={{
                  opacity: Math.max(0, cardAppear),
                  transform: `translateX(${(1 - Math.max(0, cardAppear)) * 60}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  padding: "20px 24px",
                  borderLeft: `5px solid ${tip.color}`,
                }}
              >
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 900,
                    color: tip.color,
                    fontFamily: FONT.pretendard,
                    minWidth: 48,
                  }}
                >
                  {tip.number}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: type.label,
                      fontWeight: 800,
                      color: colors.text,
                      fontFamily: FONT.pretendard,
                      marginBottom: 2,
                    }}
                  >
                    {tip.title}
                  </div>
                  <div
                    style={{
                      fontSize: type.caption,
                      fontWeight: 500,
                      color: colors.muted,
                      fontFamily: FONT.pretendard,
                    }}
                  >
                    {tip.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 출처 */}
        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 75, fps, config: SPRING.smooth })),
            display: "flex",
            gap: 8,
            flexWrap: "wrap" as const,
            justifyContent: "center",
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
                fontFamily: FONT.pretendard,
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
