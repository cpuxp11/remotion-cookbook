// ============================================================
// AskAIScene — 질문 -> 답변 -> 출처 확인 흐름 (270f = 9s)
// Dense: title+bar → step cards stagger → connector lines → annotation → insight → wobble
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
import { SplitTextReveal, AnnotationCallout, FilmGrain } from "../../shared/components";
import { ASK_FLOW, NLM_COLOR } from "../data";

export const AskAIScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-25): Title + accent bar
  const captionAppear = spring({ frame: frame - 0, fps, config: SPRING.snappy });
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 250],
  );

  // Phase 5 (f140-180): Annotation callout (handled by component)

  // Phase 6 (f180-220): Bottom insight card
  const insightAppear = spring({ frame: frame - 175, fps, config: SPRING.bouncy });
  const insightWobbleX = noise2D("ins-x", frame * 0.03, 0) * 2;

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
          HOW TO ASK
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="질문하고 출처까지 확인"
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
            marginBottom: 40,
          }}
        />

        {/* 3 Step flow - vertical */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            width: "100%",
            maxWidth: 1200,
          }}
        >
          {ASK_FLOW.map((step, i) => {
            // Phase 2 (f25-120): Step cards stagger with alternating slide
            const cardDelay = 25 + i * 25;
            const cardAppear = spring({
              frame: frame - cardDelay,
              fps,
              config: SPRING.bouncy,
            });
            const slideX = interpolate(
              Math.max(0, cardAppear),
              [0, 1],
              [i % 2 === 0 ? -80 : 80, 0],
            );

            // Phase 3 (f100-140): Connector lines between steps
            const connectorDelay = cardDelay + 15;
            const connectorAppear = spring({
              frame: frame - connectorDelay,
              fps,
              config: SPRING.smooth,
            });

            // Phase 7 (f220+): subtle wobble
            const wobbleX = noise2D(`ask-${i}`, frame * 0.025, i) * 2;
            const wobbleY = noise2D(`ask-${i}`, i, frame * 0.025) * 1.5;

            // Typing indicator effect for step 2
            const isTypingStep = i === 1;
            const typingDots = isTypingStep && frame > cardDelay + 15
              ? Math.floor(((frame - cardDelay - 15) % 20) / 5) + 1
              : 0;

            // Highlight badge for step 3
            const isHighlightStep = i === 2;
            const highlightAppear = isHighlightStep
              ? spring({ frame: frame - cardDelay - 20, fps, config: SPRING.bouncy })
              : 0;

            return (
              <React.Fragment key={step.number}>
                <div
                  style={{
                    opacity: Math.max(0, cardAppear),
                    transform: `translateX(${slideX}px) translate(${frame > 220 ? wobbleX : 0}px, ${frame > 220 ? wobbleY : 0}px)`,
                    backgroundColor: colors.surface,
                    borderRadius: 18,
                    padding: "28px 36px",
                    display: "flex",
                    alignItems: "center",
                    gap: 32,
                    fontFamily: FONT.pretendard,
                    borderLeft: `6px solid ${NLM_COLOR}`,
                    position: "relative",
                  }}
                >
                  {/* Step number circle */}
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 32,
                      backgroundColor: NLM_COLOR,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: type.subtitle * 0.85,
                        fontWeight: 900,
                        color: colors.bg,
                      }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: type.subtitle * 0.9,
                        fontWeight: 800,
                        color: colors.text,
                        marginBottom: 6,
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      {step.title}
                      {/* Typing indicator for step 2 */}
                      {isTypingStep && typingDots > 0 && (
                        <span style={{ color: NLM_COLOR, fontSize: type.body }}>
                          {".".repeat(Math.min(typingDots, 3))}
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: type.body * 0.9,
                        fontWeight: 500,
                        color: colors.muted,
                        lineHeight: 1.4,
                      }}
                    >
                      {step.desc}
                    </div>
                  </div>

                  {/* Highlight badge for step 3 */}
                  {isHighlightStep && (
                    <div
                      style={{
                        opacity: Math.max(0, highlightAppear),
                        transform: `scale(${0.5 + Math.max(0, highlightAppear) * 0.5})`,
                        backgroundColor: `${colors.accent}20`,
                        borderRadius: 8,
                        padding: "8px 16px",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: type.caption,
                          fontWeight: 800,
                          color: colors.accent,
                        }}
                      >
                        KEY
                      </span>
                    </div>
                  )}
                </div>

                {/* Vertical connector */}
                {i < ASK_FLOW.length - 1 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      opacity: Math.max(0, connectorAppear),
                    }}
                  >
                    <svg width="4" height="20" viewBox="0 0 4 20">
                      <line
                        x1="2" y1="0" x2="2" y2="20"
                        stroke={NLM_COLOR}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="20"
                        strokeDashoffset={20 * (1 - Math.max(0, connectorAppear))}
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom insight */}
        <div
          style={{
            marginTop: 28,
            opacity: Math.max(0, insightAppear),
            transform: `translateY(${(1 - Math.max(0, insightAppear)) * 16}px) translateX(${insightWobbleX}px)`,
            backgroundColor: `${NLM_COLOR}15`,
            borderRadius: 14,
            padding: "14px 32px",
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
            내 자료에서만 답변 → 정확도 UP
          </span>
        </div>
      </AbsoluteFill>

      {/* Annotation callout pointing to step 3 area */}
      <AnnotationCallout
        fromX={1050}
        fromY={640}
        toX={1280}
        toY={560}
        label="출처 번호"
        sublabel="클릭하면 원문으로"
        theme="dark"
        platform="youtube"
        delay={130}
        arrowColor={colors.accent}
      />

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
