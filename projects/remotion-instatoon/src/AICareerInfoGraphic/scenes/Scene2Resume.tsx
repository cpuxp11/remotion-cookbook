// Scene 2 — 자소서: AI로 자소서 쓰는 3단계
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { RESUME_TIPS } from "../data";

export const Scene2Resume: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance
  const titleY = spring({ frame, fps, config: SPRING.snappy, delay: 0 });
  const titleTranslate = interpolate(titleY, [0, 1], [50, 0]);
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  // Accent pill
  const pillScale = spring({ frame, fps, config: SPRING.bouncy, delay: 10 });

  // Step cards stagger
  const stepDelays = [25, 45, 65] as const;

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: FONT.family }}>
      {/* Top accent stripe */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: COLORS.accent }} />

      {/* Content area */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
          gap: 0,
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
              background: COLORS.fg,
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
            PART 01
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: TYPE.title,
            fontWeight: 900,
            color: COLORS.fg,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: 12,
            opacity: titleOpacity,
            transform: `translateY(${titleTranslate}px)`,
          }}
        >
          AI로 자소서를
          <br />
          <span style={{ color: COLORS.accent }}>3단계</span>로 완성
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 500,
            color: COLORS.muted,
            marginBottom: 60,
            opacity: titleOpacity,
            transform: `translateY(${titleTranslate}px)`,
          }}
        >
          막막했던 자소서, 이제 AI가 해결
        </div>

        {/* Step Cards */}
        {RESUME_TIPS.map((tip, i) => {
          const delay = stepDelays[i];
          const cardSpring = spring({ frame, fps, config: SPRING.snappy, delay });
          const cardX = interpolate(cardSpring, [0, 1], [-80, 0]);
          const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateRight: "clamp" });

          return (
            <div
              key={tip.step}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                marginBottom: 28,
                opacity: cardOpacity,
                transform: `translateX(${cardX}px)`,
              }}
            >
              {/* Step number badge */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: i === 0 ? COLORS.accent : COLORS.surface,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: TYPE.label,
                    fontWeight: 900,
                    color: i === 0 ? COLORS.white : COLORS.fg,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {tip.step}
                </span>
              </div>

              {/* Text block */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 700,
                    color: COLORS.fg,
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
                    color: COLORS.muted,
                    lineHeight: 1.3,
                  }}
                >
                  {tip.desc}
                </div>
              </div>

              {/* Connector dot */}
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: i === 0 ? COLORS.accent : COLORS.mutedLight,
                  flexShrink: 0,
                }}
              />
            </div>
          );
        })}

        {/* Bottom highlight box */}
        {(() => {
          const boxOpacity = interpolate(frame, [90, 110], [0, 1], { extrapolateRight: "clamp" });
          const boxScale = spring({ frame, fps, config: SPRING.snappy, delay: 90 });
          return (
            <div
              style={{
                marginTop: 16,
                background: COLORS.accentLight,
                borderLeft: `6px solid ${COLORS.accent}`,
                borderRadius: 12,
                padding: "24px 28px",
                opacity: boxOpacity,
                transform: `scale(${boxScale})`,
                transformOrigin: "left center",
              }}
            >
              <div
                style={{
                  fontSize: TYPE.label,
                  fontWeight: 700,
                  color: COLORS.accent,
                  lineHeight: 1.4,
                }}
              >
                합격률 3배 UP
              </div>
              <div
                style={{
                  fontSize: TYPE.label,
                  fontWeight: 500,
                  color: COLORS.fg,
                  lineHeight: 1.4,
                  marginTop: 4,
                }}
              >
                AI 자소서 활용 수강생 평균 결과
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
