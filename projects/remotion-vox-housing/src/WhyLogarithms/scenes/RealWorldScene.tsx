import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { WHY_LOG } from "../data";

export const RealWorldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  const DELAY = 40;
  const STAGGER = 40;

  const innerWidth = layout.width - layout.padX * 2;
  const cardWidth = (innerWidth - 64) / 3; // 64 = 2 gaps * 32

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        paddingTop: layout.padY,
        paddingBottom: layout.padY,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 56,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="실생활 속 로그"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        delay={0}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Cards row */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 32,
          justifyContent: "center",
        }}
      >
        {WHY_LOG.cards.map((card, i) => {
          const cardSpring = spring({
            frame: frame - DELAY - i * STAGGER,
            fps,
            config: SPRING.snappy,
          });
          const cardOpacity = Math.max(0, cardSpring);
          const cardY = (1 - Math.max(0, cardSpring)) * 50;

          return (
            <div
              key={card.title}
              style={{
                width: cardWidth,
                backgroundColor: colors.surface,
                borderRadius: 20,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
              }}
            >
              {/* Emoji + Title */}
              <div
                style={{
                  fontFamily: font.pretendard,
                  fontSize: type.subtitle,
                  fontWeight: 700,
                  color: colors.text,
                }}
              >
                {card.emoji} {card.title}
              </div>

              {/* Description */}
              <div
                style={{
                  fontFamily: font.pretendard,
                  fontSize: type.body,
                  fontWeight: 500,
                  color: colors.muted,
                }}
              >
                {card.desc}
              </div>

              {/* Highlight */}
              <div
                style={{
                  fontFamily: font.pretendard,
                  fontSize: type.subtitle,
                  fontWeight: 800,
                  color: colors.accent,
                }}
              >
                {card.highlight}
              </div>

              {/* Detail */}
              <div
                style={{
                  fontFamily: font.pretendard,
                  fontSize: type.caption,
                  fontWeight: 500,
                  color: colors.sub,
                }}
              >
                {card.detail}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
