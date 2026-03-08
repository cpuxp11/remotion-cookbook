// ============================================================
// Scene 2: 타이틀 카드 (150 frames / 5s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import { SceneWrapper, LockIcon } from "../components";

export const TitleCardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~60f: Subtitle "비정형 작업(정비, 보수) 시" — spring smooth fade+translateY ──
  const subtitleProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.smooth,
    })
  );
  const subtitleOpacity = interpolate(subtitleProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });
  const subtitleTranslateY = interpolate(subtitleProgress, [0, 1], [40, 0]);

  // ── 30~90f: "LOTO" main title — spring snappy scale 0.8→1 ──────────────
  const lotoScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 30),
      fps,
      config: SPRING.snappy,
    })
  );
  const lotoFinalScale = interpolate(lotoScale, [0, 1], [0.8, 1]);

  // ── 60~120f: "Lock Out, Tag Out" english subtitle — interpolate opacity 0→1 ──
  const englishOpacity = interpolate(
    frame,
    [60, 120],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── 90~150f: LockIcon rotates in — spring bouncy + rotate 0→360 ─────────
  const lockProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 90),
      fps,
      config: SPRING.bouncy,
    })
  );
  const lockScale = lockProgress;
  const lockRotation = interpolate(lockProgress, [0, 1], [0, 360]);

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
          gap: 0,
        }}
      >
        {/* Subtitle: 비정형 작업(정비, 보수) 시 */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.subtitle.size,
            fontWeight: TYPE.subtitle.weight,
            color: COLORS.muted,
            letterSpacing: TYPE.subtitle.letterSpacing,
            lineHeight: TYPE.subtitle.lineHeight,
            textAlign: "center",
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleTranslateY}px)`,
            marginBottom: 20,
          }}
        >
          비정형 작업(정비, 보수) 시
        </div>

        {/* LOTO main title */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 140,
            fontWeight: 900,
            color: COLORS.text,
            letterSpacing: "-0.04em",
            lineHeight: 1.0,
            textAlign: "center",
            transform: `scale(${lotoFinalScale})`,
          }}
        >
          LOTO
        </div>

        {/* Lock Icon rotating in */}
        <div
          style={{
            marginTop: 32,
            transform: `scale(${lockScale}) rotate(${lockRotation}deg)`,
          }}
        >
          <LockIcon size={72} color={COLORS.accent} />
        </div>

        {/* English subtitle: Lock Out, Tag Out */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: TYPE.body.weight,
            color: COLORS.muted,
            letterSpacing: "0.12em",
            lineHeight: TYPE.body.lineHeight,
            textAlign: "center",
            opacity: englishOpacity,
            marginTop: 24,
            textTransform: "uppercase",
          }}
        >
          Lock Out, Tag Out
        </div>

        {/* Decorative accent line */}
        <div
          style={{
            marginTop: 40,
            width: interpolate(frame, [60, 120], [0, 200], {
              extrapolateRight: "clamp",
            }),
            height: 4,
            backgroundColor: COLORS.accent,
            borderRadius: 2,
          }}
        />
      </div>
    </SceneWrapper>
  );
};
