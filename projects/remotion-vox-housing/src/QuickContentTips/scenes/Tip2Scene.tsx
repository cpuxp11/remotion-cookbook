// ============================================================
// Tip2Scene — 인스타 리믹스 밈콘텐츠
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

export const Tip2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");
  const tip = TIPS[1];

  // 넘버 등장
  const numAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 15, fps, config: SPRING.snappy });

  // 서브타이틀 등장
  const subAppear = spring({ frame: frame - 25, fps, config: SPRING.smooth });

  // 카드 등장
  const cardAppear = spring({ frame: frame - 40, fps, config: SPRING.bouncy });

  // 포인트 카드들
  const point1Appear = spring({ frame: frame - 60, fps, config: SPRING.snappy });
  const point2Appear = spring({ frame: frame - 70, fps, config: SPRING.snappy });
  const point3Appear = spring({ frame: frame - 80, fps, config: SPRING.snappy });

  // 액센트 바
  const barWidth = interpolate(
    Math.max(0, spring({ frame: frame - 20, fps, config: SPRING.snappy })),
    [0, 1],
    [0, 160]
  );

  const POINTS = [
    { text: "편집 거의 불필요", appear: point1Appear },
    { text: "공감이 핵심 포인트", appear: point2Appear },
    { text: "업계 밈 = 바이럴", appear: point3Appear },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 배경 장식 */}
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          left: -40,
          fontSize: 250,
          opacity: 0.04,
          color: tip.color,
          lineHeight: 1,
        }}
      >
        🎬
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

        {/* 설명 카드 */}
        <div
          style={{
            opacity: Math.max(0, cardAppear),
            transform: `translateY(${(1 - Math.max(0, cardAppear)) * 20}px)`,
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: "36px 32px",
            borderLeft: `5px solid ${tip.color}`,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontSize: type.body,
              fontWeight: 600,
              color: colors.text,
              fontFamily: FONT.pretendard,
              lineHeight: 1.6,
              whiteSpace: "pre-line",
            }}
          >
            {tip.description}
          </div>
        </div>

        {/* 포인트 목록 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {POINTS.map((point, i) => (
            <div
              key={i}
              style={{
                opacity: Math.max(0, point.appear),
                transform: `translateX(${(1 - Math.max(0, point.appear)) * 40}px)`,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: tip.color,
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontSize: type.label,
                  fontWeight: 600,
                  color: colors.sub,
                  fontFamily: FONT.pretendard,
                }}
              >
                {point.text}
              </div>
            </div>
          ))}
        </div>

        {/* 추천인 */}
        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 95, fps, config: SPRING.smooth })),
            marginTop: 32,
            fontSize: type.caption,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          추천: 매니저_와니, 19/26/30기_리나몬드
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
