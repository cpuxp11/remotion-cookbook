// ============================================================
// Scene 3: UBOverviewScene (750f / 25s)
// 4그룹 개요 + 상벌 운영 방침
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
  FadeInText,
  YellowHighlight,
} from "../../LotoSafety/components";
import {
  COLORS,
  TYPE,
  LAYOUT,
  SPRING,
  FONT_FAMILY,
} from "../data";

// ============================================================
// Layout constants (1920x1080 absolute positioning)
// ============================================================
const TITLE_X = LAYOUT.padX;
const TITLE_Y = 80;
const CARD_START_Y = 240;
const CARD_GAP_X = 40;
const CARD_GAP_Y = 40;
const CARD_W = (LAYOUT.width - LAYOUT.padX * 2 - CARD_GAP_X) / 2;
const CARD_H = 180;
const PANEL_Y = 700;

// ============================================================
// 4 Group Card data
// ============================================================
interface GroupCard {
  letter: string;
  title: string;
  numbers: string;
  col: number; // 0=left, 1=right
  row: number; // 0=top, 1=bottom
  delay: number;
}

const GROUP_CARDS: GroupCard[] = [
  { letter: "A", title: "작업 절차", numbers: "①②③", col: 0, row: 0, delay: 60 },
  { letter: "B", title: "보호 장비", numbers: "④⑤⑥", col: 1, row: 0, delay: 120 },
  { letter: "C", title: "위험 작업", numbers: "⑦⑧⑨", col: 0, row: 1, delay: 180 },
  { letter: "D", title: "특수 작업", numbers: "⑩⑪⑫", col: 1, row: 1, delay: 240 },
];

// ============================================================
// Main Scene Component
// ============================================================
export const UBOverviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance (0~60f)
  const titleProgress = Math.min(
    1,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.smooth,
    })
  );
  const titleTranslateY = (1 - titleProgress) * 40;

  // Bottom panel entrance (400~750f)
  const panelDelay = 400;
  const panelSlideY = interpolate(
    Math.max(0, frame - panelDelay),
    [0, 60],
    [200, 0],
    { extrapolateRight: "clamp" }
  );
  const panelOpacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frame - panelDelay),
      fps,
      config: SPRING.smooth,
    })
  );

  return (
    <SceneWrapper bg={COLORS.bg}>
      {/* Title */}
      <div
        style={{
          position: "absolute",
          left: TITLE_X,
          top: TITLE_Y,
          opacity: titleProgress,
          transform: `translateY(${titleTranslateY}px)`,
        }}
      >
        <h1
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.text,
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          4개 그룹으로 알아봅시다
        </h1>
      </div>

      {/* 4 Group Cards (2×2 grid — absolute positioned) */}
      {GROUP_CARDS.map((card) => {
        const cardX = LAYOUT.padX + card.col * (CARD_W + CARD_GAP_X);
        const cardY = CARD_START_Y + card.row * (CARD_H + CARD_GAP_Y);

        const scaleSpring = spring({
          frame: Math.max(0, frame - card.delay),
          fps,
          config: SPRING.bouncy,
        });
        const cardScale = Math.max(0, scaleSpring);

        const cardOpacity = Math.min(
          1,
          spring({
            frame: Math.max(0, frame - card.delay),
            fps,
            config: SPRING.smooth,
          })
        );

        return (
          <div
            key={card.letter}
            style={{
              position: "absolute",
              left: cardX,
              top: cardY,
              width: CARD_W,
              height: CARD_H,
              backgroundColor: COLORS.surface,
              borderRadius: 16,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              borderLeft: `4px solid ${COLORS.highlight}`,
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              transformOrigin: "center",
              display: "flex",
              alignItems: "center",
              padding: "0 40px",
              gap: 24,
            }}
          >
            {/* Letter badge */}
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.subtitle.size,
                fontWeight: 700,
                color: COLORS.accent,
                minWidth: 48,
              }}
            >
              {card.letter}.
            </div>
            {/* Title + numbers */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: TYPE.subtitle.size,
                  fontWeight: TYPE.subtitle.weight,
                  color: COLORS.text,
                  marginBottom: 8,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: TYPE.body.size,
                  fontWeight: TYPE.body.weight,
                  color: COLORS.muted,
                }}
              >
                {card.numbers}
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom Panel — 상벌 운영 방침 */}
      {frame >= panelDelay && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            top: PANEL_Y,
            backgroundColor: COLORS.bgDark,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            padding: `48px ${LAYOUT.padX}px 36px`,
            transform: `translateY(${panelSlideY}px)`,
            opacity: panelOpacity,
          }}
        >
          <FadeInText
            delay={panelDelay + 30}
            direction="up"
            distance={20}
            style={{ marginBottom: 24 }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.label.size,
                fontWeight: TYPE.label.weight,
                color: COLORS.highlight,
              }}
            >
              Yellow Card → Safety Academy 입과
            </div>
          </FadeInText>

          <FadeInText
            delay={panelDelay + 60}
            direction="up"
            distance={20}
            style={{ marginBottom: 20 }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.body.size,
                fontWeight: TYPE.body.weight,
                color: COLORS.textLight,
                lineHeight: 1.6,
              }}
            >
              상/하반기 각 1회 운영, 1회 Yellow Card → 입과 대상
            </div>
          </FadeInText>

          <FadeInText
            delay={panelDelay + 90}
            direction="up"
            distance={20}
            style={{ marginBottom: 16 }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.caption.size,
                fontWeight: TYPE.caption.weight,
                color: COLORS.muted,
                lineHeight: 1.5,
              }}
            >
              중대 사안 → 상벌위원회 운영 가능
            </div>
          </FadeInText>

          <FadeInText delay={panelDelay + 120} direction="up" distance={20}>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.caption.size,
                fontWeight: 600,
                color: COLORS.accent,
              }}
            >
              징계보다 교육으로 안전의식 향상
            </div>
          </FadeInText>
        </div>
      )}

      {/* Grain Overlay */}
      <GrainOverlay opacity={0.1} />
    </SceneWrapper>
  );
};
