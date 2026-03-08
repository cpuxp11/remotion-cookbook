// ============================================================
// AskScene — NotebookLM에게 질문하기 + 출처 확인
// "AI에게 질문하기" - 질문 카드 + 출처 시스템 설명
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
import { ASK_EXAMPLES, NLM_GREEN } from "../data";

export const AskScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-30f): Caption tag "활용법" slides in ────────────
  const captionAppear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const captionScale = Math.max(0.8, captionAppear);

  // ─── Phase 2 (15-50f): Title "AI에게 질문하기" ──────────────────
  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (50-240f): 3 question cards with stagger ──────────────
  const cardAppearances = ASK_EXAMPLES.map((_, i) => {
    return spring({
      frame: frame - (50 + i * 60), // 60 frame stagger between each card
      fps,
      config: SPRING.snappy, // Clean fade-in, no bounce
    });
  });

  // ─── Phase 4 (220-280f): Citation annotation "출처 확인" ─────────
  const citationAppear = spring({
    frame: frame - 220,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 5 (280-360f): Hold all visible ───────────────────────

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Caption tag: "활용법" ──────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 60,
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
          활용법
        </div>
      </div>

      {/* ─── Title: "AI에게 질문하기" ───────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 120,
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
          AI에게 질문하기
        </div>
      </div>

      {/* ─── 3 Question cards with stagger ──────────────────────────── */}
      <div style={{ position: "absolute", width: "100%", height: "100%" }}>
        {ASK_EXAMPLES.map((example, i) => {
          const appear = cardAppearances[i];
          const cardX = interpolate(appear, [0, 1], [-300, 0]);

          // Card vertical position: starts at 260px, each card ~90px tall, 20px gap
          const cardTop = 260 + i * 110;

          return (
            <div
              key={`card-${i}`}
              style={{
                position: "absolute",
                top: cardTop,
                left: 300 + cardX,
                right: 300,
                opacity: Math.max(0, appear),
                transform: `scale(${Math.max(0.9, appear)})`,
                transformOrigin: "left center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 32,
                  backgroundColor: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 16,
                  padding: "24px 32px",
                }}
              >
                {/* Left: Tag badge */}
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: NLM_GREEN,
                    color: colors.bg,
                    padding: "4px 12px",
                    borderRadius: 8,
                    fontSize: type.caption,
                    fontWeight: 700,
                    fontFamily: FONT.pretendard,
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {example.tag}
                </div>

                {/* Right: Question text */}
                <div
                  style={{
                    fontSize: type.label,
                    fontWeight: 500,
                    fontFamily: FONT.pretendard,
                    color: colors.text,
                    letterSpacing: "-0.01em",
                  }}
                >
                  "{example.q}"
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Citation annotation: "출처 확인" ────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 620,
          left: 160,
          right: 160,
          opacity: Math.max(0, citationAppear),
          transform: `translateY(${(1 - citationAppear) * 20}px)`,
        }}
      >
        {/* Badge row: ①②③ */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
            marginBottom: 16,
          }}
        >
          {[1, 2, 3].map((num) => (
            <div
              key={`badge-${num}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                backgroundColor: NLM_GREEN,
                color: colors.bg,
                borderRadius: "50%",
                fontSize: type.label,
                fontWeight: 700,
                fontFamily: FONT.pretendard,
              }}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Arrow line (SVG) pointing up */}
        <svg
          width="100%"
          height={60}
          style={{
            display: "block",
            margin: "0 auto",
          }}
          viewBox="0 0 1600 60"
        >
          {/* Left arrow */}
          <line x1={400} y1={0} x2={400} y2={60} stroke={colors.accent} strokeWidth={2} />
          <polygon points="400,50 385,65 415,65" fill={colors.accent} />

          {/* Center arrow */}
          <line x1={800} y1={0} x2={800} y2={60} stroke={colors.accent} strokeWidth={2} />
          <polygon points="800,50 785,65 815,65" fill={colors.accent} />

          {/* Right arrow */}
          <line x1={1200} y1={0} x2={1200} y2={60} stroke={colors.accent} strokeWidth={2} />
          <polygon points="1200,50 1185,65 1215,65" fill={colors.accent} />
        </svg>

        {/* Label: "번호 클릭 → 원문 확인" */}
        <div
          style={{
            textAlign: "center",
            marginTop: 12,
            fontSize: type.label,
            fontWeight: 500,
            fontFamily: FONT.pretendard,
            color: colors.sub,
            letterSpacing: "-0.01em",
          }}
        >
          번호 클릭 → 원문 확인
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
