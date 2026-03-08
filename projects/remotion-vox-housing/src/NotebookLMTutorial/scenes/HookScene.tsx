// ============================================================
// HookScene — NotebookLM 자료조사 문제 제시
// "자료조사 하다가 이런적 있지 않나요?"
// 300 frames = 10 seconds
// ============================================================

import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { FILE_PILLS } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-30f): Caption tag slides in from left ────────
  const captionAppear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const captionX = interpolate(captionAppear, [0, 1], [-200, 0]);

  // ─── Phase 2 (15-50f): Main title "자료조사 하다가" ────────────
  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (35-65f): Subtitle "이런적 있지 않나요?" ────────────
  const subtitleAppear = spring({
    frame: frame - 35,
    fps,
    config: SPRING.snappy,
  });

  // Accent underline for subtitle
  const accentLineW = interpolate(
    spring({ frame: frame - 40, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 320]
  );

  // ─── Phase 4 (60-150f): FILE_PILLS scatter with stagger ────────
  const pillAppearances = FILE_PILLS.map((_, i) => {
    return spring({
      frame: frame - 60 - i * 6, // 6 frame stagger
      fps,
      config: SPRING.snappy,
    });
  });

  // ─── Phase 5 (140-200f): Quote at bottom ───────────────────────
  const quoteAppear = spring({
    frame: frame - 140,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 6 (190-260f): CTA card pops in ──────────────────────
  const ctaAppear = spring({
    frame: frame - 190,
    fps,
    config: SPRING.bouncy,
  });

  // ─── Phase 7 (260-300f): Removed floating wobble ───────────────

  // ─── Pill positions (scattered layout) ──────────────────────────
  const pillPositions = [
    { x: 200, y: 320 }, // PDF
    { x: 650, y: 280 }, // News
    { x: 1100, y: 330 }, // YouTube
    { x: 1550, y: 300 }, // Docs
    { x: 400, y: 520 }, // Audio
    { x: 1200, y: 560 }, // Memo
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Caption tag: "자소서 준비" ─────────────────────────── */}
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
          자소서 준비
        </div>
      </div>

      {/* ─── Main title: "자료조사 하다가" ──────────────────────────── */}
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
          text="자료조사 하다가"
          fontSize={type.title}
          fontWeight={900}
          color={colors.text}
          staggerFrames={3}
          align="left"
          delay={15}
        />
      </div>

      {/* ─── Subtitle: "이런적 있지 않나요?" with accent underline ──────── */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 160,
          right: 160,
          opacity: Math.max(0, subtitleAppear),
          transform: `scale(${Math.max(0.9, subtitleAppear)}) translateY(${(1 - subtitleAppear) * 20}px)`,
          transformOrigin: "top left",
        }}
      >
        <SplitTextReveal
          text="이런적 있지 않나요?"
          fontSize={type.subtitle}
          fontWeight={700}
          color={colors.accent}
          staggerFrames={3}
          align="left"
          delay={35}
        />
        {/* Accent line under subtitle */}
        <div
          style={{
            marginTop: 12,
            width: accentLineW,
            height: 4,
            backgroundColor: colors.accent,
            borderRadius: 2,
          }}
        />
      </div>

      {/* ─── FILE_PILLS scattered layout ──────────────────────────── */}
      <div style={{ position: "absolute", width: "100%", height: "100%" }}>
        {FILE_PILLS.map((pill, i) => {
          const appear = pillAppearances[i];
          const pos = pillPositions[i];

          return (
            <div
              key={`pill-${i}`}
              style={{
                position: "absolute",
                left: pos.x,
                top: pos.y,
                opacity: Math.max(0, appear),
                transform: `scale(${Math.max(0.7, appear)})`,
                transformOrigin: "center center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: colors.surface,
                  border: `1px solid ${colors.border}`,
                  padding: "12px 24px",
                  borderRadius: 12,
                  fontSize: type.label,
                  fontWeight: 600,
                  fontFamily: FONT.pretendard,
                  color: colors.text,
                  whiteSpace: "nowrap",
                  letterSpacing: "0.08em",
                }}
              >
                <span style={{ fontSize: "1.2em" }}>{pill.icon}</span>
                <span>{pill.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Quote: "그 자료 어디에 있었더라?" ──────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          left: 160,
          right: 160,
          opacity: Math.max(0, quoteAppear),
          transform: `translateY(${(1 - quoteAppear) * 20}px)`,
        }}
      >
        <div
          style={{
            fontSize: type.body,
            fontWeight: 500,
            fontFamily: FONT.pretendard,
            color: colors.muted,
            letterSpacing: "-0.01em",
            textAlign: "center",
          }}
        >
          "그 자료 어디에 있었더라?"
        </div>
      </div>

      {/* ─── CTA Card: "정리해주는 AI가 있다면?" ───────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 160,
          right: 160,
          opacity: Math.max(0, ctaAppear),
          transform: `scale(${Math.max(0.8, ctaAppear)}) translateY(${(1 - ctaAppear) * 24}px)`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            backgroundColor: colors.accent,
            color: colors.bg,
            padding: "24px 48px",
            borderRadius: 16,
            fontSize: type.subtitle,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.01em",
            textAlign: "center",
          }}
        >
          정리해주는 AI가 있다면?
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
