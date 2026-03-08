import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";

const ITEMS = ["지진 에너지", "소리의 크기", "산성도", "유튜브 조회수"] as const;

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Subtitle (delay 30)
  const subtitleSpring = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });
  const subtitleOpacity = Math.max(0, subtitleSpring);
  const subtitleY = (1 - Math.max(0, subtitleSpring)) * 40;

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
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="우리가 사는 세상은"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        delay={0}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Subtitle */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.subtitle,
          fontWeight: 600,
          color: colors.muted,
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          textAlign: "center",
        }}
      >
        기하급수적으로 커지는 것들로 가득합니다
      </div>

      {/* Items: pill badges appearing with stagger */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: "row",
          gap: 24,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {ITEMS.map((item, i) => {
          const itemDelay = 60 + i * 15;
          const itemSpring = spring({
            frame: frame - itemDelay,
            fps,
            config: SPRING.snappy,
          });
          const itemOpacity = Math.max(0, itemSpring);
          const itemScale = 0.8 + Math.max(0, itemSpring) * 0.2;

          return (
            <div
              key={item}
              style={{
                backgroundColor: colors.surface,
                borderRadius: 999,
                paddingTop: 16,
                paddingBottom: 16,
                paddingLeft: 40,
                paddingRight: 40,
                opacity: itemOpacity,
                transform: `scale(${itemScale})`,
                fontFamily: font.pretendard,
                fontSize: type.body,
                fontWeight: 600,
                color: colors.text,
              }}
            >
              {item}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
