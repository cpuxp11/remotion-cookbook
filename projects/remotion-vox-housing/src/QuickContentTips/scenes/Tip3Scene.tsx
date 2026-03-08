// ============================================================
// Tip3Scene — 3초 타이틀 영상 + 본문 인사이트
// Platform: reels (1080x1920)
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { TIPS } from "../data";

export const Tip3Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");
  const tip = TIPS[2];

  // 넘버 등장
  const numAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 15, fps, config: SPRING.snappy });

  // 서브타이틀 등장
  const subAppear = spring({ frame: frame - 25, fps, config: SPRING.smooth });

  // 비주얼 카드 (Before/After 스타일)
  const videoCardAppear = spring({ frame: frame - 40, fps, config: SPRING.bouncy });
  const captionCardAppear = spring({ frame: frame - 55, fps, config: SPRING.bouncy });

  // 화살표
  const arrowAppear = spring({ frame: frame - 50, fps, config: SPRING.snappy });

  // 디테일
  const detailAppear = spring({ frame: frame - 80, fps, config: SPRING.smooth });

  // 액센트 바
  const barWidth = interpolate(
    Math.max(0, spring({ frame: frame - 20, fps, config: SPRING.snappy })),
    [0, 1],
    [0, 160]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 배경 장식 */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          left: -30,
          fontSize: 250,
          opacity: 0.04,
          color: tip.color,
          lineHeight: 1,
        }}
      >
        ⚡
      </div>

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "280px 80px 280px",
        }}
      >
        {/* TIP 넘버 */}
        <div
          style={{
            opacity: Math.max(0, numAppear),
            transform: `scale(${0.6 + Math.max(0, numAppear) * 0.4})`,
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.25em",
            color: tip.color,
            fontFamily: FONT.pretendard,
            marginBottom: 20,
          }}
        >
          TIP {tip.number}
        </div>

        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 30}px)`,
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}
        >
          {tip.title}
        </div>

        {/* 액센트 바 */}
        <div
          style={{
            width: barWidth,
            height: 4,
            backgroundColor: tip.color,
            borderRadius: 2,
            marginBottom: 16,
          }}
        />

        {/* 서브타이틀 */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            fontSize: type.subtitle,
            fontWeight: 700,
            color: tip.color,
            fontFamily: FONT.pretendard,
            marginBottom: 48,
          }}
        >
          {tip.subtitle}
        </div>

        {/* 비주얼: 영상 미끼 → 본문 본체 */}
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 32 }}>
          {/* 영상 카드 (미끼) */}
          <div
            style={{
              opacity: Math.max(0, videoCardAppear),
              transform: `scale(${0.85 + Math.max(0, videoCardAppear) * 0.15})`,
              flex: 1,
              backgroundColor: colors.surface,
              borderRadius: 16,
              padding: "28px 20px",
              textAlign: "center",
              borderTop: `4px solid ${tip.color}`,
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 8, lineHeight: 1 }}>🎥</div>
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: tip.color,
                fontFamily: FONT.pretendard,
                marginBottom: 4,
              }}
            >
              3초
            </div>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 600,
                color: colors.muted,
                fontFamily: FONT.pretendard,
              }}
            >
              타이틀만
            </div>
          </div>

          {/* 화살표 */}
          <div
            style={{
              opacity: Math.max(0, arrowAppear),
              fontSize: type.subtitle,
              color: colors.accent,
              fontWeight: 900,
              fontFamily: FONT.pretendard,
            }}
          >
            +
          </div>

          {/* 본문 카드 (본체) */}
          <div
            style={{
              opacity: Math.max(0, captionCardAppear),
              transform: `scale(${0.85 + Math.max(0, captionCardAppear) * 0.15})`,
              flex: 1,
              backgroundColor: colors.accent,
              borderRadius: 16,
              padding: "28px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 8, lineHeight: 1 }}>📝</div>
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: "#000",
                fontFamily: FONT.pretendard,
                marginBottom: 4,
              }}
            >
              본문
            </div>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 600,
                color: "#333",
                fontFamily: FONT.pretendard,
              }}
            >
              인사이트
            </div>
          </div>
        </div>

        {/* 디테일 */}
        <div
          style={{
            opacity: Math.max(0, detailAppear),
            transform: `translateY(${(1 - Math.max(0, detailAppear)) * 12}px)`,
            fontSize: type.label,
            fontWeight: 600,
            color: colors.sub,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          {tip.detail}
        </div>

        {/* 추천인 */}
        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 95, fps, config: SPRING.smooth })),
            marginTop: 24,
            fontSize: type.caption,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          추천: 34기_신윤주
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
