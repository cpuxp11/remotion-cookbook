// ============================================================
// OutroScene — 요약 + CTA + 출처 (210f = 7s)
// Dense: title reveal → bar → 3 badges stagger → CTA bounce → sources → pulse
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
import { SUMMARY_BADGES, SOURCES, NLM_COLOR } from "../data";

const BADGE_COLORS = ["#4AC97E", "#4A90D9", "#FFE234"];

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-25): SplitTextReveal conclusion
  const titleAppear = spring({ frame: frame - 0, fps, config: SPRING.snappy });

  // Phase 2 (f25-60): Accent bar + subtitle
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 20, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 300],
  );
  const subAppear = spring({ frame: frame - 25, fps, config: SPRING.smooth });

  // Phase 3 (f60-100): 3 summary badges stagger
  // Phase 4 (f100-140): CTA bouncy
  const ctaAppear = spring({ frame: frame - 100, fps, config: SPRING.bouncy });
  const ctaWobbleX = noise2D("cta-x", frame * 0.04, 0) * 2;
  const ctaWobbleY = noise2D("cta-y", 0, frame * 0.04) * 1.5;
  const ctaPulse = interpolate(Math.sin(frame * 0.12), [-1, 1], [0.97, 1.03]);

  // Phase 5 (f140-170): Source tags appear
  const srcAppear = spring({ frame: frame - 135, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 120px",
        }}
      >
        {/* Main conclusion */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 16}px)`,
            marginBottom: 12,
          }}
        >
          <SplitTextReveal
            text="NotebookLM, 이것만 기억하세요"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
            delay={3}
          />
        </div>

        {/* Accent bar */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 16,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            marginBottom: 40,
            textAlign: "center",
          }}
        >
          무료 AI 도구 하나로 자료 정리부터 자소서까지
        </div>

        {/* Summary badge cards */}
        <div style={{ display: "flex", gap: 32, marginBottom: 36 }}>
          {SUMMARY_BADGES.map((badge, i) => {
            const cardAppear = spring({
              frame: frame - 55 - i * 8,
              fps,
              config: SPRING.bouncy,
            });
            const wobbleY = noise2D(`badge-${i}`, i, frame * 0.025) * 2;

            return (
              <div
                key={badge.title}
                style={{
                  opacity: Math.max(0, cardAppear),
                  transform: `scale(${0.7 + Math.max(0, cardAppear) * 0.3}) translateY(${(1 - Math.max(0, cardAppear)) * 16 + (frame > 170 ? wobbleY : 0)}px)`,
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  padding: "32px 40px",
                  minWidth: 280,
                  textAlign: "center",
                  fontFamily: FONT.pretendard,
                  borderTop: `4px solid ${BADGE_COLORS[i]}`,
                }}
              >
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 900,
                    color: BADGE_COLORS[i],
                    marginBottom: 12,
                  }}
                >
                  {badge.title}
                </div>
                <div
                  style={{
                    fontSize: type.body * 0.9,
                    fontWeight: 600,
                    color: colors.muted,
                  }}
                >
                  {badge.subtitle}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA with bounce + perpetual pulse */}
        <div
          style={{
            opacity: Math.max(0, ctaAppear),
            transform: `scale(${(0.8 + Math.max(0, ctaAppear) * 0.2) * (frame > 140 ? ctaPulse : 1)}) translate(${ctaWobbleX}px, ${ctaWobbleY}px)`,
            backgroundColor: NLM_COLOR,
            borderRadius: 16,
            padding: "18px 44px",
            marginBottom: 32,
            fontFamily: FONT.pretendard,
          }}
        >
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: colors.bg,
            }}
          >
            지금 바로 시작하세요
          </span>
        </div>

        {/* Sources */}
        <div
          style={{
            opacity: Math.max(0, srcAppear),
            transform: `translateY(${(1 - Math.max(0, srcAppear)) * 10}px)`,
            display: "flex",
            gap: 16,
            flexWrap: "wrap" as const,
            justifyContent: "center",
            fontFamily: FONT.pretendard,
          }}
        >
          {SOURCES.map((src) => (
            <span
              key={src}
              style={{
                fontSize: type.caption,
                fontWeight: 500,
                color: colors.muted,
                backgroundColor: colors.surface,
                padding: "4px 12px",
                borderRadius: 4,
              }}
            >
              {src}
            </span>
          ))}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
