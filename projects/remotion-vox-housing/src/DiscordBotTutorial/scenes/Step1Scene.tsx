// ============================================================
// Step1Scene — STEP 1. 봇 만들기
// 체크리스트 아이템 스태거 슬라이드인
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { STEP1_ITEMS } from "../data";

export const Step1Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 스텝 배지 등장
  const badgeAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });

  // accent 라인
  const lineW = interpolate(
    spring({ frame: frame - 30, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 320]
  );

  // 각 체크리스트 아이템 스태거 (40프레임 이후, 12프레임 간격)
  const itemSprings = STEP1_ITEMS.map((_, i) =>
    spring({ frame: frame - 45 - i * 14, fps, config: SPRING.snappy })
  );

  // 체크 아이콘 등장 (각 아이템보다 10프레임 뒤)
  const checkSprings = STEP1_ITEMS.map((_, i) =>
    spring({ frame: frame - 55 - i * 14, fps, config: SPRING.bouncy })
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 160px",
          gap: 0,
        }}
      >
        {/* STEP 배지 */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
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
            STEP 1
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
            lineHeight: 1.1,
            marginBottom: 16,
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 16}px)`,
          }}
        >
          봇 만들기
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

        {/* 체크리스트 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {STEP1_ITEMS.map((item, i) => {
            const s = itemSprings[i];
            const cs = checkSprings[i];
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  opacity: Math.max(0, s),
                  transform: `translateX(${(1 - Math.max(0, s)) * -32}px)`,
                }}
              >
                {/* 번호 배지 */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    backgroundColor: colors.surface,
                    border: `2px solid ${colors.accent}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: type.body,
                    fontWeight: 900,
                    color: colors.accent,
                    fontFamily: FONT.pretendard,
                    flexShrink: 0,
                    transform: `scale(${Math.max(0, cs)})`,
                  }}
                >
                  {i + 1}
                </div>

                {/* 아이템 텍스트 */}
                <div
                  style={{
                    fontSize: type.body,
                    fontWeight: 600,
                    color: colors.text,
                    fontFamily: FONT.pretendard,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item}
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
