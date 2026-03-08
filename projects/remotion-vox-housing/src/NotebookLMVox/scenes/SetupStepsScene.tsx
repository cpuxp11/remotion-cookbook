// ============================================================
// SetupStepsScene — 3 Steps (240f = 8s)
// Dense: title+bar → cards L/R/L stagger → connector arrows → checkmarks → insight → wobble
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
import { SETUP_STEPS, NLM_COLOR } from "../data";

export const SetupStepsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-25): Title + accent bar
  const captionAppear = spring({ frame: frame - 0, fps, config: SPRING.snappy });
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 200],
  );

  // Phase 4 (f100-140): Checkmark overlays stagger
  // Phase 5 (f140-180): Bottom insight bounces
  const insightAppear = spring({ frame: frame - 135, fps, config: SPRING.bouncy });
  const insightWobbleX = noise2D("insight-x", frame * 0.035, 0) * 2;
  const insightWobbleY = noise2D("insight-y", 0, frame * 0.035) * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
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
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            marginBottom: 12,
          }}
        >
          GETTING STARTED
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="3단계로 시작하기"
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
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* Step cards with connectors */}
        <div
          style={{
            display: "flex",
            gap: 24,
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {SETUP_STEPS.map((step, i) => {
            // Phase 2 (f25-95): Cards slide in alternating L/R/L
            const cardDelay = 25 + i * 20;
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

            // Phase 3 (f70-100): Connector arrows animate via line drawing
            const connectorDelay = 65 + i * 20;
            const connectorAppear = spring({
              frame: frame - connectorDelay,
              fps,
              config: SPRING.smooth,
            });

            // Phase 4 (f100-140): Checkmarks stagger
            const checkDelay = 100 + i * 12;
            const checkAppear = spring({
              frame: frame - checkDelay,
              fps,
              config: SPRING.bouncy,
            });

            // Phase 6 (f180+): Gentle wobble on all cards
            const wobbleX = noise2D(`step-${i}`, frame * 0.025, i) * 2;
            const wobbleY = noise2D(`step-${i}`, i, frame * 0.025) * 2;

            return (
              <React.Fragment key={step.number}>
                <div
                  style={{
                    opacity: Math.max(0, cardAppear),
                    transform: `translateX(${slideX}px) translateY(${cardY}px) translate(${frame > 180 ? wobbleX : 0}px, ${frame > 180 ? wobbleY : 0}px)`,
                    backgroundColor: colors.surface,
                    borderRadius: 20,
                    padding: "36px 32px",
                    flex: 1,
                    maxWidth: 400,
                    textAlign: "center",
                    fontFamily: FONT.pretendard,
                    borderTop: `4px solid ${NLM_COLOR}`,
                    position: "relative",
                  }}
                >
                  {/* Step number */}
                  <div
                    style={{
                      fontSize: type.hero * 0.35,
                      fontWeight: 900,
                      color: NLM_COLOR,
                      marginBottom: 16,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {step.number}
                  </div>

                  {/* Step title */}
                  <div
                    style={{
                      fontSize: type.subtitle,
                      fontWeight: 800,
                      color: colors.text,
                      marginBottom: 12,
                    }}
                  >
                    {step.title}
                  </div>

                  {/* Step subtitle */}
                  <div
                    style={{
                      fontSize: type.body * 0.85,
                      fontWeight: 500,
                      color: colors.muted,
                      lineHeight: 1.4,
                    }}
                  >
                    {step.subtitle}
                  </div>

                  {/* Checkmark overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 16,
                      opacity: Math.max(0, checkAppear),
                      transform: `scale(${0.3 + Math.max(0, checkAppear) * 0.7})`,
                      fontSize: type.subtitle,
                      fontWeight: 900,
                      color: NLM_COLOR,
                    }}
                  >
                    {"\u2713"}
                  </div>
                </div>

                {/* Arrow connector between cards */}
                {i < SETUP_STEPS.length - 1 && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      opacity: Math.max(0, connectorAppear),
                      transform: `scaleX(${Math.max(0, connectorAppear)})`,
                    }}
                  >
                    <svg width="48" height="32" viewBox="0 0 48 32">
                      <line
                        x1="0"
                        y1="16"
                        x2="36"
                        y2="16"
                        stroke={NLM_COLOR}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="40"
                        strokeDashoffset={40 * (1 - Math.max(0, connectorAppear))}
                      />
                      <polygon
                        points="34,8 48,16 34,24"
                        fill={NLM_COLOR}
                        opacity={Math.max(0, connectorAppear) > 0.8 ? 1 : 0}
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom insight with wobble */}
        <div
          style={{
            marginTop: 40,
            opacity: Math.max(0, insightAppear),
            transform: `scale(${0.85 + Math.max(0, insightAppear) * 0.15}) translate(${insightWobbleX}px, ${insightWobbleY}px)`,
            backgroundColor: `${NLM_COLOR}15`,
            borderRadius: 14,
            padding: "16px 36px",
            borderLeft: `5px solid ${NLM_COLOR}`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: type.body,
              fontWeight: 700,
              color: NLM_COLOR,
            }}
          >
            구글 계정만 있으면 시작!
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
