// ============================================================
// Scene 4: 법적 근거 — 산업안전보건기준에 관한 규칙 제92조
// Duration: 1200 frames / 40s @ 30fps
// ============================================================
import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  COLORS,
  FONT_FAMILY,
  TYPE,
  LAYOUT,
  SPRING,
} from "../data";
import {
  SceneWrapper,
  YellowHighlight,
  Counter,
} from "../components";

export const LegalBasisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~150f: Law title + 제92조 entrance ──
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const articleScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 30),
      fps,
      config: SPRING.heavy,
    })
  );

  const subtitleOpacity = interpolate(frame, [90, 150], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── 150~540f: Clause 1 card slides from bottom ──
  const card1Progress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 150),
      fps,
      config: SPRING.snappy,
    })
  );
  const card1Y = (1 - card1Progress) * 200;
  const card1Opacity = interpolate(frame, [150, 210], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Keywords inside card1
  const kw1Scale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 220),
      fps,
      config: SPRING.bouncy,
    })
  );

  // ── 540~900f: Clause 2 card slides from bottom ──
  const card2Progress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 540),
      fps,
      config: SPRING.snappy,
    })
  );
  const card2Y = (1 - card2Progress) * 200;
  const card2Opacity = interpolate(frame, [540, 600], [0, 1], {
    extrapolateRight: "clamp",
  });

  // YellowHighlight in card2 — delay for each term
  // These use the built-in YellowHighlight component which reads frame internally
  // We pass absolute frame offsets via the delay prop (frames, not seconds)

  // ── 900~1200f: SVG arrow drawing + "= LOTO" label ──
  const SAFE_PATH_LEN = 300; // approx path length * 1.5

  const arrowProgress = interpolate(frame, [900, 1050], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const strokeDashoffset = SAFE_PATH_LEN * (1 - arrowProgress);

  const lotoScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 1050),
      fps,
      config: SPRING.bouncy,
    })
  );

  // Book icon opacity — always visible after frame 0
  const bookOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Article number counter: count from 1 to 92 during 30~120f
  const counterValue = interpolate(
    Math.max(0, frame - 30),
    [0, 90],
    [1, 92],
    { extrapolateRight: "clamp" }
  );

  return (
    <SceneWrapper>
      {/* ── Left: Book Icon ── */}
      <div
        style={{
          position: "absolute",
          left: LAYOUT.padX,
          top: LAYOUT.padY + 60,
          opacity: bookOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Simple book SVG */}
        <svg width={120} height={140} viewBox="0 0 120 140" fill="none">
          <rect x="10" y="10" width="100" height="120" rx="8" fill={COLORS.text} />
          <rect x="18" y="18" width="84" height="104" rx="4" fill={COLORS.bg} />
          <rect x="10" y="10" width="14" height="120" rx="8" fill={COLORS.muted} />
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1="28"
              y1={38 + i * 20}
              x2="92"
              y2={38 + i * 20}
              stroke={COLORS.muted}
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </svg>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.caption.size,
            fontWeight: TYPE.caption.weight,
            color: COLORS.muted,
            letterSpacing: TYPE.caption.letterSpacing,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          산업안전보건기준에<br />관한 규칙
        </div>
      </div>

      {/* ── Center: Article number area ── */}
      <div
        style={{
          position: "absolute",
          left: 280,
          right: LAYOUT.padX,
          top: LAYOUT.padY + 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        {/* Law title label */}
        <div
          style={{
            opacity: titleOpacity,
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.label.size,
            fontWeight: TYPE.label.weight,
            color: COLORS.muted,
            letterSpacing: TYPE.label.letterSpacing,
            marginBottom: 4,
          }}
        >
          산업안전보건기준에 관한 규칙
        </div>

        {/* 제92조 — hero size with counter */}
        <div
          style={{
            transform: `scale(${articleScale})`,
            transformOrigin: "left center",
            display: "flex",
            alignItems: "baseline",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.hero.size,
              fontWeight: TYPE.hero.weight,
              color: COLORS.text,
              letterSpacing: TYPE.hero.letterSpacing,
              lineHeight: TYPE.hero.lineHeight,
            }}
          >
            제
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.hero.size,
              fontWeight: TYPE.hero.weight,
              color: COLORS.text,
              letterSpacing: TYPE.hero.letterSpacing,
              lineHeight: TYPE.hero.lineHeight,
            }}
          >
            {Math.round(counterValue)}
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.hero.size,
              fontWeight: TYPE.hero.weight,
              color: COLORS.text,
              letterSpacing: TYPE.hero.letterSpacing,
              lineHeight: TYPE.hero.lineHeight,
            }}
          >
            조
          </span>
        </div>

        {/* Subtitle below article number */}
        <div
          style={{
            opacity: subtitleOpacity,
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.subtitle.size,
            fontWeight: TYPE.subtitle.weight,
            color: COLORS.text,
            letterSpacing: TYPE.subtitle.letterSpacing,
            lineHeight: TYPE.subtitle.lineHeight,
            marginTop: 8,
          }}
        >
          정비 등의 작업 시의 운전 정지 등
        </div>
      </div>

      {/* ── Clause 1 Card ── */}
      <div
        style={{
          position: "absolute",
          left: 280,
          top: 360,
          width: 760,
          opacity: card1Opacity,
          transform: `translateY(${card1Y}px)`,
          backgroundColor: COLORS.cardBg,
          borderRadius: 16,
          padding: "36px 40px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
          border: `1px solid ${COLORS.cardBorder}`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.label.size,
            fontWeight: 700,
            color: COLORS.muted,
            letterSpacing: TYPE.label.letterSpacing,
            marginBottom: 16,
          }}
        >
          제1항
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: TYPE.body.weight,
            color: COLORS.text,
            letterSpacing: TYPE.body.letterSpacing,
            lineHeight: TYPE.body.lineHeight,
          }}
        >
          기계 운전 →{" "}
          <span
            style={{
              fontWeight: 800,
              transform: `scale(${kw1Scale})`,
              display: "inline-block",
            }}
          >
            정지
          </span>
        </div>
        <div
          style={{
            marginTop: 20,
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          {["정비", "청소", "수리", "운전 정지"].map((kw, i) => (
            <div
              key={kw}
              style={{
                backgroundColor: COLORS.bgDark,
                color: COLORS.textLight,
                borderRadius: 8,
                padding: "8px 20px",
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.label.size,
                fontWeight: 700,
                opacity: interpolate(
                  frame,
                  [230 + i * 20, 270 + i * 20],
                  [0, 1],
                  { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
                ),
                transform: `translateY(${interpolate(
                  frame,
                  [230 + i * 20, 270 + i * 20],
                  [20, 0],
                  { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
                )}px)`,
              }}
            >
              {kw}
            </div>
          ))}
        </div>
      </div>

      {/* ── Clause 2 Card ── */}
      <div
        style={{
          position: "absolute",
          left: 280,
          top: 580,
          width: 900,
          opacity: card2Opacity,
          transform: `translateY(${card2Y}px)`,
          backgroundColor: COLORS.cardBg,
          borderRadius: 16,
          padding: "36px 40px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
          border: `1px solid ${COLORS.cardBorder}`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.label.size,
            fontWeight: 700,
            color: COLORS.muted,
            letterSpacing: TYPE.label.letterSpacing,
            marginBottom: 16,
          }}
        >
          제2항
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: TYPE.body.weight,
            color: COLORS.text,
            letterSpacing: TYPE.body.letterSpacing,
            lineHeight: TYPE.body.lineHeight,
          }}
        >
          <YellowHighlight delay={580}>잠금 장치</YellowHighlight>
          {" + "}
          <YellowHighlight delay={640}>표지판 설치</YellowHighlight>
          {" 의무화"}
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.caption.size,
            fontWeight: TYPE.caption.weight,
            color: COLORS.muted,
            lineHeight: 1.5,
            opacity: interpolate(frame, [600, 680], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
          }}
        >
          근로자가 위험해질 우려가 있는 경우, 해당 기계의 기동장치에
          <br />
          잠금장치를 하거나 표지판을 설치해야 한다
        </div>
      </div>

      {/* ── SVG Arrow + LOTO label (900~1200f) ── */}
      <div
        style={{
          position: "absolute",
          left: 280,
          bottom: LAYOUT.padY + 20,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(frame, [880, 910], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
        }}
      >
        {/* Arrow SVG from clause 2 toward LOTO */}
        <svg
          width={220}
          height={60}
          viewBox="0 0 220 60"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* Path: curved arrow */}
          <path
            d="M 0 30 C 60 30, 100 10, 160 30 L 200 30"
            stroke={COLORS.accent}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={SAFE_PATH_LEN}
            strokeDashoffset={strokeDashoffset}
          />
          {/* Arrowhead */}
          <polygon
            points="200,20 220,30 200,40"
            fill={COLORS.accent}
            opacity={arrowProgress}
          />
        </svg>

        {/* "= LOTO" badge */}
        <div
          style={{
            transform: `scale(${lotoScale})`,
            transformOrigin: "left center",
            backgroundColor: COLORS.accent,
            borderRadius: 12,
            padding: "12px 36px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.text,
              letterSpacing: TYPE.impact.letterSpacing,
              lineHeight: TYPE.impact.lineHeight,
            }}
          >
            = LOTO
          </span>
        </div>
      </div>

      {/* ── Right decorative accent line ── */}
      <div
        style={{
          position: "absolute",
          right: LAYOUT.padX,
          top: LAYOUT.padY,
          bottom: LAYOUT.padY,
          width: 6,
          backgroundColor: COLORS.accent,
          borderRadius: 3,
          opacity: interpolate(frame, [0, 60], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      />
    </SceneWrapper>
  );
};
