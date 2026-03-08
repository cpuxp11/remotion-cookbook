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

// 형광펜 마커 효과 컴포넌트
const HighlightMarker: React.FC<{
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
  const widthPct = interpolate(Math.max(0, progress), [0, 1], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <span style={{ position: "relative", display: "inline" }}>
      {/* 형광펜 배경 */}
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
          clipPath: `inset(0 ${100 - widthPct}% 0 0)`,
          transform: "rotate(-0.5deg)",
        }}
      />
      {/* 텍스트 */}
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

interface TextSceneProps {
  step?: number;
  title: string;
  bullets: string[];
  highlight?: string;
}

export const TextScene: React.FC<TextSceneProps> = ({
  step,
  title,
  bullets,
  highlight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelAppear = spring({
    frame: frame - 5,
    fps,
    config: SPRING.snappy,
  });

  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  const noonojiAppear = spring({
    frame: frame - 25,
    fps,
    config: SPRING.bouncy,
  });

  const idleY = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* 상단: STEP 라벨 + 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 160,
          right: 400,
        }}
      >
        {step && (
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#FF6B35",
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              opacity: Math.max(0, labelAppear),
              marginBottom: 12,
            }}
          >
            STEP {step}
          </div>
        )}
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: "#1A1A1A",
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
          }}
        >
          {title}
        </div>
      </div>

      {/* 중앙: 불릿 포인트 카드 */}
      <div
        style={{
          position: "absolute",
          top: 260,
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
          }}
        >
          {bullets.map((bullet, i) => {
            const bulletAppear = spring({
              frame: frame - 40 - i * 12,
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
                  opacity: Math.max(0, bulletAppear),
                  transform: `translateX(${(1 - Math.max(0, bulletAppear)) * 40}px)`,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                }}
              >
                <span style={{ color: "#FF6B35", flexShrink: 0 }}>●</span>
                <span>{bullet}</span>
              </div>
            );
          })}

          {highlight && (() => {
            const hlDelay = 40 + bullets.length * 12 + 10;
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
                <HighlightMarker
                  frame={frame}
                  delay={hlDelay + 8}
                  fps={fps}
                  color="#FFE234"
                >
                  {highlight}
                </HighlightMarker>
              </div>
            );
          })()}
        </div>
      </div>

      {/* 눈오지 오른쪽 */}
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
