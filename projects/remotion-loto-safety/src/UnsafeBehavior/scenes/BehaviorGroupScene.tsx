// ============================================================
// BehaviorGroupScene — Reusable Component for Groups A-D
// Each group = 1800f (60s). 90f header + 3 items × 570f each.
// ============================================================
import React from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import {
  SceneWrapper,
  GrainOverlay,
  YellowHighlight,
  Stamp,
} from "../../LotoSafety/components";
import {
  COLORS,
  TYPE,
  LAYOUT,
  SPRING,
  FONT_FAMILY,
  BehaviorGroup,
} from "../data";

interface BehaviorGroupSceneProps {
  group: BehaviorGroup;
}

// ============================================================
// Timing Constants
// ============================================================
const HEADER_PHASE = 90; // 0~90f: group header entrance
const ITEM_DURATION = 570; // each item: 570f (1800 - 90 = 1710 / 3 = 570)

// Within each 570f item:
const ITEM_BADGE_END = 40; // 0~40: badge + title spring in
const ITEM_DEF_START = 40; // 40~120: definition card fade in
const ITEM_DEF_END = 120;
const ITEM_RISK_START = 120; // 120~350: risk items stagger
const ITEM_STAMP_START = 350; // 350~430: stamp appears
const ITEM_FADE_OUT_START = 510; // 510~570: fade out

// Layout constants (1920×1080 absolute positioning)
const HEADER_X = LAYOUT.padX;
const HEADER_Y = 80;
const CONTENT_TOP = 260;
const CONTENT_LEFT = LAYOUT.padX;
const CONTENT_RIGHT = LAYOUT.width - LAYOUT.padX;
const CONTENT_WIDTH = CONTENT_RIGHT - CONTENT_LEFT;
const DEF_CARD_TOP = 370;
const DEF_CARD_HEIGHT = 260;
const RISK_TOP = DEF_CARD_TOP + DEF_CARD_HEIGHT + 40;
const RISK_STAGGER = 50;

// ============================================================
// BehaviorGroupScene Component
// ============================================================
export const BehaviorGroupScene: React.FC<BehaviorGroupSceneProps> = ({
  group,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Group Header (always visible after entrance) ────────────
  const headerProgress = Math.min(
    1,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.smooth,
    })
  );
  const headerTranslateY = (1 - headerProgress) * 30;

  // ── Current item calculation ────────────────────────────────
  const itemPhaseFrame = frame - HEADER_PHASE;
  const currentItemIdx =
    itemPhaseFrame < 0 ? -1 : Math.min(2, Math.floor(itemPhaseFrame / ITEM_DURATION));
  const frameInItem =
    itemPhaseFrame < 0 ? -1 : itemPhaseFrame - currentItemIdx * ITEM_DURATION;

  return (
    <SceneWrapper bg={COLORS.bg}>
      {/* ── Group Header (persists entire scene) ── */}
      <div
        style={{
          position: "absolute",
          left: HEADER_X,
          top: HEADER_Y,
          right: LAYOUT.padX,
          opacity: headerProgress,
          transform: `translateY(${headerTranslateY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.text,
            marginBottom: 12,
            letterSpacing: "-0.5px",
          }}
        >
          <YellowHighlight delay={0}>{group.label}</YellowHighlight>
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.caption.size,
            fontWeight: TYPE.caption.weight,
            color: COLORS.muted,
            lineHeight: 1.4,
          }}
        >
          {group.subtitle}
        </div>
      </div>

      {/* ── Active Item (only render current) ── */}
      {currentItemIdx >= 0 && currentItemIdx < group.items.length && (
        <ItemRenderer
          item={group.items[currentItemIdx]}
          frameInItem={frameInItem}
          fps={fps}
        />
      )}

      {/* ── Grain Overlay ── */}
      <GrainOverlay opacity={0.12} />
    </SceneWrapper>
  );
};

// ============================================================
// ItemRenderer — renders ONE active item at a time
// ============================================================
interface ItemRendererProps {
  item: { number: number; title: string; definition: string; risks: string[]; icon: string };
  frameInItem: number;
  fps: number;
}

const ItemRenderer: React.FC<ItemRendererProps> = ({
  item,
  frameInItem,
  fps,
}) => {
  // ── Item-level fade out (510~570f) ──────────────────────────
  const itemOpacity =
    frameInItem >= ITEM_FADE_OUT_START
      ? Math.max(0, 1 - (frameInItem - ITEM_FADE_OUT_START) / (ITEM_DURATION - ITEM_FADE_OUT_START))
      : 1;

  // ── Badge + Title (0~40f) ──────────────────────────────────
  const badgeScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frameInItem),
      fps,
      config: SPRING.bouncy,
    })
  );
  const badgeOpacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frameInItem),
      fps,
      config: SPRING.smooth,
    })
  );

  // ── Definition Card (40~120f) ──────────────────────────────
  const defProgress = Math.min(
    1,
    Math.max(0, (frameInItem - ITEM_DEF_START) / (ITEM_DEF_END - ITEM_DEF_START))
  );

  // ── Stamp (350f+) ─────────────────────────────────────────
  const stampVisible = frameInItem >= ITEM_STAMP_START;
  const stampProgress = stampVisible
    ? Math.max(
        0,
        spring({
          frame: Math.max(0, frameInItem - ITEM_STAMP_START),
          fps,
          config: SPRING.bouncy,
        })
      )
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: CONTENT_LEFT,
        top: CONTENT_TOP,
        width: CONTENT_WIDTH,
        bottom: LAYOUT.padY,
        opacity: itemOpacity,
      }}
    >
      {/* Badge + Title Row */}
      <div
        style={{
          display: "flex",
          gap: 24,
          alignItems: "center",
          marginBottom: 32,
          opacity: badgeOpacity,
          transform: `scale(${badgeScale})`,
          transformOrigin: "left center",
        }}
      >
        {/* Number Badge */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            backgroundColor: COLORS.highlight,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.subtitle.size,
            fontWeight: 700,
            color: COLORS.bgDark,
          }}
        >
          {item.number}
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.subtitle.size,
            fontWeight: TYPE.subtitle.weight,
            color: COLORS.text,
            lineHeight: 1.4,
          }}
        >
          {item.title}
        </div>
      </div>

      {/* Definition Card */}
      <div
        style={{
          position: "relative",
          backgroundColor: COLORS.cardBg,
          borderRadius: 20,
          padding: "36px 40px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          opacity: defProgress,
          height: DEF_CARD_HEIGHT,
          display: "flex",
          alignItems: "center",
          gap: 32,
        }}
      >
        {/* Icon Circle */}
        <div
          style={{
            fontSize: 56,
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "#f5f0e8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {item.icon}
        </div>

        {/* Definition Text */}
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.body.size,
              fontWeight: TYPE.body.weight,
              color: COLORS.text,
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {item.definition}
          </p>
        </div>

        {/* Stamp overlay (absolute within card) */}
        {stampVisible && (
          <div
            style={{
              position: "absolute",
              top: -16,
              right: -16,
            }}
          >
            <Stamp delay={0} rotation={-25}>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 72,
                  fontWeight: 700,
                  color: COLORS.danger,
                  opacity: Math.min(1, stampProgress),
                  transform: `scale(${stampProgress})`,
                }}
              >
                ✕
              </div>
            </Stamp>
          </div>
        )}
      </div>

      {/* Risk Items (120f+ — persist through stamp) */}
      {frameInItem >= ITEM_RISK_START && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: DEF_CARD_TOP - CONTENT_TOP + DEF_CARD_HEIGHT + 32,
            right: 0,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {item.risks.map((risk, riskIdx) => {
            const riskLocalFrame = frameInItem - ITEM_RISK_START;
            const riskFrame = Math.max(0, riskLocalFrame - riskIdx * RISK_STAGGER);
            const riskProgress = Math.min(
              1,
              spring({
                frame: riskFrame,
                fps,
                config: SPRING.snappy,
              })
            );
            const riskY = (1 - riskProgress) * 30;

            return (
              <div
                key={riskIdx}
                style={{
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  padding: "16px 20px",
                  backgroundColor: "rgba(220, 38, 38, 0.08)",
                  borderRadius: 12,
                  borderLeft: `4px solid ${COLORS.danger}`,
                  opacity: riskProgress,
                  transform: `translateY(${riskY}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: TYPE.caption.size,
                    fontWeight: 700,
                    color: COLORS.danger,
                    marginTop: 2,
                    flexShrink: 0,
                  }}
                >
                  ✕
                </span>
                <p
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: TYPE.caption.size,
                    fontWeight: TYPE.caption.weight,
                    color: COLORS.text,
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {risk}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
