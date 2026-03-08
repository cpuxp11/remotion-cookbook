// ============================================================
// FlowOverviewScene — 6단계 수평 플로우 (~15s)
// caption → title → 6 flow cards stagger → connector arrows → insight → wobble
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
import { FLOW_STEPS, VM_COLOR } from "../data";

export const FlowOverviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-25): Caption + title
  const captionAppear = spring({ frame, fps, config: SPRING.snappy });
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 300],
  );

  // Phase 5: Bottom insight
  const insightAppear = spring({ frame: frame - 160, fps, config: SPRING.bouncy });
  const insightWobbleX = noise2D("insight-x", frame * 0.035, 0) * 2;
  const insightWobbleY = noise2D("insight-y", 0, frame * 0.035) * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "50px 80px",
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
          HOW IT WORKS
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="전체 자동화 흐름"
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
            marginBottom: 40,
          }}
        />

        {/* Flow cards: 2 rows of 3 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            width: "100%",
            alignItems: "center",
          }}
        >
          {[0, 1].map((row) => (
            <div
              key={row}
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {FLOW_STEPS.slice(row * 3, row * 3 + 3).map((step, i) => {
                const globalIdx = row * 3 + i;
                const cardDelay = 25 + globalIdx * 12;
                const cardAppear = spring({
                  frame: frame - cardDelay,
                  fps,
                  config: SPRING.bouncy,
                });
                const slideDir = globalIdx % 2 === 0 ? -1 : 1;
                const slideX = interpolate(
                  Math.max(0, cardAppear),
                  [0, 1],
                  [slideDir * 50, 0],
                );
                const cardY = interpolate(
                  Math.max(0, cardAppear),
                  [0, 1],
                  [30, 0],
                );

                // Connector arrow
                const connDelay = 40 + globalIdx * 12;
                const connAppear = spring({
                  frame: frame - connDelay,
                  fps,
                  config: SPRING.smooth,
                });

                // Wobble after f200
                const wobbleX = noise2D(`flow-${globalIdx}`, frame * 0.025, globalIdx) * 2;
                const wobbleY = noise2D(`flow-${globalIdx}`, globalIdx, frame * 0.025) * 2;

                return (
                  <React.Fragment key={step.number}>
                    <div
                      style={{
                        opacity: Math.max(0, cardAppear),
                        transform: `translateX(${slideX}px) translateY(${cardY}px) translate(${frame > 200 ? wobbleX : 0}px, ${frame > 200 ? wobbleY : 0}px)`,
                        backgroundColor: colors.surface,
                        borderRadius: 16,
                        padding: "24px 20px",
                        width: 240,
                        textAlign: "center",
                        fontFamily: FONT.pretendard,
                        borderTop: `4px solid ${VM_COLOR}`,
                      }}
                    >
                      {/* Icon */}
                      <div style={{ fontSize: 36, marginBottom: 8 }}>
                        {step.icon}
                      </div>
                      {/* Step number */}
                      <div
                        style={{
                          fontSize: type.caption,
                          fontWeight: 800,
                          color: VM_COLOR,
                          marginBottom: 6,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        STEP {step.number}
                      </div>
                      {/* Title */}
                      <div
                        style={{
                          fontSize: type.body,
                          fontWeight: 800,
                          color: colors.text,
                          marginBottom: 6,
                        }}
                      >
                        {step.title}
                      </div>
                      {/* Subtitle */}
                      <div
                        style={{
                          fontSize: type.caption,
                          fontWeight: 500,
                          color: colors.muted,
                          lineHeight: 1.3,
                        }}
                      >
                        {step.subtitle}
                      </div>
                    </div>

                    {/* Arrow between cards (not after last in row) */}
                    {i < 2 && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          opacity: Math.max(0, connAppear),
                          transform: `scaleX(${Math.max(0, connAppear)})`,
                        }}
                      >
                        <svg width="36" height="24" viewBox="0 0 36 24">
                          <line
                            x1="0"
                            y1="12"
                            x2="26"
                            y2="12"
                            stroke={VM_COLOR}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="30"
                            strokeDashoffset={30 * (1 - Math.max(0, connAppear))}
                          />
                          <polygon
                            points="24,6 36,12 24,18"
                            fill={VM_COLOR}
                            opacity={Math.max(0, connAppear) > 0.8 ? 1 : 0}
                          />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          ))}

          {/* Down arrow between rows */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>

        {/* Bottom insight */}
        <div
          style={{
            marginTop: 32,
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
            녹음 → 요약 → 일정 등록, 모두 자동!
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
