// ============================================================
// Scene 3: 목차 (300 frames / 10s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import { SceneWrapper, FadeInText } from "../components";

// ── TOC Item Component ────────────────────────────────────────────────────
interface TocItemProps {
  number: string;
  label: string;
  delay: number;
  badgeDelay: number;
}

const TocItem: React.FC<TocItemProps> = ({ number, label, delay, badgeDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - badgeDelay),
      fps,
      config: SPRING.bouncy,
    })
  );

  return (
    <FadeInText
      delay={delay}
      direction="left"
      distance={80}
      springConfig={SPRING.smooth}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 32,
      }}
    >
      {/* Number badge */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          backgroundColor: COLORS.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${badgeScale})`,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.label.size,
            fontWeight: 900,
            color: COLORS.text,
            lineHeight: 1,
          }}
        >
          {number}
        </span>
      </div>

      {/* Label text */}
      <span
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: TYPE.subtitle.size,
          fontWeight: TYPE.subtitle.weight,
          color: COLORS.text,
          letterSpacing: TYPE.subtitle.letterSpacing,
          lineHeight: TYPE.subtitle.lineHeight,
        }}
      >
        {label}
      </span>
    </FadeInText>
  );
};

// ── Main Scene ─────────────────────────────────────────────────────────────
export const TableOfContentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~60f: "목차" header + animated underline ──────────────────────────
  const headerProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.smooth,
    })
  );
  const headerOpacity = interpolate(headerProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });
  const headerTranslateY = interpolate(headerProgress, [0, 1], [-30, 0]);

  // Underline width: spring smooth 0→200px
  const underlineProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - 10),
      fps,
      config: SPRING.smooth,
    })
  );
  const underlineWidth = interpolate(underlineProgress, [0, 1], [0, 200]);

  return (
    <SceneWrapper bg={COLORS.bg}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: `${LAYOUT.padY}px ${LAYOUT.padX}px`,
        }}
      >
        {/* Header: 목차 */}
        <div
          style={{
            opacity: headerOpacity,
            transform: `translateY(${headerTranslateY}px)`,
            marginBottom: 64,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.title.size,
              fontWeight: TYPE.title.weight,
              color: COLORS.text,
              letterSpacing: TYPE.title.letterSpacing,
              lineHeight: TYPE.title.lineHeight,
              marginBottom: 16,
            }}
          >
            목차
          </div>
          {/* Animated underline */}
          <div
            style={{
              width: underlineWidth,
              height: 4,
              backgroundColor: COLORS.accent,
              borderRadius: 2,
            }}
          />
        </div>

        {/* TOC Items */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 44,
          }}
        >
          {/* Item 01 — 60~120f */}
          <TocItem
            number="01"
            label="LOTO란?"
            delay={60}
            badgeDelay={75}
          />

          {/* Item 02 — 120~180f */}
          <TocItem
            number="02"
            label="안전사고 사례 & 작업 절차"
            delay={105}
            badgeDelay={120}
          />

          {/* Item 03 — 180~240f */}
          <TocItem
            number="03"
            label="LOTO가 필요한 작업"
            delay={150}
            badgeDelay={165}
          />
        </div>

        {/* Decorative right-side accent bar */}
        <div
          style={{
            position: "absolute",
            right: LAYOUT.padX,
            top: "50%",
            transform: "translateY(-50%)",
            width: 6,
            height: interpolate(frame, [0, 60], [0, 320], {
              extrapolateRight: "clamp",
            }),
            backgroundColor: COLORS.accent,
            borderRadius: 3,
            opacity: 0.4,
          }}
        />
      </div>
    </SceneWrapper>
  );
};
