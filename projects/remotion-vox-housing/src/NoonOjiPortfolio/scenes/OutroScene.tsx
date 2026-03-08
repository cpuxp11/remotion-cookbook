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

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const noonojiScale = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });

  const mainAppear = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });

  const subAppear = spring({
    frame: frame - 60,
    fps,
    config: SPRING.snappy,
  });

  // 배경 그라데이션 강조
  const bgPulse = interpolate(
    Math.sin(frame * 0.04),
    [-1, 1],
    [0.95, 1.05],
  );

  const idleY = Math.sin(frame * 0.06) * 10;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: FONT.pretendard,
      }}
    >
      {/* 배경 장식: 부드러운 원형 그라데이션 */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)",
          transform: `scale(${bgPulse})`,
        }}
      />

      {/* 눈오지 크게 */}
      <Img
        src={staticFile(ASSETS.noonoji)}
        style={{
          width: 300,
          height: 300,
          objectFit: "contain",
          borderRadius: 150,
          transform: `scale(${Math.max(0, noonojiScale)}) translateY(${idleY}px)`,
          marginBottom: 40,
          filter: "drop-shadow(0 6px 20px rgba(0,0,0,0.15))",
        }}
      />

      {/* 메인 메시지 */}
      <div
        style={{
          fontSize: 56,
          fontWeight: 900,
          color: "#1A1A1A",
          textAlign: "center",
          opacity: Math.max(0, mainAppear),
          transform: `translateY(${(1 - Math.max(0, mainAppear)) * 30}px)`,
          lineHeight: 1.4,
        }}
      >
        <span style={{ color: "#FF6B35" }}>AI</span> +{" "}
        <span style={{ color: "#2563EB" }}>경험</span> ={" "}
        <span style={{ color: "#059669" }}>최강 포트폴리오</span>
      </div>

      {/* 서브 */}
      <div
        style={{
          fontSize: 34,
          fontWeight: 500,
          color: "rgba(0,0,0,0.4)",
          textAlign: "center",
          opacity: Math.max(0, subAppear),
          marginTop: 36,
        }}
      >
        도움이 됐다면 구독 & 좋아요 부탁드려요!
      </div>
    </AbsoluteFill>
  );
};
