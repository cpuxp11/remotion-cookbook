// Scene 3 — 면접: AI 면접 준비 3가지 TIP
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { INTERVIEW_TIPS } from "../data";

export const Scene3Interview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleSpring = spring({ frame, fps, config: SPRING.snappy, delay: 0 });
  const titleY = interpolate(titleSpring, [0, 1], [60, 0]);
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  const pillScale = spring({ frame, fps, config: SPRING.bouncy, delay: 8 });

  const cardDelays = [30, 55, 80] as const;

  return (
    <AbsoluteFill style={{ background: COLORS.fg, fontFamily: FONT.family }}>
      {/* Top accent stripe */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: COLORS.accent }} />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Section label */}
        <div
          style={{
            display: "inline-flex",
            transform: `scale(${pillScale})`,
            transformOrigin: "left center",
            marginBottom: 28,
            width: "fit-content",
          }}
        >
          <span
            style={{
              background: COLORS.accent,
              color: COLORS.white,
              fontSize: TYPE.caption,
              fontWeight: 700,
              borderRadius: 6,
              paddingLeft: 20,
              paddingRight: 20,
              paddingTop: 8,
              paddingBottom: 8,
              letterSpacing: "0.04em",
            }}
          >
            PART 02
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: TYPE.title,
            fontWeight: 900,
            color: COLORS.white,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: 12,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          AI 면접 준비
          <br />
          <span style={{ color: COLORS.accent }}>3가지 전략</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 500,
            color: COLORS.mutedLight,
            marginBottom: 56,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          면접관보다 나를 더 잘 아는 AI
        </div>

        {/* Tip Cards */}
        {INTERVIEW_TIPS.map((tip, i) => {
          const delay = cardDelays[i];
          const cardSpring = spring({ frame, fps, config: SPRING.snappy, delay });
          const cardY = interpolate(cardSpring, [0, 1], [60, 0]);
          const cardOpacity = interpolate(frame, [delay, delay + 18], [0, 1], { extrapolateRight: "clamp" });

          return (
            <div
              key={tip.label}
              style={{
                background: i === 0 ? COLORS.accent : "rgba(255,255,255,0.07)",
                borderRadius: 20,
                padding: "28px 32px",
                marginBottom: 20,
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
                border: i !== 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  fontSize: 48,
                  lineHeight: 1,
                  flexShrink: 0,
                  width: 64,
                  textAlign: "center",
                }}
              >
                {tip.icon}
              </div>

              {/* Text */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 700,
                    color: COLORS.white,
                    lineHeight: 1.2,
                    marginBottom: 6,
                  }}
                >
                  {tip.label}
                </div>
                <div
                  style={{
                    fontSize: TYPE.label,
                    fontWeight: 500,
                    color: i === 0 ? "rgba(255,255,255,0.85)" : COLORS.mutedLight,
                    lineHeight: 1.35,
                  }}
                >
                  {tip.desc}
                </div>
              </div>
            </div>
          );
        })}

        {/* Bottom stat */}
        {(() => {
          const statOpacity = interpolate(frame, [105, 125], [0, 1], { extrapolateRight: "clamp" });
          const statSpring = spring({ frame, fps, config: SPRING.smooth, delay: 105 });
          const statX = interpolate(statSpring, [0, 1], [40, 0]);
          return (
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: statOpacity,
                transform: `translateX(${statX}px)`,
              }}
            >
              <div
                style={{
                  fontSize: TYPE.hero,
                  fontWeight: 900,
                  color: COLORS.accent,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                87%
              </div>
              <div
                style={{
                  fontSize: TYPE.label,
                  fontWeight: 500,
                  color: COLORS.mutedLight,
                  lineHeight: 1.4,
                }}
              >
                AI 면접 준비 수강생
                <br />최종 합격률
              </div>
            </div>
          );
        })()}
      </div>

      {/* Bottom accent stripe */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, background: COLORS.accent }} />
    </AbsoluteFill>
  );
};
