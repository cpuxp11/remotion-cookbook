// ============================================================
// CompareScene — ChatGPT vs NotebookLM Comparison
// Narrative: Verdict that NotebookLM is better for personal docs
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
import { getTokens, FONT, SPRING } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { COMPARE_ROWS, GPT_RED, NLM_GREEN } from "../data";

export const CompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // ─── Phase 1 (0-30f): Caption tag "비교" slides in ────────────────
  const captionAppear = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const captionX = interpolate(captionAppear, [0, 1], [-200, 0]);

  // ─── Phase 2 (15-50f): SplitTextReveal title ────────────────────────
  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // ─── Phase 3 (45-80f): Table header row appears with snappy spring ───
  const headerAppear = spring({
    frame: frame - 45,
    fps,
    config: SPRING.snappy,
  });
  const headerY = interpolate(headerAppear, [0, 1], [50, 0]);

  // ─── Phase 4 (70-200f): 4 data rows stagger in ───────────────────────
  const rowAppearances = COMPARE_ROWS.map((_, i) => {
    return spring({
      frame: frame - 70 - i * 20, // 20 frame stagger between rows
      fps,
      config: SPRING.snappy,
    });
  });

  // ─── Phase 5 (200-260f): Verdict card pops in ──────────────────────────
  const verdictAppear = spring({
    frame: frame - 200,
    fps,
    config: SPRING.bouncy,
  });

  // ─── Layout constants ────────────────────────────────────────────────────
  const TABLE_WIDTH = 1600;
  const TABLE_CENTER_X = (layout.width - TABLE_WIDTH) / 2;
  const COL_WIDTHS = [400, 600, 600]; // label | gpt | nlm
  const ROW_HEIGHT = 70;
  const ROW_GAP = 12;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* ─── Caption tag: "비교" ───────────────────────────────────────── */}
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
          비교
        </div>
      </div>

      {/* ─── Main title: "ChatGPT vs NotebookLM" ────────────────────────── */}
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
          text="ChatGPT vs NotebookLM"
          fontSize={type.title}
          fontWeight={900}
          color={colors.text}
          staggerFrames={3}
          align="center"
          delay={15}
        />
      </div>

      {/* ─── Comparison Table ───────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: TABLE_CENTER_X,
          width: TABLE_WIDTH,
          opacity: Math.max(0, headerAppear),
          transform: `translateY(${headerY}px)`,
        }}
      >
        {/* ─── Table Header ─────────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            borderBottom: `2px solid ${colors.border}`,
            marginBottom: ROW_GAP,
          }}
        >
          <div style={{ width: COL_WIDTHS[0] }} />
          <div
            style={{
              width: COL_WIDTHS[1],
              paddingRight: 16,
              paddingBottom: 16,
              fontSize: type.label,
              fontWeight: 700,
              fontFamily: FONT.pretendard,
              color: GPT_RED,
              textAlign: "right",
            }}
          >
            ChatGPT
          </div>
          <div
            style={{
              width: COL_WIDTHS[2],
              paddingLeft: 16,
              paddingBottom: 16,
              fontSize: type.label,
              fontWeight: 700,
              fontFamily: FONT.pretendard,
              color: NLM_GREEN,
              textAlign: "left",
            }}
          >
            NotebookLM
          </div>
        </div>

        {/* ─── Data Rows with stagger animation ──────────────────────────── */}
        {COMPARE_ROWS.map((row, i) => {
          const rowAppear = rowAppearances[i];
          const rowX = interpolate(rowAppear, [0, 1], [100, 0]);

          return (
            <div
              key={`row-${i}`}
              style={{
                display: "flex",
                backgroundColor:
                  i % 2 === 0 ? "transparent" : `${colors.surface}80`,
                borderRadius: i % 2 === 0 ? 0 : 12,
                padding: i % 2 === 0 ? "0" : "16px",
                marginBottom: ROW_GAP,
                opacity: Math.max(0, rowAppear),
                transform: `translateX(${rowX}px)`,
                alignItems: "center",
              }}
            >
              {/* Label column */}
              <div
                style={{
                  width: COL_WIDTHS[0],
                  paddingRight: 16,
                  fontSize: type.label,
                  fontWeight: 600,
                  fontFamily: FONT.pretendard,
                  color: colors.muted,
                }}
              >
                {row.label}
              </div>

              {/* ChatGPT value */}
              <div
                style={{
                  width: COL_WIDTHS[1],
                  paddingRight: 16,
                  fontSize: type.label,
                  fontWeight: 500,
                  fontFamily: FONT.pretendard,
                  color: colors.sub,
                  textAlign: "right",
                }}
              >
                {row.gpt}
              </div>

              {/* NotebookLM value */}
              <div
                style={{
                  width: COL_WIDTHS[2],
                  paddingLeft: 16,
                  fontSize: type.label,
                  fontWeight: 700,
                  fontFamily: FONT.pretendard,
                  color: colors.text,
                  textAlign: "left",
                }}
              >
                {row.nlm}
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Verdict Card ───────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 160,
          right: 160,
          opacity: Math.max(0, verdictAppear),
          transform: `scale(${Math.max(0.7, verdictAppear)}) translateY(${(1 - verdictAppear) * 30}px)`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            backgroundColor: colors.surface,
            borderLeft: `4px solid ${NLM_GREEN}`,
            borderRadius: 12,
            padding: "24px 32px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 48,
              color: NLM_GREEN,
              fontWeight: 800,
            }}
          >
            ✓
          </div>
          <div
            style={{
              fontSize: type.subtitle,
              fontWeight: 700,
              fontFamily: FONT.pretendard,
              color: colors.text,
              letterSpacing: "-0.01em",
            }}
          >
            자료 기반 AI = NotebookLM
          </div>
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
