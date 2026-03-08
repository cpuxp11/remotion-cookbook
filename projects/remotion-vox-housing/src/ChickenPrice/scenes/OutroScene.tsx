import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";

// OutroScene: 마무리 — SplitTextReveal + 출처 + FilmGrain
export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  // accent 바 등장 (왼→오)
  const barWidth = interpolate(
    spring({ frame: frame - 5, fps, config: SPRING.smooth }),
    [0, 1], [0, 280]
  );

  // 소제목 등장
  const subAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });

  // 출처 등장
  const sourceAppear = spring({ frame: frame - 110, fps, config: SPRING.smooth });

  // CTA 등장
  const ctaAppear = spring({ frame: frame - 130, fps, config: SPRING.bouncy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: `${layout.padY}px ${layout.padX}px`,
          gap: 0,
        }}
      >
        {/* 소제목 */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            transform: `translateY(${(1 - subAppear) * 16}px)`,
            fontSize: type.label,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.1em",
            marginBottom: 24,
          }}
        >
          그래서, 3만원 치킨은 비싼 건가?
        </div>

        {/* 메인 SplitTextReveal */}
        <SplitTextReveal
          text="당신이 낸 3만원의 진짜 이야기"
          fontSize={type.impact}
          fontWeight={900}
          color={colors.text}
          staggerFrames={5}
          align="left"
          theme="dark"
          platform="youtube"
          delay={30}
        />

        {/* accent 언더바 */}
        <div style={{ marginTop: 28, marginBottom: 40 }}>
          <div
            style={{
              width: barWidth,
              height: 6,
              backgroundColor: colors.accent,
              borderRadius: 3,
            }}
          />
        </div>

        {/* 두 번째 줄 */}
        <SplitTextReveal
          text="닭은 안 오른다. 수수료가 오른다."
          fontSize={type.subtitle}
          fontWeight={700}
          color={colors.muted}
          staggerFrames={4}
          align="left"
          theme="dark"
          platform="youtube"
          delay={60}
        />

        {/* 출처 */}
        <div
          style={{
            marginTop: 64,
            opacity: Math.max(0, sourceAppear),
            transform: `translateY(${(1 - sourceAppear) * 10}px)`,
            fontFamily: FONT.pretendard,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              color: colors.muted,
              lineHeight: 1.8,
            }}
          >
            데이터 출처: aT 한국농수산식품유통공사 · 공정거래위원회 · 배달의민족·쿠팡이츠 공시
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            marginTop: 32,
            opacity: Math.max(0, ctaAppear),
            transform: `scale(${0.9 + Math.max(0, ctaAppear) * 0.1})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            fontFamily: FONT.pretendard,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: colors.accent,
            }}
          />
          <span
            style={{
              fontSize: type.body,
              fontWeight: 700,
              color: colors.accent,
            }}
          >
            구독하면 다음 편 먼저 보여드립니다
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.05} />
    </AbsoluteFill>
  );
};
