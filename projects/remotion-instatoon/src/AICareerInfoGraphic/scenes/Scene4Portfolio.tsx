// Scene 4 — 포트폴리오: AI 포트폴리오 전략 3가지
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { PORTFOLIO_TIPS } from "../data";

export const Scene4Portfolio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: SPRING.snappy, delay: 0 });
  const titleY = interpolate(titleSpring, [0, 1], [50, 0]);
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  const pillScale = spring({ frame, fps, config: SPRING.bouncy, delay: 8 });

  const itemDelays = [28, 52, 76] as const;

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: FONT.family }}>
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
            PART 03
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
            transform: `translateY(${titleY}px)`,
          }}
        >
          AI 포트폴리오
          <br />
          <span style={{ color: COLORS.accent }}>핵심 전략</span> 3가지
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 500,
            color: COLORS.muted,
            marginBottom: 56,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          경쟁자와 차별화되는 포트폴리오
        </div>

        {/* Items */}
        {PORTFOLIO_TIPS.map((tip, i) => {
          const delay = itemDelays[i];
          const itemSpring = spring({ frame, fps, config: SPRING.snappy, delay });
          const itemX = interpolate(itemSpring, [0, 1], [80, 0]);
          const itemOpacity = interpolate(frame, [delay, delay + 18], [0, 1], { extrapolateRight: "clamp" });

          const isHighlight = i === 0;

          return (
            <div
              key={tip.num}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 24,
                marginBottom: 32,
                opacity: itemOpacity,
                transform: `translateX(${itemX}px)`,
              }}
            >
              {/* Number circle */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: isHighlight ? COLORS.accent : COLORS.surface,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 4,
                }}
              >
                <span
                  style={{
                    fontSize: TYPE.label,
                    fontWeight: 900,
                    color: isHighlight ? COLORS.white : COLORS.fg,
                  }}
                >
                  {tip.num}
                </span>
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 700,
                    color: COLORS.fg,
                    lineHeight: 1.25,
                    marginBottom: 8,
                  }}
                >
                  {tip.label}
                </div>
                <div
                  style={{
                    fontSize: TYPE.label,
                    fontWeight: 500,
                    color: COLORS.muted,
                    lineHeight: 1.4,
                  }}
                >
                  {tip.desc}
                </div>
              </div>
            </div>
          );
        })}

        {/* Decorative grid background element */}
        <div
          style={{
            marginTop: "auto",
            background: COLORS.surface,
            borderRadius: 20,
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: interpolate(frame, [100, 120], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(
              spring({ frame, fps, config: SPRING.smooth, delay: 100 }),
              [0, 1],
              [30, 0]
            )}px)`,
          }}
        >
          <div style={{ fontSize: 48, lineHeight: 1 }}>📁</div>
          <div>
            <div
              style={{
                fontSize: TYPE.body,
                fontWeight: 700,
                color: COLORS.fg,
                lineHeight: 1.2,
                marginBottom: 4,
              }}
            >
              AI가 만드는 맞춤형 포트폴리오
            </div>
            <div
              style={{
                fontSize: TYPE.label,
                fontWeight: 500,
                color: COLORS.muted,
              }}
            >
              기업별 자동 최적화
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent stripe */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, background: COLORS.accent }} />
    </AbsoluteFill>
  );
};
