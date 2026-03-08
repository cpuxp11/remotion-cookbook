// ============================================================
// Step4Scene — STEP 4. 사용법
// 커맨드 카드 3개 스태거 등장
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { STEP4_COMMANDS } from "../data";

export const Step4Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const badgeAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const titleAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });
  const lineW = interpolate(
    spring({ frame: frame - 30, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 320]
  );

  // 카드 스태거 (각 20프레임 간격)
  const cardSprings = STEP4_COMMANDS.map((_, i) =>
    spring({ frame: frame - 50 - i * 22, fps, config: SPRING.bouncy })
  );

  const CARD_COLORS = [colors.accent, colors.safe, colors.blue] as const;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 160px",
        }}
      >
        {/* STEP 배지 */}
        <div
          style={{
            display: "inline-flex",
            marginBottom: 24,
            opacity: Math.max(0, badgeAppear),
            transform: `translateX(${(1 - badgeAppear) * -20}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: colors.accent,
              color: colors.bg,
              fontSize: type.caption,
              fontWeight: 900,
              fontFamily: FONT.pretendard,
              padding: "6px 20px",
              borderRadius: 4,
              letterSpacing: "0.12em",
            }}
          >
            STEP 4
          </div>
        </div>

        {/* 타이틀 */}
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.03em",
            marginBottom: 16,
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 16}px)`,
          }}
        >
          사용법
        </div>

        {/* accent 라인 */}
        <div
          style={{
            width: lineW,
            height: 5,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 56,
          }}
        />

        {/* 커맨드 카드 3개 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {STEP4_COMMANDS.map((item, i) => {
            const s = cardSprings[i];
            const accentColor = CARD_COLORS[i];
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0,
                  opacity: Math.max(0, s),
                  transform: `translateY(${(1 - Math.max(0, s)) * 24}px) scale(${Math.max(0.92, s)})`,
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  overflow: "hidden",
                  border: `2px solid ${colors.border}`,
                }}
              >
                {/* 왼쪽 accent 바 */}
                <div
                  style={{
                    width: 8,
                    alignSelf: "stretch",
                    backgroundColor: accentColor,
                    flexShrink: 0,
                  }}
                />

                {/* 카드 내용 */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "28px 36px",
                  }}
                >
                  {/* 커맨드 */}
                  <div
                    style={{
                      fontSize: type.body,
                      fontWeight: 800,
                      color: accentColor,
                      fontFamily: FONT.mono,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.cmd}
                  </div>

                  {/* 화살표 */}
                  <div
                    style={{
                      fontSize: type.subtitle,
                      color: colors.muted,
                      fontWeight: 300,
                      margin: "0 32px",
                    }}
                  >
                    →
                  </div>

                  {/* 설명 */}
                  <div
                    style={{
                      fontSize: type.body,
                      fontWeight: 600,
                      color: colors.text,
                      fontFamily: FONT.pretendard,
                      textAlign: "right",
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
