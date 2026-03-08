import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { WHY_LOG } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Top text entrance
  const titleRevealDelay = 0;

  // Middle text (delay 20)
  const middleSpring = spring({
    frame: frame - 20,
    fps,
    config: SPRING.snappy,
  });
  const middleOpacity = Math.max(0, middleSpring);
  const middleY = (1 - Math.max(0, middleSpring)) * 40;

  // Counter: "32배" (delay 40, bouncy scale entrance)
  const counterSpring = spring({
    frame: frame - 40,
    fps,
    config: SPRING.bouncy,
  });
  const counterScale = Math.max(0, counterSpring);
  const counterOpacity = Math.min(1, counterScale * 2);

  // Bottom punch (delay 60)
  const punchSpring = spring({
    frame: frame - 60,
    fps,
    config: SPRING.snappy,
  });
  const punchOpacity = Math.max(0, punchSpring);
  const punchY = (1 - Math.max(0, punchSpring)) * 40;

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
        gap: 32,
      }}
    >
      {/* Top: 지진 규모 타이틀 */}
      <SplitTextReveal
        text={`지진 규모 ${WHY_LOG.hookQuake1}과 ${WHY_LOG.hookQuake2}`}
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        delay={titleRevealDelay}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Middle: 차이가 얼마일까? */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.subtitle,
          fontWeight: 600,
          color: colors.muted,
          opacity: middleOpacity,
          transform: `translateY(${middleY}px)`,
        }}
      >
        차이가 얼마일까?
      </div>

      {/* Counter: 32배 */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.hero,
          fontWeight: 900,
          color: colors.accent,
          opacity: counterOpacity,
          transform: `scale(${counterScale})`,
          lineHeight: 1,
        }}
      >
        {WHY_LOG.hookMultiplier}배
      </div>

      {/* Bottom punch: 2배? 아닙니다. */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.subtitle,
          fontWeight: 700,
          color: colors.text,
          opacity: punchOpacity,
          transform: `translateY(${punchY}px)`,
        }}
      >
        {WHY_LOG.hookPunch}
      </div>
    </AbsoluteFill>
  );
};
