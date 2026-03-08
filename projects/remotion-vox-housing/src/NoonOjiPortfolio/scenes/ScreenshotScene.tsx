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

// STEP 배지 색상
const STEP_COLORS: Record<number, string> = {
  1: "#FF6B35",
  2: "#2563EB",
  3: "#7C3AED",
  4: "#059669",
  5: "#D97706",
};

interface ScreenshotSceneProps {
  step: number;
  title: string;
  image: string;
}

export const ScreenshotScene: React.FC<ScreenshotSceneProps> = ({
  step,
  title,
  image,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepColor = STEP_COLORS[step] || "#FF6B35";

  // STEP 배지 등장
  const badgeAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });
  const titleAppear = spring({ frame: frame - 15, fps, config: SPRING.snappy });

  // 스크린샷 등장 (약간 지연)
  const imgAppear = spring({ frame: frame - 30, fps, config: SPRING.snappy });
  const imgScale = interpolate(Math.max(0, imgAppear), [0, 1], [0.92, 1], {
    extrapolateRight: "clamp",
  });

  // 눈오지
  const noonojiAppear = spring({ frame: frame - 40, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* 상단: STEP + 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 50,
          left: 160,
          right: 160,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            backgroundColor: stepColor,
            color: "#FFFFFF",
            fontSize: 24,
            fontWeight: 800,
            padding: "8px 22px",
            borderRadius: 40,
            letterSpacing: "0.1em",
            opacity: Math.max(0, badgeAppear),
            transform: `scale(${interpolate(Math.max(0, badgeAppear), [0, 1], [0.5, 1], { extrapolateRight: "clamp" })})`,
            flexShrink: 0,
          }}
        >
          STEP {step}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 900,
            color: "#1A1A1A",
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 15}px)`,
          }}
        >
          {title}
        </div>
      </div>

      {/* 스크린샷 */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 160,
          right: 160,
          bottom: 60,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            opacity: Math.max(0, imgAppear),
            transform: `scale(${imgScale})`,
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
            maxWidth: 1400,
            maxHeight: 800,
          }}
        >
          <Img
            src={staticFile(image)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* 눈오지 (우하단 작게) */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          right: 40,
          transform: `translateX(${(1 - Math.max(0, noonojiAppear)) * 100}px) translateY(${idleY}px)`,
          opacity: Math.max(0, noonojiAppear),
        }}
      >
        <Img
          src={staticFile(ASSETS.noonoji)}
          style={{
            width: 120,
            height: 120,
            objectFit: "contain",
            borderRadius: 60,
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.12))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
