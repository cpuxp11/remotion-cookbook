// ============================================================
// OutroScene — 요약 + CTA
// "지금 바로 시작하세요" - 3가지 핵심 요약 + 방문 유도
// 270 frames = 9 seconds
// ============================================================

import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { OUTRO_BADGES, SOURCES, NLM_GREEN } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-40f): "지금 바로" slides in ──────────────────────
  const line1Appear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 2 (25-60f): "시작하세요" slides in ──────────────────
  const line2Appear = spring({
    frame: frame - 25,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (50-160f): 3 summary badges with stagger ────────────
  const badgeAppearances = OUTRO_BADGES.map((_, i) => {
    return spring({
      frame: frame - (50 + i * 25), // 25 frame stagger
      fps,
      config: SPRING.snappy, // Clean appearance, stays still after appearing
    });
  });

  // ─── Phase 4 (140-200f): CTA button ──────────────────────────────
  const ctaAppear = spring({
    frame: frame - 140,
    fps,
    config: SPRING.snappy,
  });

  // CTA: No pulse animation, stays still after appearing
  const ctaPulse = 1;

  // ─── Phase 5 (190-230f): Source text at bottom ──────────────────
  const sourceAppear = spring({
    frame: frame - 190,
    fps,
    config: SPRING.smooth,
  });

  // ─── Phase 6 (230-270f): Hold all visible ───────────────────────

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Line 1: "지금 바로" ──────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 160,
          right: 160,
          opacity: Math.max(0, line1Appear),
          transform: `scale(${Math.max(0.8, line1Appear)}) translateY(${(1 - line1Appear) * 40}px)`,
          transformOrigin: "center center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <SplitTextReveal
            text="지금 바로"
            fontSize={type.impact}
            fontWeight={800}
            color={colors.text}
            staggerFrames={2}
            align="center"
            delay={0}
          />
        </div>
      </div>

      {/* ─── Line 2: "시작하세요" (accent) ────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: 160,
          right: 160,
          opacity: Math.max(0, line2Appear),
          transform: `scale(${Math.max(0.8, line2Appear)}) translateY(${(1 - line2Appear) * 40}px)`,
          transformOrigin: "center center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <SplitTextReveal
            text="시작하세요"
            fontSize={type.impact}
            fontWeight={800}
            color={colors.accent}
            staggerFrames={2}
            align="center"
            delay={25}
          />
        </div>
      </div>

      {/* ─── 3 Summary badges ───────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 540,
          left: 160,
          right: 160,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
        }}
      >
        {OUTRO_BADGES.map((badge, i) => {
          const appear = badgeAppearances[i];

          return (
            <div
              key={`badge-${i}`}
              style={{
                opacity: Math.max(0, appear),
                transform: `scale(${Math.max(0.8, appear)})`,
                transformOrigin: "center center",
              }}
            >
              <div
                style={{
                  backgroundColor: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 16,
                  padding: "24px 32px",
                  width: 280,
                  height: 150,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                {/* Title */}
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 800,
                    fontFamily: FONT.pretendard,
                    color: colors.text,
                    letterSpacing: "-0.02em",
                    textAlign: "center",
                  }}
                >
                  {badge.title}
                </div>

                {/* Subtitle */}
                <div
                  style={{
                    fontSize: type.caption,
                    fontWeight: 500,
                    fontFamily: FONT.pretendard,
                    color: colors.muted,
                    letterSpacing: "-0.01em",
                    textAlign: "center",
                  }}
                >
                  {badge.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── CTA button: "notebooklm.google.com" ────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 780,
          left: "50%",
          transform: `translate(-50%, 0) scale(${Math.max(0.8, ctaAppear) * ctaPulse})`,
          transformOrigin: "center center",
          opacity: Math.max(0, ctaAppear),
        }}
      >
        <div
          style={{
            backgroundColor: colors.accent,
            color: colors.bg,
            padding: "16px 48px",
            borderRadius: 12,
            fontSize: type.label,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.01em",
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          notebooklm.google.com
        </div>
      </div>

      {/* ─── Source text at bottom ──────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 160,
          right: 160,
          opacity: Math.max(0, sourceAppear),
          transform: `translateY(${(1 - sourceAppear) * 20}px)`,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: type.caption,
            fontWeight: 500,
            fontFamily: FONT.pretendard,
            color: colors.muted,
            letterSpacing: "-0.01em",
          }}
        >
          {SOURCES[0]}
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
