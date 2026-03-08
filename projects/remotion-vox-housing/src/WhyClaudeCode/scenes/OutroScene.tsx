// ============================================================
// OutroScene — 브랜드 텍스트 + 마무리 메시지 + 출처
// premium fade, 감정 여운
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain, SplitTextReveal } from "../../shared/components";
import { SOURCES } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 브랜드 텍스트
  const brandAppear = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.bouncy }));

  // 서브 메시지
  const subAppear = Math.max(0, spring({ frame: frame - 40, fps, config: SPRING.smooth }));

  // CTA
  const ctaAppear = Math.max(0, spring({ frame: frame - 80, fps, config: SPRING.snappy }));

  // accent 라인
  const lineW = Math.max(0, spring({ frame: frame - 60, fps, config: SPRING.smooth })) * 200;

  // 출처
  const sourceAppear = Math.max(0, spring({ frame: frame - 100, fps, config: SPRING.smooth }));

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 브랜드 텍스트 */}
        <div
          style={{
            opacity: brandAppear,
            transform: `scale(${0.8 + brandAppear * 0.2})`,
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.03em",
            marginBottom: 32,
          }}
        >
          Claude Code
        </div>

        {/* accent 라인 */}
        <div
          style={{
            width: lineW,
            height: 4,
            backgroundColor: colors.accent,
            borderRadius: 2,
            marginBottom: 40,
          }}
        />

        {/* 서브 메시지 */}
        <div
          style={{
            opacity: subAppear,
            transform: `translateY(${(1 - subAppear) * 16}px)`,
            marginBottom: 24,
          }}
        >
          <SplitTextReveal
            text="알려주는 게 아니라, 직접 해주는 AI"
            fontSize={type.subtitle}
            fontWeight={700}
            color={colors.text}
            align="center"
            delay={40}
            theme="dark"
            platform="youtube"
          />
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: ctaAppear,
            transform: `translateY(${(1 - ctaAppear) * 12}px)`,
            fontSize: type.body,
            fontWeight: 600,
            color: colors.sub,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          HOC 강의에서 배운 것, 지금 써먹으세요
        </div>
      </AbsoluteFill>

      {/* 출처 */}
      <div
        style={{
          position: "absolute",
          bottom: layout.sourceBottom,
          left: layout.padX,
          right: layout.padX,
          opacity: sourceAppear * 0.5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        {SOURCES.map((src, i) => (
          <div
            key={i}
            style={{
              fontSize: type.caption,
              fontWeight: 500,
              color: colors.muted,
              fontFamily: FONT.pretendard,
            }}
          >
            {src}
          </div>
        ))}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
