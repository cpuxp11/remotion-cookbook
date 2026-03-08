// ============================================================
// TechChallengeScene — 제한 vs 해결 비교 + 파이프라인 다이어그램 (~12s)
// caption → title → 2 challenge rows → pipeline diagram → insight → wobble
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
import { CHALLENGES, VM_COLOR } from "../data";

export const TechChallengeScene: React.FC = () => {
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

  // Phase 4: Pipeline diagram
  const pipeDelay = 110;
  const pipeAppear = spring({ frame: frame - pipeDelay, fps, config: SPRING.bouncy });

  // Phase 5: Pipeline arrow draw
  const arrowProgress = interpolate(
    Math.max(0, spring({ frame: frame - 130, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 1],
  );

  // Phase 6: Bottom insight
  const insightAppear = spring({ frame: frame - 155, fps, config: SPRING.bouncy });
  const insightWobbleX = noise2D("insight-x", frame * 0.035, 0) * 2;
  const insightWobbleY = noise2D("insight-y", 0, frame * 0.035) * 2;

  const PIPE_STAGES = [
    { label: "파일 분할", icon: "✂️" },
    { label: "청크 업로드", icon: "📤" },
    { label: "STT 변환", icon: "🔊" },
    { label: "요약 분석", icon: "🧠" },
  ];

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
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            marginBottom: 12,
          }}
        >
          TECHNICAL SOLUTION
        </div>

        {/* Title */}
        <div style={{ marginBottom: 12 }}>
          <SplitTextReveal
            text="제한을 극복하는 방법"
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

        {/* Challenge comparison rows */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            width: "100%",
            maxWidth: 1200,
            marginBottom: 36,
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "flex",
              gap: 16,
              fontFamily: FONT.pretendard,
              paddingBottom: 8,
              borderBottom: `2px solid ${colors.border}`,
            }}
          >
            {["문제", "제한", "해결"].map((h, hi) => {
              const hAppear = spring({ frame: frame - 20 - hi * 5, fps, config: SPRING.snappy });
              return (
                <div
                  key={h}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    fontSize: type.body,
                    fontWeight: 800,
                    color: hi === 2 ? "#4AC97E" : hi === 1 ? "#FF6B6B" : colors.muted,
                    opacity: Math.max(0, hAppear),
                    transform: `translateY(${(1 - Math.max(0, hAppear)) * 12}px)`,
                  }}
                >
                  {h}
                </div>
              );
            })}
          </div>

          {/* Data rows */}
          {CHALLENGES.map((ch, i) => {
            const rowDelay = 40 + i * 20;
            const rowAppear = spring({
              frame: frame - rowDelay,
              fps,
              config: SPRING.bouncy,
            });
            const slideX = interpolate(
              Math.max(0, rowAppear),
              [0, 1],
              [i % 2 === 0 ? -40 : 40, 0],
            );

            return (
              <div
                key={ch.problem}
                style={{
                  display: "flex",
                  gap: 16,
                  opacity: Math.max(0, rowAppear),
                  transform: `translateX(${slideX}px)`,
                  fontFamily: FONT.pretendard,
                }}
              >
                {/* Problem */}
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    backgroundColor: colors.surface,
                    borderRadius: 12,
                    padding: "20px 16px",
                    fontSize: type.body,
                    fontWeight: 700,
                    color: colors.text,
                  }}
                >
                  {ch.problem}
                </div>
                {/* Limit */}
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    backgroundColor: "#FF6B6B15",
                    borderRadius: 12,
                    padding: "20px 16px",
                    fontSize: type.body,
                    fontWeight: 700,
                    color: "#FF6B6B",
                    borderLeft: "4px solid #FF6B6B",
                  }}
                >
                  {ch.limit}
                </div>
                {/* Solution */}
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    backgroundColor: "#4AC97E15",
                    borderRadius: 12,
                    padding: "20px 16px",
                    fontSize: type.body,
                    fontWeight: 700,
                    color: "#4AC97E",
                    borderLeft: "4px solid #4AC97E",
                  }}
                >
                  {ch.solution}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pipeline diagram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: Math.max(0, pipeAppear),
            transform: `translateY(${(1 - Math.max(0, pipeAppear)) * 20}px)`,
          }}
        >
          {PIPE_STAGES.map((stage, i) => {
            const stageDelay = pipeDelay + 10 + i * 8;
            const stageAppear = spring({
              frame: frame - stageDelay,
              fps,
              config: SPRING.bouncy,
            });
            const wobbleY = noise2D(`pipe-${i}`, i, frame * 0.03) * 2;

            return (
              <React.Fragment key={stage.label}>
                <div
                  style={{
                    opacity: Math.max(0, stageAppear),
                    transform: `scale(${0.7 + Math.max(0, stageAppear) * 0.3}) translateY(${frame > 180 ? wobbleY : 0}px)`,
                    backgroundColor: colors.surface,
                    borderRadius: 12,
                    padding: "16px 20px",
                    textAlign: "center",
                    fontFamily: FONT.pretendard,
                    borderBottom: `3px solid ${VM_COLOR}`,
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>
                    {stage.icon}
                  </div>
                  <div
                    style={{
                      fontSize: type.caption,
                      fontWeight: 700,
                      color: colors.text,
                    }}
                  >
                    {stage.label}
                  </div>
                </div>

                {/* Arrow between stages */}
                {i < PIPE_STAGES.length - 1 && (
                  <svg width="28" height="20" viewBox="0 0 28 20">
                    <line
                      x1="0"
                      y1="10"
                      x2="20"
                      y2="10"
                      stroke={VM_COLOR}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray="24"
                      strokeDashoffset={24 * (1 - arrowProgress)}
                    />
                    <polygon
                      points="18,4 28,10 18,16"
                      fill={VM_COLOR}
                      opacity={arrowProgress > 0.8 ? 1 : 0}
                    />
                  </svg>
                )}
              </React.Fragment>
            );
          })}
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
            제한 안에서 안정적으로 동작!
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
