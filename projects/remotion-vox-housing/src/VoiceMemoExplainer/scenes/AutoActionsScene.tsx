// ============================================================
// AutoActionsScene — 3 results (Calendar / Alert / File) (~12s)
// caption → title → 3 result cards stagger → checkmarks → insight → wobble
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
import { ACTION_RESULTS, VM_COLOR } from "../data";

export const AutoActionsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-25): Caption + title
  const captionAppear = spring({ frame, fps, config: SPRING.snappy });
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 200],
  );

  // Phase 4: Bottom insight
  const insightAppear = spring({ frame: frame - 130, fps, config: SPRING.bouncy });
  const insightWobbleX = noise2D("insight-x", frame * 0.035, 0) * 2;
  const insightWobbleY = noise2D("insight-y", 0, frame * 0.035) * 2;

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
        {/* Caption */}
        <div
          style={{
            opacity: Math.max(0, captionAppear),
            transform: `translateY(${(1 - Math.max(0, captionAppear)) * 12}px)`,
            fontSize: type.caption,
            fontWeight: 700,
            color: VM_COLOR,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            marginBottom: 12,
          }}
        >
          AUTO RESULTS
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="자동으로 처리되는 3가지"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
            delay={5}
          />
        </div>

        {/* Accent bar */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: VM_COLOR,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* 3 Result cards */}
        <div
          style={{
            display: "flex",
            gap: 32,
            width: "100%",
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          {ACTION_RESULTS.map((action, i) => {
            // Phase 2 (f25-90): Cards slide in L/R/L
            const cardDelay = 25 + i * 18;
            const cardAppear = spring({
              frame: frame - cardDelay,
              fps,
              config: SPRING.bouncy,
            });
            const slideDir = i % 2 === 0 ? -1 : 1;
            const slideX = interpolate(
              Math.max(0, cardAppear),
              [0, 1],
              [slideDir * 60, 0],
            );
            const cardY = interpolate(
              Math.max(0, cardAppear),
              [0, 1],
              [40, 0],
            );

            // Phase 3 (f80-120): Checkmarks
            const checkDelay = 80 + i * 10;
            const checkAppear = spring({
              frame: frame - checkDelay,
              fps,
              config: SPRING.bouncy,
            });

            // Wobble after f150
            const wobbleX = noise2D(`act-${i}`, frame * 0.025, i) * 2;
            const wobbleY = noise2D(`act-${i}`, i, frame * 0.025) * 2;

            return (
              <div
                key={action.title}
                style={{
                  opacity: Math.max(0, cardAppear),
                  transform: `translateX(${slideX}px) translateY(${cardY}px) translate(${frame > 150 ? wobbleX : 0}px, ${frame > 150 ? wobbleY : 0}px)`,
                  backgroundColor: colors.surface,
                  borderRadius: 20,
                  padding: "40px 36px",
                  flex: 1,
                  maxWidth: 380,
                  textAlign: "center",
                  fontFamily: FONT.pretendard,
                  borderTop: `4px solid ${action.color}`,
                  position: "relative",
                }}
              >
                {/* Icon */}
                <div style={{ fontSize: 48, marginBottom: 16 }}>
                  {action.icon}
                </div>

                {/* Title */}
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 800,
                    color: colors.text,
                    marginBottom: 12,
                  }}
                >
                  {action.title}
                </div>

                {/* Subtitle */}
                <div
                  style={{
                    fontSize: type.body * 0.85,
                    fontWeight: 500,
                    color: colors.muted,
                    lineHeight: 1.4,
                  }}
                >
                  {action.subtitle}
                </div>

                {/* Checkmark */}
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 18,
                    opacity: Math.max(0, checkAppear),
                    transform: `scale(${0.3 + Math.max(0, checkAppear) * 0.7})`,
                    fontSize: type.subtitle,
                    fontWeight: 900,
                    color: action.color,
                  }}
                >
                  {"\u2713"}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom insight */}
        <div
          style={{
            marginTop: 40,
            opacity: Math.max(0, insightAppear),
            transform: `scale(${0.85 + Math.max(0, insightAppear) * 0.15}) translate(${insightWobbleX}px, ${insightWobbleY}px)`,
            backgroundColor: `${VM_COLOR}15`,
            borderRadius: 14,
            padding: "16px 36px",
            borderLeft: `5px solid ${VM_COLOR}`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: type.body,
              fontWeight: 700,
              color: VM_COLOR,
            }}
          >
            녹음만 하면 나머지는 알아서!
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
