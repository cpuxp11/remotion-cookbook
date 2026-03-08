// ============================================================
// 불안전한 행동 기준 12가지 — Intro Scene
// Scene 1: 인트로 — 88% 충격 통계 (900 frames / 30s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import {
  SceneWrapper,
  GrainOverlay,
  Counter,
  FadeInText,
} from "../../LotoSafety/components";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";

export const UBIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~60f: "88%" hero text with Counter animation ────────────
  const counterScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 0),
      fps,
      config: SPRING.bouncy,
    })
  );
  const counterOpacity = interpolate(
    frame,
    [0, 15],
    [0, 1],
    { extrapolateRight: "clamp" }
  );
  const counterFadeOut = interpolate(
    frame,
    [60, 90],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── 60~180f: Subtitle "불안전한 행동이 원인" fade in ─────────
  const subtitleOpacity = interpolate(
    frame,
    [60, 90],
    [0, 1],
    { extrapolateRight: "clamp" }
  );
  const subtitleFadeOut = interpolate(
    frame,
    [180, 210],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── 180~450f: Donut charts appear ─────────────────────────────
  const leftChartProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 180),
      fps,
      config: SPRING.smooth,
    })
  );
  const rightChartProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 220),
      fps,
      config: SPRING.smooth,
    })
  );
  const chartsOpacity = interpolate(
    frame,
    [180, 210],
    [0, 1],
    { extrapolateRight: "clamp" }
  );
  const chartsFadeOut = interpolate(
    frame,
    [450, 480],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── 450~900f: Slogan "한 순간의 방심이..." ──────────────────
  const sloganScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 450),
      fps,
      config: SPRING.heavy,
    })
  );
  const sloganOpacity = interpolate(
    frame,
    [450, 480],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <SceneWrapper bg={COLORS.bgDark}>
      {/* ── Section 1: Counter 0~90f ── */}
      {frame < 90 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: counterOpacity * counterFadeOut,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.hero.size,
              fontWeight: TYPE.hero.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.hero.letterSpacing,
              lineHeight: TYPE.hero.lineHeight,
              transform: `scale(${counterScale})`,
            }}
          >
            <Counter
              from={0}
              to={88}
              delay={0}
              duration={60}
              suffix="%"
              style={{ color: COLORS.danger }}
            />
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.body.size,
              fontWeight: TYPE.body.weight,
              color: COLORS.muted,
              marginTop: 32,
              opacity: interpolate(frame, [30, 60], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            산업재해의 원인이 설비결함이 아닌
          </div>
        </div>
      )}

      {/* ── Section 2: Subtitle "불안전한 행동이 원인" 60~210f ── */}
      {frame >= 60 && frame < 210 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: subtitleOpacity * subtitleFadeOut,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.impact.letterSpacing,
              lineHeight: TYPE.impact.lineHeight,
              textAlign: "center",
              maxWidth: LAYOUT.width - LAYOUT.padX * 2,
            }}
          >
            불안전한 행동이 원인
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.body.size,
              fontWeight: TYPE.body.weight,
              color: COLORS.muted,
              marginTop: 32,
              opacity: interpolate(frame, [90, 120], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            한솔제지 작업환경에서의 위험 요인 분석
          </div>
        </div>
      )}

      {/* ── Section 3: Donut Charts 180~480f ── */}
      {frame >= 180 && frame < 480 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: chartsOpacity * chartsFadeOut,
            gap: 80,
            zIndex: 2,
            padding: `0 ${LAYOUT.padX}px`,
          }}
        >
          {/* Left: 설비 결함 12% (120px diameter) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              opacity: interpolate(
                leftChartProgress,
                [0, 1],
                [0, 1],
                { extrapolateRight: "clamp" }
              ),
              transform: `scale(${interpolate(
                leftChartProgress,
                [0, 1],
                [0.8, 1],
                { extrapolateRight: "clamp" }
              )})`,
            }}
          >
            <svg width={120} height={120} viewBox="0 0 120 120">
              {/* Background circle */}
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={COLORS.surfaceDark}
                strokeWidth="12"
              />
              {/* Animated donut segment (12%) */}
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={COLORS.muted}
                strokeWidth="12"
                strokeDasharray={`${2 * Math.PI * 50 * 0.12} ${2 * Math.PI * 50}`}
                strokeLinecap="round"
                opacity={leftChartProgress}
              />
            </svg>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.body.size,
                fontWeight: TYPE.body.weight,
                color: COLORS.textLight,
                textAlign: "center",
              }}
            >
              설비 결함
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.impact.size,
                fontWeight: TYPE.impact.weight,
                color: COLORS.muted,
                letterSpacing: "0.05em",
              }}
            >
              12%
            </div>
          </div>

          {/* Right: 불안전 행동 88% (200px diameter) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              opacity: interpolate(
                rightChartProgress,
                [0, 1],
                [0, 1],
                { extrapolateRight: "clamp" }
              ),
              transform: `scale(${interpolate(
                rightChartProgress,
                [0, 1],
                [0.8, 1],
                { extrapolateRight: "clamp" }
              )})`,
            }}
          >
            <svg width={200} height={200} viewBox="0 0 200 200">
              {/* Background circle */}
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke={COLORS.surfaceDark}
                strokeWidth="16"
              />
              {/* Animated donut segment (88%) */}
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke={COLORS.danger}
                strokeWidth="16"
                strokeDasharray={`${2 * Math.PI * 80 * 0.88} ${2 * Math.PI * 80}`}
                strokeLinecap="round"
                opacity={rightChartProgress}
              />
            </svg>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.body.size,
                fontWeight: TYPE.body.weight,
                color: COLORS.textLight,
                textAlign: "center",
              }}
            >
              불안전한 행동
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.impact.size,
                fontWeight: TYPE.impact.weight,
                color: COLORS.danger,
                letterSpacing: "0.05em",
              }}
            >
              88%
            </div>
          </div>
        </div>
      )}

      {/* ── Section 4: Slogan 450~900f ── */}
      {frame >= 450 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: sloganOpacity,
            transform: `scale(${sloganScale})`,
            zIndex: 2,
            padding: `0 ${LAYOUT.padX}px`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.title.size,
              fontWeight: TYPE.title.weight,
              color: COLORS.textLight,
              letterSpacing: TYPE.title.letterSpacing,
              lineHeight: 1.6,
              textAlign: "center",
              maxWidth: LAYOUT.width - LAYOUT.padX * 2,
            }}
          >
            한 순간의 방심이
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.title.size,
              fontWeight: TYPE.title.weight,
              color: COLORS.danger,
              letterSpacing: TYPE.title.letterSpacing,
              lineHeight: 1.6,
              textAlign: "center",
              marginTop: 16,
            }}
          >
            돌이킬 수 없는 결과
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.title.size,
              fontWeight: TYPE.title.weight,
              color: COLORS.textLight,
              letterSpacing: TYPE.title.letterSpacing,
              lineHeight: 1.6,
              textAlign: "center",
              marginTop: 16,
            }}
          >
            를 가져옵니다
          </div>

          <div
            style={{
              marginTop: 60,
              width: 120,
              height: 3,
              backgroundColor: COLORS.danger,
              opacity: interpolate(frame, [510, 570], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          />
        </div>
      )}

      {/* ── GrainOverlay (always on top) ── */}
      <GrainOverlay opacity={0.15} />
    </SceneWrapper>
  );
};
