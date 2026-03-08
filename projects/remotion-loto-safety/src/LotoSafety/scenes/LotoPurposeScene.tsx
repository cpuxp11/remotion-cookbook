// ============================================================
// Scene 6: LOTO 목적 — 3가지 핵심 목적
// Duration: 450 frames / 15s @ 30fps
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
  LightningIcon,
  ForbiddenIcon,
  LockIcon,
  IconBadge,
  FadeInText,
} from "../components";

// ── Purpose item data ──
const PURPOSES = [
  {
    label: "불시 가동 방지",
    sublabel: "예상치 못한 기계 재가동으로 인한 사고 예방",
    icon: (size: number) => <LightningIcon size={size} color={COLORS.text} />,
    itemStart: 90,
  },
  {
    label: "위험 시설 접근 금지",
    sublabel: "작업 구역 내 허가받지 않은 접근 차단",
    icon: (size: number) => <ForbiddenIcon size={size} color={COLORS.text} />,
    itemStart: 210,
  },
  {
    label: "임의 조작 방지",
    sublabel: "작업자 외 타인의 무단 조작으로부터 보호",
    icon: (size: number) => <LockIcon size={size} color={COLORS.text} />,
    itemStart: 330,
  },
] as const;

export const LotoPurposeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~90f: Header entrance ──
  const headerProgress = Math.max(
    0,
    spring({ frame: Math.max(0, frame - 0), fps, config: SPRING.smooth })
  );

  return (
    <SceneWrapper>
      {/* ── Header ── */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.padY,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity: headerProgress,
          transform: `translateY(${(1 - headerProgress) * -30}px)`,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.title.size,
              fontWeight: TYPE.title.weight,
              color: COLORS.text,
              letterSpacing: TYPE.title.letterSpacing,
              lineHeight: TYPE.title.lineHeight,
            }}
          >
            LOTO의 목적
          </div>
          {/* Accent underline */}
          <div
            style={{
              marginTop: 12,
              height: 6,
              borderRadius: 3,
              backgroundColor: COLORS.accent,
              width: `${headerProgress * 100}%`,
              transition: "none",
            }}
          />
        </div>
      </div>

      {/* ── Purpose items: stacked vertically, centered ── */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        {PURPOSES.map((purpose, i) => {
          // Icon badge uses its own delay via IconBadge component (reads frame internally)
          const badgeDelay = purpose.itemStart;

          // Text fade: FadeInText direction="up" with increasing delay
          const textDelay = purpose.itemStart + 15;

          // Line connector (between items)
          const connectorOpacity = interpolate(
            frame,
            [purpose.itemStart + 30, purpose.itemStart + 60],
            [0, 1],
            { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
          );

          return (
            <React.Fragment key={purpose.label}>
              {/* Item row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: 1200,
                  gap: 48,
                  padding: "20px 0",
                }}
              >
                {/* IconBadge: yellow circle, 80px */}
                <IconBadge size={80} bg={COLORS.accent} delay={badgeDelay}>
                  {purpose.icon(40)}
                </IconBadge>

                {/* Text block */}
                <FadeInText
                  delay={textDelay}
                  direction="up"
                  distance={40}
                  springConfig={SPRING.smooth}
                  style={{ flex: 1 }}
                >
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: TYPE.subtitle.size,
                      fontWeight: TYPE.subtitle.weight,
                      color: COLORS.text,
                      letterSpacing: TYPE.subtitle.letterSpacing,
                      lineHeight: TYPE.subtitle.lineHeight,
                    }}
                  >
                    {purpose.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: TYPE.caption.size,
                      fontWeight: TYPE.caption.weight,
                      color: COLORS.muted,
                      letterSpacing: TYPE.caption.letterSpacing,
                      lineHeight: TYPE.caption.lineHeight,
                      marginTop: 6,
                    }}
                  >
                    {purpose.sublabel}
                  </div>
                </FadeInText>

                {/* Item number badge on right */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    border: `3px solid ${COLORS.cardBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: interpolate(
                      frame,
                      [purpose.itemStart + 10, purpose.itemStart + 40],
                      [0, 1],
                      { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
                    ),
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: TYPE.label.size,
                      fontWeight: 700,
                      color: COLORS.muted,
                    }}
                  >
                    {i + 1}
                  </span>
                </div>
              </div>

              {/* Connector line between items (not after last) */}
              {i < PURPOSES.length - 1 && (
                <div
                  style={{
                    width: 3,
                    height: 40,
                    backgroundColor: COLORS.cardBorder,
                    borderRadius: 2,
                    opacity: connectorOpacity,
                    marginLeft: 40 - 1.5, // align with badge center (badge 80px / 2 = 40)
                    alignSelf: "flex-start",
                    marginTop: -4,
                    marginBottom: -4,
                    // shift right to align under badge center
                    transform: `translateX(${
                      // center of item row = left edge + 40px (half of 80px badge)
                      // item row starts at (1920 - 1200) / 2 = 360
                      // badge center = 360 + 40 = 400 from left
                      // but this is relative to the parent (also centered at 360)
                      // so offset = 40 - 1.5 = 38.5
                      0
                    }px)`,
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* ── Bottom summary bar ── */}
      <div
        style={{
          position: "absolute",
          bottom: LAYOUT.padY,
          left: LAYOUT.padX,
          right: LAYOUT.padX,
          height: 80,
          backgroundColor: COLORS.bgDark,
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(frame, [380, 430], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [380, 430], [40, 0], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          })}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: TYPE.body.weight,
            color: COLORS.textLight,
            letterSpacing: TYPE.body.letterSpacing,
          }}
        >
          LOTO는&nbsp;
        </span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: 800,
            color: COLORS.accent,
            letterSpacing: TYPE.body.letterSpacing,
          }}
        >
          작업자의 생명
        </span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.body.size,
            fontWeight: TYPE.body.weight,
            color: COLORS.textLight,
            letterSpacing: TYPE.body.letterSpacing,
          }}
        >
          &nbsp;을 지키는 필수 안전 절차입니다
        </span>
      </div>

      {/* ── Decorative accent dot top-right ── */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.padY + 10,
          right: LAYOUT.padX,
          width: 16,
          height: 16,
          borderRadius: "50%",
          backgroundColor: COLORS.accent,
          opacity: headerProgress,
        }}
      />
    </SceneWrapper>
  );
};
