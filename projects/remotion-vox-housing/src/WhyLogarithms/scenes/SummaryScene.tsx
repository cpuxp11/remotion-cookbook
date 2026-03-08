import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { WHY_LOG } from "../data";

export const SummaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Line 4 fade in (delay 100)
  const line4Spring = spring({
    frame: frame - 100,
    fps,
    config: SPRING.snappy,
  });
  const line4Opacity = Math.max(0, line4Spring);
  const line4Y = (1 - Math.max(0, line4Spring)) * 30;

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
        gap: 40,
      }}
    >
      {/* Line 1 */}
      <SplitTextReveal
        text="로그를 배우는 이유는 하나입니다"
        fontSize={type.subtitle}
        fontWeight={600}
        color={colors.muted}
        delay={0}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Line 2 */}
      <SplitTextReveal
        text={WHY_LOG.summaryLine1}
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        delay={30}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Line 3 */}
      <SplitTextReveal
        text={WHY_LOG.summaryLine2}
        fontSize={type.title}
        fontWeight={800}
        color={colors.accent}
        delay={60}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Line 4 */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.body,
          fontWeight: 500,
          color: colors.muted,
          opacity: line4Opacity,
          transform: `translateY(${line4Y}px)`,
          textAlign: "center",
          whiteSpace: "pre-line",
          lineHeight: 1.6,
        }}
      >
        {"지진학자도, 음향 엔지니어도, 투자자도\n모두 로그로 세상을 읽습니다"}
      </div>
    </AbsoluteFill>
  );
};
