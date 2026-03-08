// ============================================================
// OutroScene — 출처 + 클로징
// SplitTextReveal + 가격 리마인더 + SOURCES 목록
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain, SplitTextReveal } from "../../shared/components";
import { SOURCES, NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 가격 리마인더
  const priceAppear = spring({ frame: frame - 55, fps, config: SPRING.snappy });

  // 출처 목록
  const sourcesAppear = spring({ frame: frame - 80, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingLeft: layout.padX,
          paddingRight: layout.padX,
          gap: 0,
        }}
      >
        {/* 메인 질문 — SplitTextReveal */}
        <div style={{ marginBottom: 48 }}>
          <SplitTextReveal
            text="어떤 구독을 선택하시겠습니까?"
            fontSize={type.title}
            fontWeight={900}
            align="center"
            staggerFrames={5}
            theme="dark"
            platform="youtube"
            delay={5}
          />
        </div>

        {/* 가격 리마인더 */}
        <div
          style={{
            opacity: Math.max(0, priceAppear),
            transform: `translateY(${(1 - priceAppear) * 20}px)`,
            display: "flex",
            gap: 48,
            alignItems: "center",
            marginBottom: 64,
            fontFamily: FONT.pretendard,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 700,
                color: NETFLIX_COLOR,
                letterSpacing: "0.12em",
                marginBottom: 8,
              }}
            >
              NETFLIX 스탠다드
            </div>
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: colors.text,
              }}
            >
              13,500
              <span style={{ fontSize: type.label, fontWeight: 500, color: colors.muted, marginLeft: 4 }}>
                원/월
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: type.impact,
              fontWeight: 900,
              color: colors.border,
              fontFamily: FONT.pretendard,
            }}
          >
            vs
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 700,
                color: YOUTUBE_COLOR,
                letterSpacing: "0.12em",
                marginBottom: 8,
              }}
            >
              YOUTUBE PREMIUM
            </div>
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: colors.text,
              }}
            >
              14,900
              <span style={{ fontSize: type.label, fontWeight: 500, color: colors.muted, marginLeft: 4 }}>
                원/월
              </span>
            </div>
          </div>
        </div>

        {/* accent 구분선 */}
        <div
          style={{
            width: 120,
            height: 3,
            backgroundColor: colors.accent,
            borderRadius: 2,
            marginBottom: 40,
            opacity: Math.max(0, priceAppear),
          }}
        />

        {/* 출처 목록 */}
        <div
          style={{
            opacity: Math.max(0, sourcesAppear),
            transform: `translateY(${(1 - sourcesAppear) * 12}px)`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.muted,
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              marginBottom: 16,
            }}
          >
            출처
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap" as const,
              gap: "8px 24px",
              justifyContent: "center",
            }}
          >
            {SOURCES.map((src, i) => (
              <span
                key={i}
                style={{
                  fontSize: type.caption,
                  fontWeight: 500,
                  color: colors.muted,
                  opacity: 0.7,
                }}
              >
                {src}
              </span>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
