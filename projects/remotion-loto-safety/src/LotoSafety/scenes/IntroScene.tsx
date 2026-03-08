// ============================================================
// Scene 1: 인트로 — 충격 데이터 (900 frames / 30s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import {
  SceneWrapper,
  LockIcon,
  GrainOverlay,
  YellowHighlight,
  Counter,
} from "../components";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~90f: Warning blink (sin wave flicker on dark bg) ──────────────────
  const warningOpacity = interpolate(
    frame,
    [0, 90],
    [1, 0],
    { extrapolateRight: "clamp" }
  );
  const flickerOpacity =
    frame < 90
      ? 0.4 + 0.4 * Math.sin((frame / 90) * Math.PI * 8)
      : 0;

  // ── 90~180f: "1초" large red text — spring bouncy ─────────────────────
  const oneSecScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 90),
      fps,
      config: SPRING.bouncy,
    })
  );
  const oneSecOpacity = interpolate(
    frame,
    [90, 110],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // ── 180~300f: Counter 0→2500 ──────────────────────────────────────────
  const counterOpacity = interpolate(
    frame,
    [180, 200],
    [0, 1],
    { extrapolateRight: "clamp" }
  );
  // Fade out "1초" when counter appears
  const oneSecFadeOut = interpolate(
    frame,
    [180, 210],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── 300~420f: "LOTO" title wipe from left ─────────────────────────────
  const lotoWipeProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 300),
      fps,
      config: SPRING.smooth,
    })
  );
  const lotoTranslateX = interpolate(lotoWipeProgress, [0, 1], [-200, 0]);
  const lotoOpacity = interpolate(lotoWipeProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });
  const counterFadeOut = interpolate(
    frame,
    [300, 330],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── 420~660f: Split screen ────────────────────────────────────────────
  const splitOpacity = interpolate(
    frame,
    [420, 450],
    [0, 1],
    { extrapolateRight: "clamp" }
  );
  const xStampScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 440),
      fps,
      config: SPRING.bouncy,
    })
  );
  const xStampFinalScale = interpolate(xStampScale, [0, 0.5, 1], [0, 1.3, 1], {
    extrapolateRight: "clamp",
  });
  const oStampScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 520),
      fps,
      config: SPRING.bouncy,
    })
  );
  const oStampFinalScale = interpolate(oStampScale, [0, 0.5, 1], [0, 1.3, 1], {
    extrapolateRight: "clamp",
  });

  const splitLeftTextProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 460),
      fps,
      config: SPRING.smooth,
    })
  );
  const splitRightTextProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 540),
      fps,
      config: SPRING.smooth,
    })
  );

  const lotoFadeOut = interpolate(
    frame,
    [420, 450],
    [1, 0],
    { extrapolateRight: "clamp" }
  );
  const splitFadeOut = interpolate(
    frame,
    [660, 700],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // ── 660~900f: Slogan spring heavy ────────────────────────────────────
  const sloganScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 660),
      fps,
      config: SPRING.heavy,
    })
  );
  const sloganOpacity = interpolate(
    frame,
    [660, 700],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <SceneWrapper bg={COLORS.bgDark}>
      {/* ── Warning blink overlay 0~90f ── */}
      {frame < 90 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: COLORS.danger,
            opacity: flickerOpacity * warningOpacity,
            zIndex: 1,
          }}
        />
      )}

      {/* ── Warning text 0~90f ── */}
      {frame < 90 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: warningOpacity,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: TYPE.subtitle.weight,
              color: COLORS.danger,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            ⚠ DANGER ⚠
          </div>
        </div>
      )}

      {/* ── "1초" hero text 90~210f ── */}
      {frame >= 90 && frame < 210 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: oneSecOpacity * oneSecFadeOut,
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
              transform: `scale(${oneSecScale})`,
            }}
          >
            1초
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: TYPE.subtitle.weight,
              color: COLORS.textLight,
              marginTop: 24,
              opacity: interpolate(frame, [110, 150], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            의 방심이 만드는 비극
          </div>
        </div>
      )}

      {/* ── Counter 180~330f ── */}
      {frame >= 180 && frame < 330 && (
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
              fontSize: TYPE.caption.size,
              fontWeight: TYPE.caption.weight,
              color: COLORS.muted,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            연간 산업재해 발생 건수
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.hero.size,
              fontWeight: TYPE.hero.weight,
              color: COLORS.textLight,
              letterSpacing: TYPE.hero.letterSpacing,
              lineHeight: TYPE.hero.lineHeight,
            }}
          >
            <Counter
              from={0}
              to={2500}
              delay={180}
              duration={100}
              suffix="건+"
              style={{ color: COLORS.textLight }}
            />
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.body.size,
              fontWeight: TYPE.body.weight,
              color: COLORS.muted,
              marginTop: 20,
              opacity: interpolate(frame, [230, 270], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            예방 가능한 사고가 반복되고 있습니다
          </div>
        </div>
      )}

      {/* ── "LOTO" title wipe 300~450f ── */}
      {frame >= 300 && frame < 450 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: lotoOpacity * lotoFadeOut,
            transform: `translateX(${lotoTranslateX}px)`,
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
            }}
          >
            <LockIcon size={100} color={COLORS.accent} />
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.impact.size,
                fontWeight: TYPE.impact.weight,
                color: COLORS.textLight,
                letterSpacing: TYPE.impact.letterSpacing,
                lineHeight: TYPE.impact.lineHeight,
              }}
            >
              LOTO 란 무엇인가
            </div>
          </div>
        </div>
      )}

      {/* ── Split screen 420~700f ── */}
      {frame >= 420 && frame < 700 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: splitOpacity * splitFadeOut,
            zIndex: 2,
          }}
        >
          {/* Left: Red X — 절차 무시 */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255,59,48,0.12)",
              borderRight: `2px solid ${COLORS.surfaceDark}`,
              padding: 60,
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 160,
                fontWeight: 900,
                color: COLORS.danger,
                lineHeight: 1,
                transform: `scale(${xStampFinalScale})`,
              }}
            >
              ✕
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.subtitle.size,
                fontWeight: TYPE.subtitle.weight,
                color: COLORS.danger,
                marginTop: 32,
                textAlign: "center",
                opacity: splitLeftTextProgress,
                transform: `translateY(${(1 - splitLeftTextProgress) * 30}px)`,
              }}
            >
              절차 무시
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.body.size,
                fontWeight: TYPE.body.weight,
                color: COLORS.textLight,
                marginTop: 16,
                textAlign: "center",
                opacity: splitLeftTextProgress,
                transform: `translateY(${(1 - splitLeftTextProgress) * 30}px)`,
              }}
            >
              → 심각한 부상 / 사망
            </div>
          </div>

          {/* Right: Green O — 절차 준수 */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(52,199,89,0.12)",
              padding: 60,
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 160,
                fontWeight: 900,
                color: COLORS.success,
                lineHeight: 1,
                transform: `scale(${oStampFinalScale})`,
              }}
            >
              ○
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.subtitle.size,
                fontWeight: TYPE.subtitle.weight,
                color: COLORS.success,
                marginTop: 32,
                textAlign: "center",
                opacity: splitRightTextProgress,
                transform: `translateY(${(1 - splitRightTextProgress) * 30}px)`,
              }}
            >
              절차 준수
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.body.size,
                fontWeight: TYPE.body.weight,
                color: COLORS.textLight,
                marginTop: 16,
                textAlign: "center",
                opacity: splitRightTextProgress,
                transform: `translateY(${(1 - splitRightTextProgress) * 30}px)`,
              }}
            >
              → 사고 예방 / 안전 확보
            </div>
          </div>
        </div>
      )}

      {/* ── Slogan 660~900f ── */}
      {frame >= 660 && (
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
              lineHeight: 1.5,
              textAlign: "center",
            }}
          >
            잠깐의 확인이{" "}
            <YellowHighlight delay={690}>
              평생
            </YellowHighlight>
            을 지킵니다
          </div>
          <div
            style={{
              marginTop: 40,
              width: 120,
              height: 4,
              backgroundColor: COLORS.accent,
              opacity: interpolate(frame, [720, 780], [0, 1], {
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
