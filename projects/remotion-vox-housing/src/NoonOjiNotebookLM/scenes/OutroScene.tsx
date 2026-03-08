import React from "react";
import {
  AbsoluteFill,
  Img,
  spring,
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

  const textAppear = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });

  const subAppear = spring({
    frame: frame - 50,
    fps,
    config: SPRING.snappy,
  });

  const idleY = Math.sin(frame * 0.06) * 8;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: FONT.pretendard,
      }}
    >
      <Img
        src={staticFile(ASSETS.noonoji)}
        style={{
          width: 280,
          height: 280,
          objectFit: "contain",
          borderRadius: 140,
          transform: `scale(${Math.max(0, noonojiScale)}) translateY(${idleY}px)`,
          marginBottom: 40,
          filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.15))",
        }}
      />

      <div
        style={{
          fontSize: 52,
          fontWeight: 900,
          color: "#1A1A1A",
          textAlign: "center",
          opacity: Math.max(0, textAppear),
          transform: `translateY(${(1 - Math.max(0, textAppear)) * 30}px)`,
          lineHeight: 1.4,
        }}
      >
        <span style={{ color: "#FF6B35" }}>NotebookLM</span>으로
        <br />
        자소서 준비 시간을 절반으로!
      </div>

      <div
        style={{
          fontSize: 32,
          fontWeight: 500,
          color: "rgba(0,0,0,0.4)",
          textAlign: "center",
          opacity: Math.max(0, subAppear),
          marginTop: 40,
        }}
      >
        구독 & 좋아요 부탁드려요 :)
      </div>
    </AbsoluteFill>
  );
};
