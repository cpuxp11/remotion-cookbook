// ============================================================
// OutroScene — 마무리
// "지금 바로 만들어보세요!" + @noonoji 브랜딩 + FilmGrain
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { BRANDING } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 상단 accent 바
  const barW = interpolate(
    spring({ frame: frame - 5, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 140]
  );

  // 메인 메시지 등장
  const line1Appear = spring({ frame: frame - 20, fps, config: SPRING.bouncy });
  const line2Appear = spring({ frame: frame - 45, fps, config: SPRING.bouncy });

  // 구분선
  const dividerAppear = spring({ frame: frame - 70, fps, config: SPRING.smooth });

  // 이모지 장식
  const emojiAppear = spring({ frame: frame - 55, fps, config: SPRING.bouncy });

  // 브랜딩
  const brandAppear = spring({ frame: frame - 85, fps, config: SPRING.smooth });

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
        {/* 상단 accent 바 */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 52,
          }}
        />

        {/* 메인 메시지 줄 1 */}
        <div
          style={{
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            opacity: Math.max(0, line1Appear),
            transform: `translateY(${(1 - Math.max(0, line1Appear)) * 20}px)`,
          }}
        >
          지금 바로
        </div>

        {/* 메인 메시지 줄 2 — accent 강조 */}
        <div
          style={{
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            marginTop: 8,
            marginBottom: 48,
            opacity: Math.max(0, line2Appear),
            transform: `translateY(${(1 - Math.max(0, line2Appear)) * 20}px)`,
          }}
        >
          만들어보세요!
        </div>

        {/* 이모지 장식 줄 */}
        <div
          style={{
            display: "flex",
            gap: 20,
            marginBottom: 48,
            opacity: Math.max(0, emojiAppear),
            transform: `scale(${Math.max(0, emojiAppear)})`,
          }}
        >
          {["🤖", "✅", "🎉", "⚡"].map((emoji, i) => (
            <span
              key={i}
              style={{
                fontSize: 52,
                transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 8 * (1 - Math.max(0, emojiAppear))}deg)`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* 구분선 */}
        <div
          style={{
            width: 80,
            height: 3,
            backgroundColor: colors.surface,
            borderRadius: 2,
            marginBottom: 40,
            opacity: Math.max(0, dividerAppear),
          }}
        />

        {/* 설명 텍스트 */}
        <div
          style={{
            opacity: Math.max(0, dividerAppear),
            transform: `translateY(${(1 - Math.max(0, dividerAppear)) * 12}px)`,
            fontSize: type.label,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            lineHeight: 1.6,
          }}
        >
          코딩 경험 없이도 Discord 봇 제작 가능
        </div>

        {/* 브랜딩 — 우측 하단 */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 160,
            opacity: Math.max(0, brandAppear),
            transform: `translateY(${(1 - Math.max(0, brandAppear)) * 12}px)`,
            textAlign: "right",
            fontFamily: FONT.pretendard,
          }}
        >
          <div
            style={{
              fontSize: type.label,
              fontWeight: 900,
              color: colors.accent,
              letterSpacing: "0.04em",
            }}
          >
            {BRANDING}
          </div>
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 500,
              color: colors.muted,
              marginTop: 6,
            }}
          >
            디스코드 봇 튜토리얼
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.06} />
    </AbsoluteFill>
  );
};
