// ============================================================
// WhatIsNLMScene — GPT vs NotebookLM 핵심 차이 비교 (270f = 9s)
// Dense: title+bar → headers slide in → 4 rows stagger → winner glow → verdict card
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
import { COMPARE_ITEMS, GPT_COLOR, NLM_COLOR } from "../data";

export const WhatIsNLMScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-30): Title + accent bar
  const captionAppear = spring({ frame: frame - 0, fps, config: SPRING.snappy });
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 300],
  );

  // Phase 2 (f30-60): Left/Right headers slide in
  const leftHeaderAppear = spring({ frame: frame - 25, fps, config: SPRING.bouncy });
  const rightHeaderAppear = spring({ frame: frame - 35, fps, config: SPRING.bouncy });

  // Phase 3 (f60-130): 4 comparison rows stagger every 12f
  // Phase 4 (f130-170): Winner glow pulse on NLM side
  const winnerGlow = spring({ frame: frame - 125, fps, config: SPRING.bouncy });
  const glowPulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.4, 1]);

  // Phase 5 (f170-220): Verdict card bounces in
  const verdictAppear = spring({ frame: frame - 160, fps, config: SPRING.bouncy });
  const verdictWobbleX = noise2D("verdict-x", frame * 0.03, 0) * 2;
  const verdictWobbleY = noise2D("verdict-y", 0, frame * 0.03) * 2;

  // Phase 6 (f220+): Noise wobble keeps verdict alive
  const verdictPulse = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.98, 1.02]);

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
          COMPARISON
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="GPT vs NotebookLM"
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
            marginBottom: 36,
          }}
        />

        {/* Column headers */}
        <div
          style={{
            display: "flex",
            width: "100%",
            maxWidth: 1400,
            marginBottom: 20,
          }}
        >
          {/* Spacer for label column */}
          <div style={{ width: 200 }} />

          {/* ChatGPT header */}
          <div
            style={{
              flex: 1,
              textAlign: "center",
              opacity: Math.max(0, leftHeaderAppear),
              transform: `translateX(${(1 - Math.max(0, leftHeaderAppear)) * -40}px)`,
              fontFamily: FONT.pretendard,
            }}
          >
            <span
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: GPT_COLOR,
              }}
            >
              ChatGPT
            </span>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 600,
                color: colors.muted,
                marginTop: 4,
              }}
            >
              인터넷 전체 학습
            </div>
          </div>

          {/* NotebookLM header */}
          <div
            style={{
              flex: 1,
              textAlign: "center",
              opacity: Math.max(0, rightHeaderAppear),
              transform: `translateX(${(1 - Math.max(0, rightHeaderAppear)) * 40}px)`,
              fontFamily: FONT.pretendard,
            }}
          >
            <span
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: NLM_COLOR,
              }}
            >
              NotebookLM
            </span>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 600,
                color: colors.muted,
                marginTop: 4,
              }}
            >
              내 자료만 학습
            </div>
          </div>
        </div>

        {/* Comparison rows */}
        <div
          style={{
            width: "100%",
            maxWidth: 1400,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {COMPARE_ITEMS.map((item, i) => {
            const rowAppear = spring({
              frame: frame - 55 - i * 12,
              fps,
              config: SPRING.snappy,
            });
            const rowY = interpolate(Math.max(0, rowAppear), [0, 1], [30, 0]);

            // Winner highlight on NLM column after rows appear
            const showWinner = frame > 125 + i * 5;
            const winnerOpacity = showWinner
              ? Math.max(0, spring({ frame: frame - 125 - i * 5, fps, config: SPRING.smooth }))
              : 0;

            return (
              <div
                key={item.label}
                style={{
                  opacity: Math.max(0, rowAppear),
                  transform: `translateY(${rowY}px)`,
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: colors.surface,
                  borderRadius: 14,
                  padding: "18px 24px",
                  fontFamily: FONT.pretendard,
                }}
              >
                {/* Label */}
                <div
                  style={{
                    width: 200,
                    fontSize: type.label,
                    fontWeight: 800,
                    color: colors.accent,
                    flexShrink: 0,
                  }}
                >
                  {item.label}
                </div>

                {/* GPT value */}
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    fontSize: type.body,
                    fontWeight: 600,
                    color: `${GPT_COLOR}CC`,
                  }}
                >
                  {item.gpt}
                </div>

                {/* NLM value + winner glow */}
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    fontSize: type.body,
                    fontWeight: 700,
                    color: NLM_COLOR,
                    position: "relative",
                  }}
                >
                  {item.nlm}
                  {/* Winner glow overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: -8,
                      borderRadius: 8,
                      border: `2px solid ${NLM_COLOR}`,
                      opacity: winnerOpacity * (frame > 200 ? glowPulse : 1),
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict card */}
        <div
          style={{
            marginTop: 28,
            opacity: Math.max(0, verdictAppear),
            transform: `scale(${(0.8 + Math.max(0, verdictAppear) * 0.2) * (frame > 220 ? verdictPulse : 1)}) translate(${verdictWobbleX}px, ${verdictWobbleY}px)`,
            backgroundColor: `${NLM_COLOR}18`,
            borderRadius: 16,
            padding: "18px 40px",
            borderLeft: `6px solid ${NLM_COLOR}`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: type.subtitle,
              fontWeight: 800,
              color: NLM_COLOR,
            }}
          >
            내 자료 기반 = 거짓말 ZERO
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
