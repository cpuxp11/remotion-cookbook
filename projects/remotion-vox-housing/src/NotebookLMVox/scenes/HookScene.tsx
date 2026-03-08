// ============================================================
// HookScene — "자료조사 하다가 파일 난장판?" (210f = 7s)
// Dense multi-phase: caption → title → bar+pills → subtitle → CTA → wobble
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { FILE_PILLS } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const pillColors = [
    "#FF6B6B", "#4A90D9", "#FF4B4B", "#4AC97E", "#FFE234", "#B8B8B8",
  ];

  // Phase 1 (f0-15): Caption tag slides in
  const captionAppear = spring({ frame: frame - 0, fps, config: SPRING.snappy });

  // Phase 2 (f15-30): Title via SplitTextReveal
  const titleDelay = 10;

  // Phase 3 (f30-60): Accent bar + 6 pills stagger every 5 frames
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 25, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 400],
  );

  // Phase 4 (f60-90): Subtitle fades in + quote marks animate
  const subAppear = spring({ frame: frame - 55, fps, config: SPRING.smooth });
  const quoteScale = spring({ frame: frame - 50, fps, config: SPRING.bouncy });

  // Phase 5 (f90-130): Bottom CTA card bounces in
  const ctaAppear = spring({ frame: frame - 85, fps, config: SPRING.bouncy });
  const ctaWobbleX = noise2D("cta-x", frame * 0.04, 0) * 2;
  const ctaWobbleY = noise2D("cta-y", 0, frame * 0.04) * 2;

  // Phase 6 (f130+): Perpetual noise on pills + CTA pulse
  const ctaPulse = interpolate(
    Math.sin(frame * 0.12),
    [-1, 1],
    [0.97, 1.03],
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 160px",
        }}
      >
        {/* Caption tag */}
        <div
          style={{
            opacity: Math.max(0, captionAppear),
            transform: `translateY(${(1 - Math.max(0, captionAppear)) * 16}px)`,
            fontSize: type.caption,
            fontWeight: 700,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            marginBottom: 20,
          }}
        >
          NOTEBOOKLM TUTORIAL
        </div>

        {/* Main title - SplitTextReveal */}
        <div style={{ marginBottom: 16 }}>
          <SplitTextReveal
            text="자료조사 하다가 파일 난장판?"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
            delay={titleDelay}
          />
        </div>

        {/* Accent underline */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 32,
          }}
        />

        {/* File pills stagger — tight 5f gap */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap" as const,
            gap: 14,
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          {FILE_PILLS.map((pill, i) => {
            const pillAppear = spring({
              frame: frame - 30 - i * 5,
              fps,
              config: SPRING.bouncy,
            });
            const wobbleX = noise2D(`pill-${i}`, frame * 0.035, i) * 3;
            const wobbleY = noise2D(`pill-${i}`, i, frame * 0.035) * 3;

            return (
              <div
                key={pill}
                style={{
                  opacity: Math.max(0, pillAppear),
                  transform: `scale(${0.6 + Math.max(0, pillAppear) * 0.4}) translate(${wobbleX}px, ${wobbleY}px)`,
                  backgroundColor: colors.surface,
                  borderRadius: 12,
                  padding: "14px 28px",
                  borderLeft: `4px solid ${pillColors[i]}`,
                  fontFamily: FONT.pretendard,
                }}
              >
                <span
                  style={{
                    fontSize: type.body,
                    fontWeight: 700,
                    color: colors.text,
                  }}
                >
                  {pill}
                </span>
              </div>
            );
          })}
        </div>

        {/* Subtitle with animated quotes */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            lineHeight: 1.5,
            marginBottom: 28,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: colors.accent,
              opacity: Math.max(0, quoteScale) * 0.6,
              transform: `scale(${0.5 + Math.max(0, quoteScale) * 0.5})`,
              display: "inline-block",
            }}
          >
            {"\u201C"}
          </span>
          그 자료 어디 있었더라? 헷갈리다 보면 시간은 훌쩍...
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: colors.accent,
              opacity: Math.max(0, quoteScale) * 0.6,
              transform: `scale(${0.5 + Math.max(0, quoteScale) * 0.5})`,
              display: "inline-block",
            }}
          >
            {"\u201D"}
          </span>
        </div>

        {/* Bottom CTA with wobble + pulse */}
        <div
          style={{
            opacity: Math.max(0, ctaAppear),
            transform: `scale(${(0.8 + Math.max(0, ctaAppear) * 0.2) * (frame > 130 ? ctaPulse : 1)}) translate(${ctaWobbleX}px, ${ctaWobbleY}px)`,
            backgroundColor: colors.surface,
            borderRadius: 16,
            padding: "20px 40px",
            borderTop: `4px solid ${colors.accent}`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 800,
              color: colors.accent,
            }}
          >
            AI 툴 하나로 해결 (무료!)
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
