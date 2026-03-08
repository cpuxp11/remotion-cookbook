// ============================================================
// Scene 7: 사고 사례 (1200 frames / 40s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import { SceneWrapper, GrainOverlay, Stamp } from "../components";

// ── Arrow SVG drawn with strokeDashoffset ────────────────────────────────────
interface ArrowProps {
  progress: number; // 0 → 1
  color?: string;
}

const DrawArrow: React.FC<ArrowProps> = ({
  progress,
  color = COLORS.danger,
}) => {
  const SAFE_PATH_LEN = 90;
  return (
    <svg
      width={90}
      height={40}
      viewBox="0 0 90 40"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      {/* shaft */}
      <line
        x1={0}
        y1={20}
        x2={68}
        y2={20}
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={SAFE_PATH_LEN}
        strokeDashoffset={SAFE_PATH_LEN * (1 - progress)}
      />
      {/* arrowhead — only visible once shaft is mostly drawn */}
      <polyline
        points="58,10 72,20 58,30"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={SAFE_PATH_LEN}
        strokeDashoffset={SAFE_PATH_LEN * Math.max(0, 1 - progress * 2)}
        fill="none"
      />
    </svg>
  );
};

// ── Step box ─────────────────────────────────────────────────────────────────
interface StepBoxProps {
  label: string;
  enterProgress: number; // 0 → 1
}

const StepBox: React.FC<StepBoxProps> = ({ label, enterProgress }) => (
  <div
    style={{
      backgroundColor: COLORS.surfaceDark,
      color: COLORS.textLight,
      fontFamily: FONT_FAMILY,
      fontSize: TYPE.body.size,
      fontWeight: TYPE.body.weight,
      lineHeight: TYPE.body.lineHeight,
      borderRadius: 12,
      padding: "20px 30px",
      opacity: enterProgress,
      transform: `translateY(${(1 - enterProgress) * 24}px)`,
      whiteSpace: "nowrap",
    }}
  >
    {label}
  </div>
);

// ── Case row (3 steps + 2 arrows) ────────────────────────────────────────────
interface CaseRowProps {
  steps: string[];
  caseStart: number; // frame at which this case begins
}

const CaseRow: React.FC<CaseRowProps> = ({ steps, caseStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Each step: 60f delay between them; arrows trail 30f behind the next step
  const stepProgresses = steps.map((_, i) =>
    Math.max(
      0,
      spring({
        frame: Math.max(0, frame - caseStart - i * 60),
        fps,
        config: SPRING.snappy,
      })
    )
  );

  const arrowProgresses = steps.slice(0, -1).map((_, i) =>
    interpolate(
      frame,
      [caseStart + i * 60 + 30, caseStart + i * 60 + 90],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 0,
        justifyContent: "center",
      }}
    >
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <StepBox label={step} enterProgress={stepProgresses[i]} />
          {i < steps.length - 1 && (
            <DrawArrow progress={arrowProgresses[i]} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ── Main scene ────────────────────────────────────────────────────────────────
export const AccidentCasesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0~90f: Header + bg transition
  const bgProgress = interpolate(frame, [0, 60], [0, 1], {
    extrapolateRight: "clamp",
  });
  const headerProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 15),
      fps,
      config: SPRING.snappy,
    })
  );

  // Case 1 header — 90~180f
  const case1HeaderProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 90),
      fps,
      config: SPRING.snappy,
    })
  );

  // Case 1 steps — 150~450f
  // CaseRow handles internal timing from caseStart

  // Case 1 fade out — 435~465f
  const case1Opacity = interpolate(frame, [435, 465], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const case1Visible = frame >= 90 && frame < 510;

  // "감전" impact — 465~525f (case1 fadeout 완료 후 시작)
  const densenProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 465),
      fps,
      config: SPRING.bouncy,
    })
  );
  const densenScale = interpolate(densenProgress, [0, 0.5, 1], [0, 1.3, 1], {
    extrapolateRight: "clamp",
  });
  const densenShake =
    frame >= 465 && frame < 480
      ? Math.sin((frame - 465) * 1.5) * 5
      : 0;
  const densenOpacity = interpolate(frame, [465, 480, 495, 525], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Case 2 header — 510~600f
  const case2HeaderProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 510),
      fps,
      config: SPRING.snappy,
    })
  );

  // Case 2 steps — 570~900f  (caseStart=570)
  const case2Opacity = interpolate(frame, [885, 915], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const case2Visible = frame >= 510 && frame < 960;

  // "끼임" impact — 900~960f
  const kiimProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 900),
      fps,
      config: SPRING.bouncy,
    })
  );
  const kiimScale = interpolate(kiimProgress, [0, 0.5, 1], [0, 1.3, 1], {
    extrapolateRight: "clamp",
  });
  const kiimShake =
    frame >= 900 && frame < 915
      ? Math.sin((frame - 900) * 1.5) * 5
      : 0;
  const kiimOpacity = interpolate(frame, [900, 915, 930, 960], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "LOTO 미실시" stamp — 960~1200f
  const stampOpacity = interpolate(frame, [960, 990], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Red vignette opacity — fade in with bg
  const vignetteOpacity = interpolate(frame, [0, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper bg={COLORS.bgDark}>
      {/* ── Red radial vignette ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 30%, rgba(255,59,48,0.15) 100%)`,
          opacity: vignetteOpacity,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── Scene Header ── */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.padY,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: headerProgress,
          transform: `translateY(${(1 - headerProgress) * -20}px)`,
          zIndex: 5,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.textLight,
            letterSpacing: TYPE.title.letterSpacing,
          }}
        >
          사고 사례
        </div>
      </div>

      {/* ── Case 1: 전기 에너지 사고── */}
      {case1Visible && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 48,
            opacity: case1Opacity,
            zIndex: 3,
          }}
        >
          {/* Case 1 header */}
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: TYPE.subtitle.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.subtitle.letterSpacing,
              opacity: case1HeaderProgress,
              transform: `translateX(${(1 - case1HeaderProgress) * -40}px)`,
            }}
          >
            ⚡ 전기 에너지 사고
          </div>
          {/* Step sequence */}
          <CaseRow
            steps={["전원 차단", "보수 중", "갑자기 전원 공급"]}
            caseStart={150}
          />
        </div>
      )}

      {/* ── 감전 impact 465~525f ── */}
      {frame >= 465 && frame < 525 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            opacity: densenOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.impact.letterSpacing,
              transform: `scale(${densenScale}) translateX(${densenShake}px)`,
            }}
          >
            감전
          </div>
        </div>
      )}

      {/* ── Case 2: 기계 에너지 사고 ── */}
      {case2Visible && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 48,
            opacity: case2Opacity,
            zIndex: 3,
          }}
        >
          {/* Case 2 header */}
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: TYPE.subtitle.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.subtitle.letterSpacing,
              opacity: case2HeaderProgress,
              transform: `translateX(${(1 - case2HeaderProgress) * -40}px)`,
            }}
          >
            ⚙️ 기계 에너지 사고
          </div>
          {/* Step sequence — caseStart offset so steps begin at frame 570 */}
          <CaseRow
            steps={["기계 정지", "내부 작업 중", "동료가 가동"]}
            caseStart={570}
          />
        </div>
      )}

      {/* ── 끼임 impact 900~960f ── */}
      {frame >= 900 && frame < 960 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            opacity: kiimOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.impact.letterSpacing,
              transform: `scale(${kiimScale}) translateX(${kiimShake}px)`,
            }}
          >
            끼임
          </div>
        </div>
      )}

      {/* ── LOTO 미실시 stamp 960~1200f ── */}
      {frame >= 960 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            opacity: stampOpacity,
          }}
        >
          <Stamp delay={960} rotation={-15}>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.impact.size,
                fontWeight: TYPE.impact.weight,
                color: COLORS.danger,
                letterSpacing: TYPE.impact.letterSpacing,
                border: `6px solid ${COLORS.danger}`,
                borderRadius: 16,
                padding: "24px 48px",
                lineHeight: 1.2,
                textAlign: "center",
              }}
            >
              ❌ LOTO 미실시
            </div>
          </Stamp>
        </div>
      )}

      {/* ── GrainOverlay (12fps stutter) ── */}
      <GrainOverlay opacity={0.15} />
    </SceneWrapper>
  );
};
