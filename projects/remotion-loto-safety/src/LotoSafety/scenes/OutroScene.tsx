// ============================================================
// Scene 10: 마무리 (450 frames / 15s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import {
  SceneWrapper,
  LockIcon,
  GrainOverlay,
  YellowHighlight,
} from "../components";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~150f: Summary line fades in with spring smooth ───────────────────
  const summaryProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.smooth,
    })
  );
  const summaryOpacity = interpolate(summaryProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });
  const summaryTranslateY = interpolate(summaryProgress, [0, 1], [30, 0]);

  // ── 150~240f: LockIcon reappears with bouncy spring ────────────────────
  const lockScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 150),
      fps,
      config: SPRING.bouncy,
    })
  );
  // Subtle overshoot clamp: let bouncy spring go naturally, just clamp negative
  const lockOpacity = interpolate(
    frame,
    [150, 175],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── 240~360f: Slogan lines with heavy spring from below ─────────────────
  // Line 1: "잠깐의 확인이" — starts at 240f
  const slogan1Progress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 240),
      fps,
      config: SPRING.heavy,
    })
  );
  const slogan1TranslateY = interpolate(slogan1Progress, [0, 1], [80, 0]);
  const slogan1Opacity = interpolate(slogan1Progress, [0, 0.2], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Line 2: "평생을 지킵니다." — starts at 285f (slight delay)
  const slogan2Progress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 285),
      fps,
      config: SPRING.heavy,
    })
  );
  const slogan2TranslateY = interpolate(slogan2Progress, [0, 1], [80, 0]);
  const slogan2Opacity = interpolate(slogan2Progress, [0, 0.2], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── 360~450f: Bottom info fades in ─────────────────────────────────────
  const infoOpacity = interpolate(
    frame,
    [360, 410],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── 420~450f: Entire scene fades to black ──────────────────────────────
  const fadeToBlackOpacity = interpolate(
    frame,
    [420, 450],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── Summary line visibility: fade out before slogan appears ─────────────
  const summaryFadeOut = interpolate(
    frame,
    [220, 255],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── LockIcon visibility: fade out before slogan ─────────────────────────
  const lockFadeOut = interpolate(
    frame,
    [215, 250],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  return (
    <SceneWrapper bg={COLORS.bg}>
      {/* ── Top accent strip ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: COLORS.accent,
        }}
      />

      {/* ── 0~150f: Summary line ── */}
      {frame < 260 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            opacity: summaryOpacity * summaryFadeOut,
            transform: `translateY(${summaryTranslateY}px)`,
            zIndex: 2,
          }}
        >
          {/* equation row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: TYPE.subtitle.weight,
              color: COLORS.text,
              letterSpacing: TYPE.subtitle.letterSpacing,
            }}
          >
            {/* Lock chip */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: COLORS.accent,
                color: COLORS.text,
                padding: "10px 28px",
                borderRadius: 50,
                fontSize: TYPE.subtitle.size,
                fontWeight: TYPE.subtitle.weight,
              }}
            >
              🔒 잠금 장치
            </span>

            <span style={{ color: COLORS.muted, fontWeight: 700, fontSize: 56 }}>+</span>

            {/* Tag chip */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: COLORS.cardBorder,
                color: COLORS.text,
                padding: "10px 28px",
                borderRadius: 50,
                fontSize: TYPE.subtitle.size,
                fontWeight: TYPE.subtitle.weight,
              }}
            >
              🏷 표지
            </span>

            <span style={{ color: COLORS.muted, fontWeight: 700, fontSize: 56 }}>=</span>

            {/* Result chip */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: COLORS.success,
                color: COLORS.textLight,
                padding: "10px 28px",
                borderRadius: 50,
                fontSize: TYPE.subtitle.size,
                fontWeight: TYPE.subtitle.weight,
              }}
            >
              ✓ 안전
            </span>
          </div>
        </div>
      )}

      {/* ── 150~250f: LockIcon visual anchor ── */}
      {frame >= 150 && frame < 260 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: lockOpacity * lockFadeOut,
            transform: `scale(${lockScale})`,
            zIndex: 3,
          }}
        >
          <LockIcon size={120} color={COLORS.accent} />
        </div>
      )}

      {/* ── 240~450f: Slogan block ── */}
      {frame >= 240 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            zIndex: 2,
            padding: `0 ${LAYOUT.padX}px`,
          }}
        >
          {/* Line 1 */}
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.text,
              letterSpacing: TYPE.impact.letterSpacing,
              lineHeight: TYPE.impact.lineHeight,
              textAlign: "center",
              opacity: slogan1Opacity,
              transform: `translateY(${slogan1TranslateY}px)`,
            }}
          >
            잠깐의 확인이
          </div>

          {/* Line 2 with YellowHighlight on "평생을" */}
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.text,
              letterSpacing: TYPE.impact.letterSpacing,
              lineHeight: TYPE.impact.lineHeight,
              textAlign: "center",
              opacity: slogan2Opacity,
              transform: `translateY(${slogan2TranslateY}px)`,
            }}
          >
            <YellowHighlight delay={320}>평생을</YellowHighlight>
            {" "}지킵니다.
          </div>

          {/* Accent underline */}
          <div
            style={{
              width: interpolate(
                frame,
                [310, 380],
                [0, 200],
                { extrapolateRight: "clamp" }
              ),
              height: 4,
              backgroundColor: COLORS.accent,
              borderRadius: 2,
              marginTop: 24,
            }}
          />
        </div>
      )}

      {/* ── 360~450f: Bottom info ── */}
      {frame >= 360 && (
        <div
          style={{
            position: "absolute",
            bottom: LAYOUT.padY + 20,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: infoOpacity,
            zIndex: 4,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.caption.size,
              fontWeight: TYPE.caption.weight,
              color: COLORS.muted,
              letterSpacing: TYPE.caption.letterSpacing,
              lineHeight: TYPE.caption.lineHeight,
              textAlign: "center",
            }}
          >
            [교육지원사업본부 위험관리팀]
          </div>
        </div>
      )}

      {/* ── 420~450f: Fade to black overlay ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#000000",
          opacity: fadeToBlackOpacity,
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      <GrainOverlay opacity={0.10} />
    </SceneWrapper>
  );
};
