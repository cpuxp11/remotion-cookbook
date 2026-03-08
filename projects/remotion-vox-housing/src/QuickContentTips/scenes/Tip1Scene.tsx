// ============================================================
// Tip1Scene — 뫼비우스의 계단 + 업계 무한굴레 포맷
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

export const Tip1Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");
  const tip = TIPS[0];

  // 넘버 등장
  const numAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 15, fps, config: SPRING.snappy });

  // 서브타이틀 등장
  const subAppear = spring({ frame: frame - 25, fps, config: SPRING.smooth });

  // 카드 등장
  const cardAppear = spring({ frame: frame - 40, fps, config: SPRING.bouncy });

  // 디테일 등장
  const detailAppear = spring({ frame: frame - 70, fps, config: SPRING.smooth });

  // 액센트 바
  const barWidth = interpolate(
    Math.max(0, spring({ frame: frame - 20, fps, config: SPRING.snappy })),
    [0, 1],
    [0, 160]
  );

  // 무한 회전 (뫼비우스 느낌)
  const rotation = interpolate(frame, [0, 180], [0, 360]);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 배경 장식 — 무한 기호 회전 */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: -60,
          fontSize: 300,
          opacity: 0.04,
          transform: `rotate(${rotation}deg)`,
          color: tip.color,
          lineHeight: 1,
        }}
      >
        ♾️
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
            transform: `translateY(${(1 - Math.max(0, cardAppear)) * 20}px) scale(${0.95 + Math.max(0, cardAppear) * 0.05})`,
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: "36px 32px",
            borderLeft: `5px solid ${tip.color}`,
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

        {/* 디테일 (BGM 정보) */}
        <div
          style={{
            opacity: Math.max(0, detailAppear),
            transform: `translateY(${(1 - Math.max(0, detailAppear)) * 12}px)`,
            marginTop: 32,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 36,
              lineHeight: 1,
            }}
          >
            🎵
          </div>
          <div
            style={{
              fontSize: type.label,
              fontWeight: 600,
              color: colors.sub,
              fontFamily: FONT.pretendard,
            }}
          >
            {tip.detail}
          </div>
        </div>

        {/* 추천인 */}
        <div
          style={{
            opacity: Math.max(0, spring({ frame: frame - 90, fps, config: SPRING.smooth })),
            marginTop: 24,
            fontSize: type.caption,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          추천: 32기_권모니
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
