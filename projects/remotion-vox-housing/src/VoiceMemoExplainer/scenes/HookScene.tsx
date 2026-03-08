// ============================================================
// HookScene — "녹음 후 반복 작업, 자동화하세요" (~8s)
// caption → title → pain pills stagger → subtitle → CTA → wobble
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
import { PAIN_PILLS, VM_COLOR } from "../data";

const PILL_COLORS = ["#FF6B6B", "#FF9F43", "#FFE234", "#4A90D9"];

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-15): Caption tag
  const captionAppear = spring({ frame, fps, config: SPRING.snappy });

  // Phase 2 (f10-30): Title via SplitTextReveal
  const titleDelay = 10;

  // Phase 3 (f25-55): Accent bar
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 25, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 400],
  );

  // Phase 4 (f30-65): 4 pain pills stagger every 6 frames
  // (inside map below)

  // Phase 5 (f65-95): Subtitle
  const subAppear = spring({ frame: frame - 60, fps, config: SPRING.smooth });
  const quoteScale = spring({ frame: frame - 55, fps, config: SPRING.bouncy });

  // Phase 6 (f95-130): CTA card bounces in
  const ctaAppear = spring({ frame: frame - 90, fps, config: SPRING.bouncy });
  const ctaWobbleX = noise2D("cta-x", frame * 0.04, 0) * 2;
  const ctaWobbleY = noise2D("cta-y", 0, frame * 0.04) * 2;

  // Phase 7 (f130+): Perpetual pulse
  const ctaPulse = interpolate(Math.sin(frame * 0.12), [-1, 1], [0.97, 1.03]);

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
        {/* Caption */}
        <div
          style={{
            opacity: Math.max(0, captionAppear),
            transform: `translateY(${(1 - Math.max(0, captionAppear)) * 16}px)`,
            fontSize: type.caption,
            fontWeight: 700,
            color: VM_COLOR,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            marginBottom: 20,
          }}
        >
          VOICE MEMO AUTOMATION
        </div>

        {/* Title */}
        <div style={{ marginBottom: 16 }}>
          <SplitTextReveal
            text="녹음 한 번이면, 정리는 자동"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
            delay={titleDelay}
          />
        </div>

        {/* Accent bar */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: VM_COLOR,
            borderRadius: 3,
            marginBottom: 32,
          }}
        />

        {/* Pain pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap" as const,
            gap: 14,
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          {PAIN_PILLS.map((pill, i) => {
            const pillAppear = spring({
              frame: frame - 30 - i * 6,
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
                  borderLeft: `4px solid ${PILL_COLORS[i]}`,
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

        {/* Subtitle with quotes */}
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
              color: VM_COLOR,
              opacity: Math.max(0, quoteScale) * 0.6,
              transform: `scale(${0.5 + Math.max(0, quoteScale) * 0.5})`,
              display: "inline-block",
            }}
          >
            {"\u201C"}
          </span>
          매번 듣고, 정리하고, 등록하고... 반복의 끝은?
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: VM_COLOR,
              opacity: Math.max(0, quoteScale) * 0.6,
              transform: `scale(${0.5 + Math.max(0, quoteScale) * 0.5})`,
              display: "inline-block",
            }}
          >
            {"\u201D"}
          </span>
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: Math.max(0, ctaAppear),
            transform: `scale(${(0.8 + Math.max(0, ctaAppear) * 0.2) * (frame > 130 ? ctaPulse : 1)}) translate(${ctaWobbleX}px, ${ctaWobbleY}px)`,
            backgroundColor: colors.surface,
            borderRadius: 16,
            padding: "20px 40px",
            borderTop: `4px solid ${VM_COLOR}`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 800,
              color: VM_COLOR,
            }}
          >
            자동화 시스템으로 해결
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
