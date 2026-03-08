// Scene 6 — CTA: 수강 유도
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { CTA, INSTRUCTOR } from "../data";

export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Full accent background pulse in
  const bgOpacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });

  // Big headline slam
  const h1Scale = spring({ frame, fps, config: SPRING.bouncy, delay: 5 });
  const h1Opacity = interpolate(frame, [5, 18], [0, 1], { extrapolateRight: "clamp" });

  // Sub headline slide
  const h2Spring = spring({ frame, fps, config: SPRING.snappy, delay: 22 });
  const h2Y = interpolate(h2Spring, [0, 1], [40, 0]);
  const h2Opacity = interpolate(frame, [22, 38], [0, 1], { extrapolateRight: "clamp" });

  // Badge pop
  const badgeScale = spring({ frame, fps, config: SPRING.bouncy, delay: 42 });
  const badgeOpacity = interpolate(frame, [42, 55], [0, 1], { extrapolateRight: "clamp" });

  // CTA button
  const btnScale = spring({ frame, fps, config: SPRING.snappy, delay: 62 });
  const btnOpacity = interpolate(frame, [62, 78], [0, 1], { extrapolateRight: "clamp" });

  // Bullet points stagger
  const bulletDelays = [80, 92, 104] as const;
  const bullets = ["자소서 합격률 3배 UP", "면접 성공률 87%", "포트폴리오 차별화"] as const;

  // Instructor credit
  const creditOpacity = interpolate(frame, [108, 118], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ fontFamily: FONT.family }}>
      {/* Full accent background */}
      <AbsoluteFill
        style={{ background: COLORS.accent, opacity: bgOpacity }}
      />

      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -80,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          pointerEvents: "none",
        }}
      />

      {/* Top stripe — dark */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: COLORS.fg }} />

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
          alignItems: "center",
        }}
      >
        {/* Top label */}
        <div
          style={{
            background: "rgba(255,255,255,0.2)",
            borderRadius: 100,
            paddingLeft: 28,
            paddingRight: 28,
            paddingTop: 12,
            paddingBottom: 12,
            marginBottom: 44,
            opacity: h2Opacity,
          }}
        >
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "0.06em",
            }}
          >
            AI 취업 전략 강의
          </span>
        </div>

        {/* Main headline */}
        <div
          style={{
            fontSize: TYPE.title,
            fontWeight: 900,
            color: COLORS.white,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            textAlign: "center",
            marginBottom: 16,
            transform: `scale(${h1Scale})`,
            opacity: h1Opacity,
          }}
        >
          {CTA.headline}
        </div>

        {/* Sub headline */}
        <div
          style={{
            fontSize: TYPE.subtitle,
            fontWeight: 700,
            color: "rgba(255,255,255,0.9)",
            textAlign: "center",
            marginBottom: 48,
            opacity: h2Opacity,
            transform: `translateY(${h2Y}px)`,
          }}
        >
          {CTA.subline}
        </div>

        {/* Badge */}
        <div
          style={{
            background: COLORS.fg,
            borderRadius: 100,
            paddingLeft: 32,
            paddingRight: 32,
            paddingTop: 16,
            paddingBottom: 16,
            marginBottom: 48,
            transform: `scale(${badgeScale})`,
            opacity: badgeOpacity,
          }}
        >
          <span
            style={{
              fontSize: TYPE.label,
              fontWeight: 700,
              color: COLORS.accent,
              letterSpacing: "0.02em",
            }}
          >
            {CTA.badge}
          </span>
        </div>

        {/* Bullet results */}
        <div
          style={{
            width: "100%",
            marginBottom: 44,
          }}
        >
          {bullets.map((text, i) => {
            const delay = bulletDelays[i];
            const bSpring = spring({ frame, fps, config: SPRING.snappy, delay });
            const bX = interpolate(bSpring, [0, 1], [-50, 0]);
            const bOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 16,
                  opacity: bOpacity,
                  transform: `translateX(${bX}px)`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: COLORS.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontSize: 16, color: COLORS.accent, fontWeight: 900 }}>✓</span>
                </div>
                <span
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 600,
                    color: COLORS.white,
                  }}
                >
                  {text}
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 20,
            paddingLeft: 48,
            paddingRight: 48,
            paddingTop: 28,
            paddingBottom: 28,
            width: "100%",
            textAlign: "center",
            transform: `scale(${btnScale})`,
            opacity: btnOpacity,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontSize: TYPE.subtitle,
              fontWeight: 900,
              color: COLORS.accent,
              letterSpacing: "-0.01em",
            }}
          >
            수강 신청하기 →
          </div>
        </div>

        {/* Instructor credit */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 500,
            color: "rgba(255,255,255,0.75)",
            textAlign: "center",
            opacity: creditOpacity,
          }}
        >
          {CTA.instructor} | {INSTRUCTOR.title}
        </div>
      </div>

      {/* Bottom stripe */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, background: COLORS.fg }} />
    </AbsoluteFill>
  );
};
