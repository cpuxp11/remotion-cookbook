// ============================================================
// PromptTipScene — 전문가 프롬프트 팁
// "이렇게 질문하세요" - 더 좋은 질문 방법 + 타이핑 효과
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
import { PRO_PROMPT, PRO_RESULTS, NLM_GREEN } from "../data";

export const PromptTipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-30f): Caption tag "PRO TIP" ──────────────────────
  const captionAppear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const captionScale = Math.max(0.8, captionAppear);

  // ─── Phase 2 (15-50f): Title "전문가 프롬프트" ──────────────────
  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (45-75f): Subtitle "이렇게 질문하세요" ───────────────
  const subtitleAppear = spring({
    frame: frame - 45,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 4 (70-180f): Prompt card with typing effect ───────────
  const promptCardAppear = spring({
    frame: frame - 70,
    fps,
    config: SPRING.snappy,
  });

  // Typing effect: ~2 characters per frame
  const typedChars = Math.floor((frame - 70) * 2);
  const displayedPrompt = PRO_PROMPT.substring(0, Math.max(0, typedChars));
  const showCursor =
    Math.floor((frame - 70) / 15) % 2 === 0 && frame >= 70 && frame <= 180;

  // ─── Phase 5 (170-280f): 3 result badges with stagger ────────────
  const resultAppearances = PRO_RESULTS.map((_, i) => {
    return spring({
      frame: frame - (170 + i * 25), // 25 frame stagger
      fps,
      config: SPRING.snappy, // Clean appearance, no bounce or pulse
    });
  });

  // ─── Phase 6 (280-360f): Hold all visible ───────────────────────

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Caption tag: "PRO TIP" ──────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: "50%",
          transform: `translateX(-50%) scale(${captionScale})`,
          transformOrigin: "center center",
          opacity: Math.max(0, captionAppear),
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
          PRO TIP
        </div>
      </div>

      {/* ─── Title: "전문가 프롬프트" ──────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 160,
          right: 160,
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * 30}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            fontFamily: FONT.pretendard,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          전문가 프롬프트
        </div>
      </div>

      {/* ─── Subtitle: "이렇게 질문하세요" ──────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 270,
          left: 160,
          right: 160,
          opacity: Math.max(0, subtitleAppear),
          transform: `translateY(${(1 - subtitleAppear) * 20}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: type.subtitle,
            fontWeight: 700,
            fontFamily: FONT.pretendard,
            color: colors.accent,
            letterSpacing: "-0.01em",
          }}
        >
          이렇게 질문하세요
        </div>
      </div>

      {/* ─── Prompt card with typing effect ──────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${Math.max(0.8, promptCardAppear)})`,
          transformOrigin: "center center",
          opacity: Math.max(0, promptCardAppear),
          width: 1200,
        }}
      >
        <div
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            borderRadius: 16,
            padding: "24px 32px",
          }}
        >
          {/* Terminal dots decoration (top-left) */}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: colors.danger,
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: colors.accent,
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: NLM_GREEN, // Green
              }}
            />
          </div>

          {/* Prompt text with typing effect */}
          <div
            style={{
              fontSize: type.label,
              fontWeight: 500,
              fontFamily: FONT.mono,
              color: colors.text,
              letterSpacing: "-0.01em",
              lineHeight: 1.6,
              minHeight: 120,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {displayedPrompt}
            {showCursor && <span style={{ marginLeft: 4 }}>|</span>}
          </div>
        </div>
      </div>

      {/* ─── 3 Result badges with stagger ───────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 160,
          right: 160,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
        }}
      >
        {PRO_RESULTS.map((result, i) => {
          const appear = resultAppearances[i];

          return (
            <div
              key={`result-${i}`}
              style={{
                opacity: Math.max(0, appear),
                transform: `scale(${Math.max(0.8, appear)})`,
                transformOrigin: "center center",
              }}
            >
              <div
                style={{
                  backgroundColor: NLM_GREEN,
                  color: colors.bg,
                  padding: "12px 24px",
                  borderRadius: 24,
                  fontSize: type.label,
                  fontWeight: 700,
                  fontFamily: FONT.pretendard,
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                }}
              >
                ✓ {result}
              </div>
            </div>
          );
        })}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
