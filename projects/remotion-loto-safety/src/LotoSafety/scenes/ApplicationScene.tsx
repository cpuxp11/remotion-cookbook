// ============================================================
// Scene 9: LOTO가 필요한 작업 (600 frames / 20s)
// ============================================================
import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY } from "../data";
import {
  SceneWrapper,
  LightningIcon,
  GearIcon,
  GrainOverlay,
  IconBadge,
} from "../components";

// --- Gas/Wind SVG Icon (no GasIcon in components) ---
const WindIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = COLORS.text,
}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <path
      d="M5 15 Q15 10 25 15 T35 15"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M5 22 Q15 17 25 22 T35 22"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M5 29 Q15 24 25 29 T35 29"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// --- Card data ---
const CARDS = [
  {
    id: "electricity",
    title: "전기",
    items: ["스위치류", "전원 차단", "스위치 잠금"],
    startFrame: 90,
  },
  {
    id: "gas",
    title: "가스",
    items: ["밸브류", "밸브 잠금", "유체 차단"],
    startFrame: 240,
  },
  {
    id: "machine",
    title: "기계",
    items: ["전원부", "기동장치", "전원 차단"],
    startFrame: 390,
  },
] as const;

// --- Single animated card ---
interface CardProps {
  title: string;
  items: readonly string[];
  startFrame: number;
  frame: number;
  fps: number;
  icon: React.ReactNode;
  borderProgress: number;
}

const LotoCard: React.FC<CardProps> = ({
  title,
  items,
  startFrame,
  frame,
  fps,
  icon,
  borderProgress,
}) => {
  // Card slides up from below with snappy spring
  const cardProgress = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - startFrame),
      fps,
      config: SPRING.snappy,
    })
  );
  const cardTranslateY = interpolate(cardProgress, [0, 1], [120, 0]);
  const cardOpacity = interpolate(cardProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Sub-items stagger in after card
  const itemDelays = [30, 50, 70];

  const borderColor = `rgba(255, 235, 0, ${borderProgress})`;
  const baseBorderColor = COLORS.cardBorder;

  return (
    <div
      style={{
        width: 420,
        height: 500,
        backgroundColor: COLORS.surface,
        borderRadius: 20,
        boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
        padding: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0,
        transform: `translateY(${cardTranslateY}px)`,
        opacity: cardOpacity,
        border: borderProgress > 0.01
          ? `3px solid ${borderColor}`
          : `3px solid ${baseBorderColor}`,
        boxSizing: "border-box",
      }}
    >
      {/* Icon badge */}
      <div style={{ marginBottom: 28 }}>{icon}</div>

      {/* Card title */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: TYPE.subtitle.size,
          fontWeight: TYPE.subtitle.weight,
          color: COLORS.text,
          letterSpacing: TYPE.subtitle.letterSpacing,
          lineHeight: TYPE.subtitle.lineHeight,
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        {title}
      </div>

      {/* Divider */}
      <div
        style={{
          width: 60,
          height: 3,
          backgroundColor: COLORS.accent,
          borderRadius: 2,
          marginBottom: 28,
          opacity: cardProgress > 0.5 ? 1 : 0,
        }}
      />

      {/* Sub-items */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          width: "100%",
        }}
      >
        {items.map((item, i) => {
          const itemProgress = Math.max(
            0,
            spring({
              frame: Math.max(0, frame - startFrame - itemDelays[i]),
              fps,
              config: SPRING.smooth,
            })
          );
          return (
            <div
              key={item}
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.body.size,
                fontWeight: TYPE.body.weight,
                color: COLORS.muted,
                letterSpacing: TYPE.body.letterSpacing,
                lineHeight: TYPE.body.lineHeight,
                textAlign: "center",
                opacity: itemProgress,
                transform: `translateY(${(1 - itemProgress) * 20}px)`,
              }}
            >
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================
export const ApplicationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~90f: Header "LOTO 적용 대상" springs in ──────────────────────────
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
  const headerTranslateY = interpolate(headerProgress, [0, 1], [40, 0]);

  // ── 540~600f: Yellow border on all cards simultaneously ─────────────────
  const borderProgress = Math.min(
    1,
    Math.max(
      0,
      spring({
        frame: Math.max(0, frame - 540),
        fps,
        config: SPRING.snappy,
      })
    )
  );

  // ── 540~600f: Label badge above all cards ───────────────────────────────
  const allReadyOpacity = interpolate(
    frame,
    [540, 570],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <SceneWrapper bg={COLORS.bg}>
      {/* ── Background accent strip ── */}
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

      {/* ── Header 0~90f+ ── */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.padY + 20,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: headerOpacity,
          transform: `translateY(${headerTranslateY}px)`,
          zIndex: 2,
        }}
      >
        {/* Label chip */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: COLORS.bgDark,
            color: COLORS.accent,
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.caption.size,
            fontWeight: TYPE.caption.weight,
            letterSpacing: "0.12em",
            padding: "8px 24px",
            borderRadius: 40,
            marginBottom: 20,
            textTransform: "uppercase" as const,
          }}
        >
          Scene 9
        </div>

        {/* Main header */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.text,
            letterSpacing: TYPE.title.letterSpacing,
            lineHeight: TYPE.title.lineHeight,
            textAlign: "center",
          }}
        >
          LOTO 적용 대상
        </div>
      </div>

      {/* ── 3 Cards row ── */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: 60,
          padding: `0 ${LAYOUT.padX}px`,
          zIndex: 2,
        }}
      >
        {/* Card 1: 전기 */}
        <LotoCard
          title={CARDS[0].title}
          items={CARDS[0].items}
          startFrame={CARDS[0].startFrame}
          frame={frame}
          fps={fps}
          borderProgress={borderProgress}
          icon={
            <IconBadge size={88} bg={COLORS.accent} delay={CARDS[0].startFrame + 10}>
              <LightningIcon size={44} color={COLORS.text} />
            </IconBadge>
          }
        />

        {/* Card 2: 가스 */}
        <LotoCard
          title={CARDS[1].title}
          items={CARDS[1].items}
          startFrame={CARDS[1].startFrame}
          frame={frame}
          fps={fps}
          borderProgress={borderProgress}
          icon={
            <IconBadge size={88} bg={COLORS.accent} delay={CARDS[1].startFrame + 10}>
              <WindIcon size={44} color={COLORS.text} />
            </IconBadge>
          }
        />

        {/* Card 3: 기계 */}
        <LotoCard
          title={CARDS[2].title}
          items={CARDS[2].items}
          startFrame={CARDS[2].startFrame}
          frame={frame}
          fps={fps}
          borderProgress={borderProgress}
          icon={
            <IconBadge size={88} bg={COLORS.accent} delay={CARDS[2].startFrame + 10}>
              <GearIcon size={44} color={COLORS.text} />
            </IconBadge>
          }
        />
      </div>

      {/* ── 540~600f: "모든 작업 대상" bottom label ── */}
      {frame >= 540 && (
        <div
          style={{
            position: "absolute",
            bottom: LAYOUT.padY + 10,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: allReadyOpacity,
            zIndex: 3,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              backgroundColor: COLORS.accent,
              color: COLORS.text,
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.label.size,
              fontWeight: TYPE.label.weight,
              letterSpacing: "0.04em",
              padding: "14px 48px",
              borderRadius: 50,
            }}
          >
            ✓ 모든 유지보수 작업 전 LOTO 의무 적용
          </div>
        </div>
      )}

      <GrainOverlay opacity={0.10} />
    </SceneWrapper>
  );
};
