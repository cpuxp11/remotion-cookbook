// ============================================================
// Scene 8: LOTO 작업 절차 8단계 (1500 frames / 50s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import { SceneWrapper, GrainOverlay } from "../components";

// ── Step data ─────────────────────────────────────────────────────────────────
const STEPS = [
  { label: "전원 차단 준비",      icon: "📢", delay: 150  },
  { label: "기계설비 운전 정지",  icon: "⏹️", delay: 300  },
  { label: "전원 차단 + 잔류 확인", icon: "🔌", delay: 450 },
  { label: "LOTO 설치",          icon: "🔒", delay: 600,  highlight: true },
  { label: "작업 실시",           icon: "🔧", delay: 750  },
  { label: "점검 및 확인",        icon: "✅", delay: 900  },
  { label: "LOTO 해제",           icon: "🔓", delay: 1050, highlight: true },
  { label: "기계설비 재가동",     icon: "▶️", delay: 1200 },
] as const;

// ── Layout constants ──────────────────────────────────────────────────────────
const TIMELINE_X = 480;                   // center of the dotted line / circles
const TOTAL_TIMELINE_HEIGHT = 750;
const STEP_GAP = TOTAL_TIMELINE_HEIGHT / (STEPS.length - 1); // ~107px
const TIMELINE_TOP = 220; // clear header (padY 80 + title 72 + gap 60)
const NODE_RADIUS = 40;
const CARD_WIDTH = 760;
const CARD_HEIGHT = 80;
const CARD_OFFSET_X = 60; // gap between right edge of circle and left edge of card

// ── Single step node + card ───────────────────────────────────────────────────
interface StepNodeProps {
  stepIndex: number;
  stepNumber: number;
  label: string;
  icon: string;
  highlight: boolean;
  delay: number;
  /** overall container scale (for zoom-out at end) */
  containerScale: number;
}

const StepNode: React.FC<StepNodeProps> = ({
  stepIndex,
  stepNumber,
  label,
  icon,
  highlight,
  delay,
  containerScale,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cy = TIMELINE_TOP + stepIndex * STEP_GAP;

  // Circle spring scale
  const circleScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: SPRING.bouncy,
    })
  );

  // Text spring (smooth, from right)
  const textProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - delay - 10),
      fps,
      config: SPRING.smooth,
    })
  );

  // ── Final emphasis phase (1350~1500f):
  //    All steps scale down to 0.85 via containerScale.
  //    Highlighted steps counter-scale back to 1/0.85 ≈ 1.176 so they stay at 1.0 visual.
  const counterScale = highlight && containerScale < 1
    ? (1 / containerScale)
    : 1;

  const cardBg = highlight ? COLORS.accent : COLORS.surface;
  const textColor = highlight ? COLORS.text : COLORS.text;

  return (
    <>
      {/* Circle node */}
      <div
        style={{
          position: "absolute",
          left: TIMELINE_X - NODE_RADIUS,
          top: cy - NODE_RADIUS,
          width: NODE_RADIUS * 2,
          height: NODE_RADIUS * 2,
          borderRadius: "50%",
          backgroundColor: COLORS.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${Math.max(0, circleScale) * counterScale})`,
          transformOrigin: "center center",
          zIndex: 4,
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.label.size,
            fontWeight: TYPE.label.weight,
            color: COLORS.text,
            lineHeight: 1,
          }}
        >
          {stepNumber}
        </span>
      </div>

      {/* Text card */}
      <div
        style={{
          position: "absolute",
          left: TIMELINE_X + NODE_RADIUS + CARD_OFFSET_X,
          top: cy - CARD_HEIGHT / 2,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          backgroundColor: cardBg,
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          paddingLeft: 32,
          paddingRight: 32,
          gap: 20,
          opacity: textProgress,
          transform: `translateX(${(1 - textProgress) * 60}px) scale(${counterScale})`,
          transformOrigin: "left center",
          boxShadow: highlight
            ? "0 4px 24px rgba(255,235,0,0.25)"
            : "0 2px 12px rgba(0,0,0,0.08)",
          zIndex: 3,
        }}
      >
        <span style={{ fontSize: 36, lineHeight: 1 }}>{icon}</span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: highlight ? 700 : TYPE.body.weight,
            color: textColor,
            letterSpacing: TYPE.body.letterSpacing,
          }}
        >
          {label}
        </span>
      </div>
    </>
  );
};

// ── Main scene ────────────────────────────────────────────────────────────────
export const ProcedureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Header + dotted line reveal (0~1200f) ─────────────────────────────────
  const headerProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 15),
      fps,
      config: SPRING.smooth,
    })
  );

  // Dotted line reveals from top to bottom over 0~1200f
  const lineProgress = interpolate(frame, [0, 1200], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── Final zoom-out: 1350~1500f → containerScale 1 → 0.85 ─────────────────
  const containerScale = interpolate(frame, [1350, 1440], [1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper bg={COLORS.bg}>
      {/* ── Header ── */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.padY,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: headerProgress,
          transform: `translateY(${(1 - headerProgress) * -24}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.text,
            letterSpacing: TYPE.title.letterSpacing,
          }}
        >
          LOTO 작업 절차
        </div>
      </div>

      {/* ── Timeline container (zoom-out driven) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${containerScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* ── Vertical dotted line (SVG with clipPath reveal) ── */}
        <svg
          style={{
            position: "absolute",
            left: TIMELINE_X - 10,
            top: TIMELINE_TOP,
            width: 20,
            height: TOTAL_TIMELINE_HEIGHT,
            overflow: "visible",
            zIndex: 2,
          }}
        >
          <defs>
            <clipPath id="lineReveal">
              <rect
                x={0}
                y={0}
                width={20}
                height={TOTAL_TIMELINE_HEIGHT * lineProgress}
              />
            </clipPath>
          </defs>
          <line
            x1={10}
            y1={0}
            x2={10}
            y2={TOTAL_TIMELINE_HEIGHT}
            stroke={COLORS.cardBorder}
            strokeWidth={3}
            strokeDasharray="15 15"
            clipPath="url(#lineReveal)"
          />
        </svg>

        {/* ── Step nodes ── */}
        {STEPS.map((step, i) => (
          <StepNode
            key={i}
            stepIndex={i}
            stepNumber={i + 1}
            label={step.label}
            icon={step.icon}
            highlight={"highlight" in step ? Boolean(step.highlight) : false}
            delay={step.delay}
            containerScale={containerScale}
          />
        ))}
      </div>

      {/* ── GrainOverlay ── */}
      <GrainOverlay opacity={0.08} />
    </SceneWrapper>
  );
};
