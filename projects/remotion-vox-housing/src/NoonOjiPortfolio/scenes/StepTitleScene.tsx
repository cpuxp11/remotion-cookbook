import React from "react";
import {
  AbsoluteFill,
  Img,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import { FONT, SPRING } from "../../shared/tokens";
import { ASSETS } from "../data";

// 형광펜 효과
const Highlight: React.FC<{
  children: React.ReactNode;
  frame: number;
  delay: number;
  fps: number;
  color?: string;
}> = ({ children, frame, delay, fps, color = "#FFE234" }) => {
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 30, stiffness: 60 },
  });
  const w = interpolate(Math.max(0, progress), [0, 1], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <span style={{ position: "relative", display: "inline" }}>
      <span
        style={{
          position: "absolute",
          left: -4,
          right: -4,
          bottom: 2,
          height: "40%",
          backgroundColor: color,
          opacity: 0.45,
          borderRadius: 4,
          clipPath: `inset(0 ${100 - w}% 0 0)`,
          transform: "rotate(-0.5deg)",
        }}
      />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

// STEP 배지 색상
const STEP_COLORS: Record<number, string> = {
  1: "#FF6B35",
  2: "#2563EB",
  3: "#7C3AED",
  4: "#059669",
  5: "#D97706",
};

interface StepTitleSceneProps {
  step: number;
  title: string;
  bullets: string[];
  highlight?: string;
}

export const StepTitleScene: React.FC<StepTitleSceneProps> = ({
  step,
  title,
  bullets,
  highlight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepColor = STEP_COLORS[step] || "#FF6B35";

  // STEP 배지 등장
  const badgeAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });
  const badgeScale = interpolate(Math.max(0, badgeAppear), [0, 1], [0.5, 1], {
    extrapolateRight: "clamp",
  });

  const titleAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });
  const noonojiAppear = spring({ frame: frame - 25, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* STEP 배지 + 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 160,
          right: 400,
        }}
      >
        {/* STEP N 배지 */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: stepColor,
            color: "#FFFFFF",
            fontSize: 28,
            fontWeight: 800,
            padding: "10px 28px",
            borderRadius: 40,
            letterSpacing: "0.1em",
            marginBottom: 20,
            opacity: Math.max(0, badgeAppear),
            transform: `scale(${badgeScale})`,
          }}
        >
          STEP {step}
        </div>

        {/* 타이틀 */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: "#1A1A1A",
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
      </div>

      {/* 불릿 카드 */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 160,
          right: 400,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            padding: "48px 56px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            borderTop: `4px solid ${stepColor}`,
          }}
        >
          {bullets.map((bullet, i) => {
            const a = spring({
              frame: frame - 45 - i * 12,
              fps,
              config: SPRING.snappy,
            });
            return (
              <div
                key={i}
                style={{
                  fontSize: 36,
                  fontWeight: 600,
                  color: "#333",
                  lineHeight: 1.8,
                  opacity: Math.max(0, a),
                  transform: `translateX(${(1 - Math.max(0, a)) * 40}px)`,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                }}
              >
                <span style={{ color: stepColor, flexShrink: 0 }}>●</span>
                <span>{bullet}</span>
              </div>
            );
          })}

          {highlight &&
            (() => {
              const hlDelay = 45 + bullets.length * 12 + 10;
              const hlAppear = spring({
                frame: frame - hlDelay,
                fps,
                config: SPRING.snappy,
              });
              return (
                <div
                  style={{
                    marginTop: 32,
                    padding: "16px 24px",
                    fontSize: 32,
                    fontWeight: 700,
                    color: "#1A1A1A",
                    opacity: Math.max(0, hlAppear),
                    transform: `translateY(${(1 - Math.max(0, hlAppear)) * 15}px)`,
                  }}
                >
                  <Highlight
                    frame={frame}
                    delay={hlDelay + 8}
                    fps={fps}
                    color={stepColor + "55"}
                  >
                    {highlight}
                  </Highlight>
                </div>
              );
            })()}
        </div>
      </div>

      {/* 눈오지 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          right: 80,
          transform: `translateX(${(1 - Math.max(0, noonojiAppear)) * 200}px) translateY(${idleY}px)`,
          opacity: Math.max(0, noonojiAppear),
        }}
      >
        <Img
          src={staticFile(ASSETS.noonoji)}
          style={{
            width: 200,
            height: 200,
            objectFit: "contain",
            borderRadius: 100,
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
