// ============================================================
// SetupScene — NotebookLM 4-Step Setup Guide
// Narrative: Step-by-step tutorial for getting started
// 420 frames = 14 seconds
// ============================================================

import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getTokens, FONT, SPRING } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { SETUP_STEPS } from "../data";

export const SetupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-30f): Caption tag "사용법" slides in ─────────────────
  const captionAppear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const captionX = interpolate(captionAppear, [0, 1], [-200, 0]);

  // ─── Phase 2 (15-50f): SplitTextReveal title ────────────────────────────
  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (50-300f): 4 step cards appear sequentially ────────────────
  // Timing for each step card (50f apart):
  // Card 1: delay 50
  // Card 2: delay 110 (50 + 60)
  // Card 3: delay 170 (110 + 60)
  // Card 4: delay 230 (170 + 60)
  const cardAppearances = SETUP_STEPS.map((_, i) => {
    const cardDelay = 50 + i * 60;
    return spring({
      frame: frame - cardDelay,
      fps,
      config: SPRING.snappy,
    });
  });

  // Connector lines between cards
  const connectorAppearances = SETUP_STEPS.map((_, i) => {
    if (i === SETUP_STEPS.length - 1) return 0; // No connector after last card
    const connectorDelay = 50 + i * 60 + 30; // 30f after card appears
    return spring({
      frame: frame - connectorDelay,
      fps,
      config: SPRING.smooth,
    });
  });

  // ─── Phase 4 (280-350f): Bottom hint text slides up ────────────────────
  const hintAppear = spring({
    frame: frame - 280,
    fps,
    config: SPRING.snappy,
  });

  // ─── Layout constants ────────────────────────────────────────────────────
  const CARD_WIDTH = 700;
  const CARD_HEIGHT = 120;
  const CONNECTOR_HEIGHT = 40;
  const CARDS_CENTER_X = (layout.width - CARD_WIDTH) / 2;
  const CARDS_START_Y = 220;
  const CARD_GAP = CARD_HEIGHT + CONNECTOR_HEIGHT;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Caption tag: "사용법" ──────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 160 + captionX,
          opacity: Math.max(0, captionAppear),
          transform: `scale(${Math.max(0.8, captionAppear)})`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: colors.accent,
            color: colors.bg,
            padding: "8px 16px",
            borderRadius: 20,
            fontSize: type.caption,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.08em",
          }}
        >
          사용법
        </div>
      </div>

      {/* ─── Main title: "시작하기 4단계" ───────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 160,
          right: 160,
          opacity: Math.max(0, titleAppear),
          transform: `scale(${Math.max(0.9, titleAppear)}) translateY(${(1 - titleAppear) * 30}px)`,
          transformOrigin: "top left",
        }}
      >
        <SplitTextReveal
          text="시작하기 4단계"
          fontSize={type.title}
          fontWeight={900}
          color={colors.text}
          staggerFrames={3}
          align="center"
          delay={15}
        />
      </div>

      {/* ─── Step Cards Container ───────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: CARDS_START_Y,
          left: CARDS_CENTER_X,
          width: CARD_WIDTH,
          height: "auto",
        }}
      >
        {SETUP_STEPS.map((step, i) => {
          const cardAppear = cardAppearances[i];
          const cardY = interpolate(cardAppear, [0, 1], [50, 0]);
          const cardScale = Math.max(0.8, cardAppear);

          return (
            <div key={`step-${i}`}>
              {/* ─── Step Card ──────────────────────────────────────────── */}
              <div
                style={{
                  position: "relative",
                  opacity: Math.max(0, cardAppear),
                  transform: `scale(${cardScale}) translateY(${cardY}px)`,
                  transformOrigin: "center top",
                  marginBottom: CONNECTOR_HEIGHT,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 32,
                    backgroundColor: colors.surface,
                    borderRadius: 16,
                    padding: 32,
                    minHeight: CARD_HEIGHT,
                  }}
                >
                  {/* Step Number (Left) */}
                  <div
                    style={{
                      fontSize: 88,
                      fontWeight: 800,
                      fontFamily: FONT.pretendard,
                      color: colors.accent,
                      minWidth: 120,
                      textAlign: "center",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {step.num}
                  </div>

                  {/* Step Content (Right) */}
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        fontSize: type.subtitle,
                        fontWeight: 700,
                        fontFamily: FONT.pretendard,
                        color: colors.text,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {step.title}
                    </div>
                    <div
                      style={{
                        fontSize: type.label,
                        fontWeight: 500,
                        fontFamily: FONT.pretendard,
                        color: colors.sub,
                        letterSpacing: "-0.005em",
                      }}
                    >
                      {step.desc}
                    </div>
                  </div>
                </div>
              </div>

              {/* ─── Connector Line (between cards) ───────────────────────── */}
              {i < SETUP_STEPS.length - 1 && (
                <div
                  style={{
                    position: "relative",
                    height: CONNECTOR_HEIGHT,
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 0,
                  }}
                >
                  <div
                    style={{
                      width: 2,
                      height: connectorAppearances[i] * CONNECTOR_HEIGHT,
                      backgroundImage: `repeating-linear-gradient(
                        to bottom,
                        ${colors.border} 0px,
                        ${colors.border} 4px,
                        transparent 4px,
                        transparent 8px
                      )`,
                      opacity: Math.max(0, connectorAppearances[i]),
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ─── Bottom Hint Text ───────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 160,
          right: 160,
          opacity: Math.max(0, hintAppear),
          transform: `translateY(${(1 - hintAppear) * 20}px)`,
        }}
      >
        <div
          style={{
            fontSize: type.subtitle,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            color: colors.accent,
            textAlign: "center",
            letterSpacing: "-0.01em",
          }}
        >
          구글 계정만 있으면 바로 시작!
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
