import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";

const NUMBERS = ["1", "10", "100", "1,000", "10,000"] as const;

export const KeyQuestionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  // Question text (delay 80)
  const questionSpring = spring({
    frame: frame - 80,
    fps,
    config: SPRING.snappy,
  });
  const questionOpacity = Math.max(0, questionSpring);
  const questionY = (1 - Math.max(0, questionSpring)) * 40;

  // Punchline (delay 110)
  const punchSpring = spring({
    frame: frame - 110,
    fps,
    config: SPRING.bouncy,
  });
  const punchOpacity = Math.max(0, punchSpring);
  const punchScale = 0.85 + Math.max(0, punchSpring) * 0.15;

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
        gap: 56,
      }}
    >
      {/* Number row with arrows */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 24,
        }}
      >
        {NUMBERS.map((num, i) => {
          const numDelay = i * 20;
          const numSpring = spring({
            frame: frame - numDelay,
            fps,
            config: SPRING.snappy,
          });
          const numOpacity = Math.max(0, numSpring);
          const numY = (1 - Math.max(0, numSpring)) * 50;

          return (
            <React.Fragment key={num}>
              <div
                style={{
                  fontFamily: font.mono,
                  fontSize: type.subtitle,
                  fontWeight: 700,
                  color: colors.text,
                  opacity: numOpacity,
                  transform: `translateY(${numY}px)`,
                  minWidth: 120,
                  textAlign: "center",
                }}
              >
                {num}
              </div>
              {i < NUMBERS.length - 1 && (
                <div
                  style={{
                    fontFamily: font.pretendard,
                    fontSize: type.subtitle,
                    fontWeight: 400,
                    color: colors.muted,
                    opacity: numOpacity,
                    transform: `translateY(${numY}px)`,
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Question text */}
      <div
        style={{
          opacity: questionOpacity,
          transform: `translateY(${questionY}px)`,
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <SplitTextReveal
          text="이 숫자들을 같은 간격으로 볼 수 있는 도구가 있다면?"
          fontSize={type.body}
          fontWeight={600}
          color={colors.text}
          delay={80}
          align="center"
          theme="dark"
          platform="youtube"
        />
      </div>

      {/* Punchline */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.title,
          fontWeight: 800,
          color: colors.accent,
          opacity: punchOpacity,
          transform: `scale(${punchScale})`,
          textAlign: "center",
        }}
      >
        그게 바로 로그입니다
      </div>
    </AbsoluteFill>
  );
};
