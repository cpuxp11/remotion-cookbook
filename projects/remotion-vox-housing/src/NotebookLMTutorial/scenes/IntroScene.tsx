// ============================================================
// IntroScene — NotebookLM 소개
// "내가 올린 자료 안에서만 답변하는 AI"
// 360 frames = 12 seconds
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
import { FILE_PILLS, NLM_GREEN } from "../data";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-30f): Caption tag "해결책" ──────────────────────
  const captionAppear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const captionScale = Math.max(0.8, captionAppear);

  // ─── Phase 2 (15-50f): Title "NotebookLM을" ──────────────────────
  const title1Appear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (40-75f): Title "소개합니다!" ─────────────────────
  const title2Appear = spring({
    frame: frame - 40,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 4 (70-120f): Large card with NotebookLM branding ─────
  const cardAppear = spring({
    frame: frame - 70,
    fps,
    config: SPRING.bouncy,
  });

  // ─── Phase 5 (110-180f): Key point text ──────────────────────────
  const keyPoint1Appear = spring({
    frame: frame - 110,
    fps,
    config: SPRING.snappy,
  });

  const keyPoint2Appear = spring({
    frame: frame - 130,
    fps,
    config: SPRING.snappy,
  });

  // Accent underline bar for "답변하는 AI"
  const underlineW = interpolate(
    spring({ frame: frame - 150, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 300]
  );

  // ─── Phase 6 (170-240f): Badge "무료!" pops in ─────────────────
  const badgeAppear = spring({
    frame: frame - 170,
    fps,
    config: SPRING.bouncy,
  });

  // ─── Phase 7 (220-280f): Source icons row at bottom ──────────────
  const sourceIconAppears = FILE_PILLS.map((_, i) => {
    return spring({
      frame: frame - 220 - i * 4, // 4 frame stagger
      fps,
      config: SPRING.snappy,
    });
  });

  // ─── Phase 8 (280-360f): Removed gentle wobble ──────────────────

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Caption tag: "해결책" (NLM_GREEN) ──────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: "50%",
          transform: `translateX(-50%) scale(${captionScale})`,
          transformOrigin: "center center",
          opacity: Math.max(0, captionAppear),
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NLM_GREEN,
            color: colors.bg,
            padding: "8px 16px",
            borderRadius: 20,
            fontSize: type.caption,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.08em",
          }}
        >
          해결책
        </div>
      </div>

      {/* ─── Title 1: "NotebookLM을" ──────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 160,
          right: 160,
          opacity: Math.max(0, title1Appear),
          transform: `scale(${Math.max(0.9, title1Appear)}) translateY(${(1 - title1Appear) * 30}px)`,
          transformOrigin: "top center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <SplitTextReveal
            text="NotebookLM을"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            staggerFrames={2}
            align="center"
            delay={15}
          />
        </div>
      </div>

      {/* ─── Title 2: "소개합니다!" (accent color) ──────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 160,
          right: 160,
          opacity: Math.max(0, title2Appear),
          transform: `scale(${Math.max(0.9, title2Appear)}) translateY(${(1 - title2Appear) * 30}px)`,
          transformOrigin: "top center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <SplitTextReveal
            text="소개합니다!"
            fontSize={type.title}
            fontWeight={900}
            color={colors.accent}
            staggerFrames={2}
            align="center"
            delay={40}
          />
        </div>
      </div>

      {/* ─── Large card: "NotebookLM by Google" ────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${Math.max(0.7, cardAppear)})`,
          transformOrigin: "center center",
          opacity: Math.max(0, cardAppear),
        }}
      >
        <div
          style={{
            width: 600,
            height: 300,
            backgroundColor: colors.surface,
            border: `2px solid ${colors.border}`,
            borderRadius: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: type.impact,
              fontWeight: 800,
              fontFamily: FONT.pretendard,
              color: NLM_GREEN,
              letterSpacing: "-0.02em",
            }}
          >
            NotebookLM
          </div>
          <div
            style={{
              fontSize: type.label,
              fontWeight: 500,
              fontFamily: FONT.pretendard,
              color: colors.muted,
              letterSpacing: "-0.01em",
            }}
          >
            by Google
          </div>
        </div>
      </div>

      {/* ─── Key point text section ────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 340,
          left: 160,
          right: 160,
          opacity: Math.max(0, keyPoint1Appear),
          transform: `translateY(${(1 - keyPoint1Appear) * 20}px)`,
        }}
      >
        <div
          style={{
            fontSize: type.subtitle,
            fontWeight: 600,
            fontFamily: FONT.pretendard,
            color: colors.text,
            letterSpacing: "-0.01em",
            textAlign: "center",
          }}
        >
          내가 올린 자료 안에서만
        </div>
      </div>

      {/* ─── "답변하는 AI" with accent underline ──────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          left: 160,
          right: 160,
          opacity: Math.max(0, keyPoint2Appear),
          transform: `translateY(${(1 - keyPoint2Appear) * 20}px)`,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: type.subtitle,
              fontWeight: 700,
              fontFamily: FONT.pretendard,
              color: colors.accent,
              letterSpacing: "-0.01em",
              display: "inline-block",
            }}
          >
            답변하는 AI
          </div>
          {/* Accent underline bar */}
          <div
            style={{
              marginTop: 8,
              height: 4,
              width: underlineW,
              backgroundColor: colors.accent,
              borderRadius: 2,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          />
        </div>
      </div>

      {/* ─── Badge: "무료!" (bottom-right) ────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          right: 160,
          opacity: Math.max(0, badgeAppear),
          transform: `scale(${Math.max(0.7, badgeAppear)})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NLM_GREEN,
            color: colors.bg,
            padding: "16px 32px",
            borderRadius: 40,
            fontSize: type.label,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.08em",
          }}
        >
          무료!
        </div>
      </div>

      {/* ─── Source icons row at bottom ────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
          fontSize: type.caption,
          fontWeight: 500,
          fontFamily: FONT.pretendard,
          color: colors.muted,
        }}
      >
        {FILE_PILLS.map((pill, i) => {
          const appear = sourceIconAppears[i];
          return (
            <div
              key={`source-${i}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                opacity: Math.max(0, appear),
                transform: `translateY(${(1 - appear) * 12}px)`,
              }}
            >
              <div style={{ fontSize: type.subtitle }}>{pill.icon}</div>
              <div style={{ fontSize: type.caption, color: colors.muted }}>
                {pill.label}
              </div>
            </div>
          );
        })}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
