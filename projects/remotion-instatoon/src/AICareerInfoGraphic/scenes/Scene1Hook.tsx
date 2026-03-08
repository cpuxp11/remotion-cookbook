// Scene 1 — Hook: "AI 시대, 취업 준비의 판이 바뀌었다"
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line 1 slam-in
  const l1Scale = spring({ frame, fps, config: SPRING.bouncy, delay: 0 });
  const l1Opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });

  // Line 2 slam-in
  const l2Scale = spring({ frame, fps, config: SPRING.bouncy, delay: 12 });
  const l2Opacity = interpolate(frame, [12, 20], [0, 1], { extrapolateRight: "clamp" });

  // Accent bar reveal
  const barW = spring({ frame, fps, config: SPRING.snappy, delay: 28 });
  const barWidth = interpolate(barW, [0, 1], [0, 240]);

  // Sub tagline slide up
  const subY = spring({ frame, fps, config: SPRING.smooth, delay: 38 });
  const subTranslate = interpolate(subY, [0, 1], [40, 0]);
  const subOpacity = interpolate(frame, [38, 52], [0, 1], { extrapolateRight: "clamp" });

  // Emoji bounce
  const emojiScale = spring({ frame, fps, config: SPRING.bouncy, delay: 55 });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: FONT.family }}>
      {/* Top accent stripe */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: COLORS.accent,
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* Label chip */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            background: COLORS.accentLight,
            borderRadius: 100,
            paddingLeft: 24,
            paddingRight: 24,
            paddingTop: 10,
            paddingBottom: 10,
            marginBottom: 40,
            width: "fit-content",
            opacity: subOpacity,
            transform: `translateY(${subTranslate}px)`,
          }}
        >
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.accent,
              letterSpacing: "0.06em",
            }}
          >
            AI 취업 전략 강의
          </span>
        </div>

        {/* Line 1 */}
        <div
          style={{
            fontSize: TYPE.hero,
            fontWeight: 900,
            color: COLORS.fg,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            transform: `scale(${l1Scale})`,
            opacity: l1Opacity,
            transformOrigin: "left center",
            marginBottom: 8,
          }}
        >
          AI 시대,
        </div>

        {/* Line 2 */}
        <div
          style={{
            fontSize: TYPE.hero,
            fontWeight: 900,
            color: COLORS.accent,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            transform: `scale(${l2Scale})`,
            opacity: l2Opacity,
            transformOrigin: "left center",
            marginBottom: 32,
          }}
        >
          취업 준비의
          <br />판이 바뀌었다
        </div>

        {/* Accent underline bar */}
        <div
          style={{
            height: 6,
            width: barWidth,
            background: COLORS.fg,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* Sub text */}
        <div
          style={{
            fontSize: TYPE.body,
            fontWeight: 500,
            color: COLORS.muted,
            lineHeight: 1.5,
            opacity: subOpacity,
            transform: `translateY(${subTranslate}px)`,
          }}
        >
          자소서 · 면접 · 포트폴리오
          <br />AI로 완성하는 법
        </div>
      </div>

      {/* Bottom emoji accent */}
      <div
        style={{
          position: "absolute",
          bottom: SAFE.bottom + 60,
          left: SAFE.left,
          fontSize: 80,
          transform: `scale(${emojiScale})`,
          transformOrigin: "left center",
        }}
      >
        🚀
      </div>

      {/* Bottom accent stripe */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: COLORS.accent,
        }}
      />
    </AbsoluteFill>
  );
};
