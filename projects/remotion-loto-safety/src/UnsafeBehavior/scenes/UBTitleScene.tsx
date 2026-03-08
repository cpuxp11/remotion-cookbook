// ============================================================
// 불안전한 행동 기준 12가지 — Title Scene
// Scene 2: 타이틀 카드 (150 frames / 5s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { SceneWrapper, GrainOverlay } from "../../LotoSafety/components";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";

export const UBTitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~30f: Subtitle "불안전한 행동 기준" fade in ─────────────
  const subtitleOpacity = interpolate(
    frame,
    [0, 30],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── 20~90f: "12가지" impact text scale entrance ───────────────
  const impactScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 20),
      fps,
      config: SPRING.snappy,
    })
  );
  const impactOpacity = interpolate(
    frame,
    [20, 40],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── 60~150f: Caption "한솔제지 / 환경사업안전팀" fade in ───────
  const captionOpacity = interpolate(
    frame,
    [60, 90],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <SceneWrapper bg={COLORS.bg}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        {/* Subtitle: "불안전한 행동 기준" */}
        <div
          style={{
            opacity: subtitleOpacity,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: TYPE.subtitle.weight,
              color: COLORS.muted,
              letterSpacing: "0.1em",
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            불안전한 행동 기준
          </div>
        </div>

        {/* Impact: "12가지" */}
        <div
          style={{
            opacity: impactOpacity,
            transform: `scale(${impactScale})`,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: 900,
              color: COLORS.danger,
              letterSpacing: TYPE.impact.letterSpacing,
              lineHeight: TYPE.impact.lineHeight,
              textAlign: "center",
            }}
          >
            12가지
          </div>
        </div>

        {/* Caption: Company + Department */}
        <div
          style={{
            opacity: captionOpacity,
            marginTop: 32,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.caption.size,
              fontWeight: TYPE.caption.weight,
              color: COLORS.muted,
              letterSpacing: "0.08em",
              textAlign: "center",
              lineHeight: 1.8,
            }}
          >
            <div>한솔제지</div>
            <div>환경사업안전팀</div>
          </div>
        </div>
      </div>

      {/* ── GrainOverlay (always on top) ── */}
      <GrainOverlay opacity={0.15} />
    </SceneWrapper>
  );
};
