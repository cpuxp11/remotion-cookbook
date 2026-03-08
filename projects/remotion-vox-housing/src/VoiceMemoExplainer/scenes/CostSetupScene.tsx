// ============================================================
// CostSetupScene — 비용 테이블 + 설정 3단계 (~10s)
// caption → title → cost table → setup cards → insight → wobble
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
import { COST_ITEMS, SETUP_STEPS, VM_COLOR, SUCCESS_COLOR } from "../data";

export const CostSetupScene: React.FC = () => {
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

  // Phase 4: Total cost badge
  const totalDelay = 90;
  const totalAppear = spring({ frame: frame - totalDelay, fps, config: SPRING.bouncy });
  const totalPulse = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.97, 1.03]);

  // Phase 6: Bottom insight
  const insightAppear = spring({ frame: frame - 150, fps, config: SPRING.bouncy });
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
          COST & SETUP
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="비용과 설정, 얼마나 쉬울까?"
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
            marginBottom: 36,
          }}
        />

        {/* Two column layout: Cost table + Setup cards */}
        <div
          style={{
            display: "flex",
            gap: 40,
            width: "100%",
            maxWidth: 1200,
            justifyContent: "center",
          }}
        >
          {/* Left: Cost table */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                fontSize: type.body,
                fontWeight: 800,
                color: colors.text,
                fontFamily: FONT.pretendard,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              월간 비용
            </div>

            {COST_ITEMS.map((item, i) => {
              const rowDelay = 25 + i * 12;
              const rowAppear = spring({
                frame: frame - rowDelay,
                fps,
                config: SPRING.bouncy,
              });
              const slideX = interpolate(
                Math.max(0, rowAppear),
                [0, 1],
                [-40, 0],
              );

              return (
                <div
                  key={item.service}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    opacity: Math.max(0, rowAppear),
                    transform: `translateX(${slideX}px)`,
                    backgroundColor: colors.surface,
                    borderRadius: 12,
                    padding: "16px 24px",
                    fontFamily: FONT.pretendard,
                  }}
                >
                  <div
                    style={{
                      fontSize: type.body,
                      fontWeight: 700,
                      color: colors.text,
                      flex: 1,
                    }}
                  >
                    {item.service}
                  </div>
                  <div
                    style={{
                      fontSize: type.body,
                      fontWeight: 800,
                      color: SUCCESS_COLOR,
                      minWidth: 80,
                      textAlign: "center",
                    }}
                  >
                    {item.cost}
                  </div>
                  <div
                    style={{
                      fontSize: type.caption,
                      fontWeight: 500,
                      color: colors.muted,
                      minWidth: 160,
                    }}
                  >
                    {item.note}
                  </div>
                </div>
              );
            })}

            {/* Total cost badge */}
            <div
              style={{
                marginTop: 8,
                opacity: Math.max(0, totalAppear),
                transform: `scale(${(0.8 + Math.max(0, totalAppear) * 0.2) * (frame > 120 ? totalPulse : 1)})`,
                backgroundColor: `${SUCCESS_COLOR}20`,
                borderRadius: 12,
                padding: "14px 24px",
                textAlign: "center",
                fontFamily: FONT.pretendard,
                borderLeft: `4px solid ${SUCCESS_COLOR}`,
              }}
            >
              <span
                style={{
                  fontSize: type.subtitle,
                  fontWeight: 900,
                  color: SUCCESS_COLOR,
                }}
              >
                합계: 월 $3 이하
              </span>
            </div>
          </div>

          {/* Right: Setup steps */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                fontSize: type.body,
                fontWeight: 800,
                color: colors.text,
                fontFamily: FONT.pretendard,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              설정 3단계
            </div>

            {SETUP_STEPS.map((step, i) => {
              const cardDelay = 55 + i * 15;
              const cardAppear = spring({
                frame: frame - cardDelay,
                fps,
                config: SPRING.bouncy,
              });
              const slideX = interpolate(
                Math.max(0, cardAppear),
                [0, 1],
                [40, 0],
              );

              // Checkmark
              const checkDelay = 100 + i * 10;
              const checkAppear = spring({
                frame: frame - checkDelay,
                fps,
                config: SPRING.bouncy,
              });

              const wobbleY = noise2D(`setup-${i}`, i, frame * 0.025) * 2;

              return (
                <div
                  key={step.number}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    opacity: Math.max(0, cardAppear),
                    transform: `translateX(${slideX}px) translateY(${frame > 160 ? wobbleY : 0}px)`,
                    backgroundColor: colors.surface,
                    borderRadius: 12,
                    padding: "20px 24px",
                    fontFamily: FONT.pretendard,
                    position: "relative",
                    borderLeft: `4px solid ${VM_COLOR}`,
                  }}
                >
                  {/* Number badge */}
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: `${VM_COLOR}25`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: type.body,
                      fontWeight: 900,
                      color: VM_COLOR,
                      flexShrink: 0,
                    }}
                  >
                    {step.number}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: type.body,
                        fontWeight: 800,
                        color: colors.text,
                        marginBottom: 4,
                      }}
                    >
                      {step.title}
                    </div>
                    <div
                      style={{
                        fontSize: type.caption,
                        fontWeight: 500,
                        color: colors.muted,
                      }}
                    >
                      {step.detail}
                    </div>
                  </div>

                  {/* Checkmark */}
                  <div
                    style={{
                      opacity: Math.max(0, checkAppear),
                      transform: `scale(${0.3 + Math.max(0, checkAppear) * 0.7})`,
                      fontSize: type.body,
                      fontWeight: 900,
                      color: SUCCESS_COLOR,
                    }}
                  >
                    {"\u2713"}
                  </div>
                </div>
              );
            })}
          </div>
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
            API 키 3개면 설정 끝!
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
