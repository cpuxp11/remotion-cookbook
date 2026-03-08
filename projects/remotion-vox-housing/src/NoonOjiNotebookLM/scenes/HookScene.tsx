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

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const noonojiScale = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  const noonojiY = (1 - Math.max(0, noonojiScale)) * 200;

  const titleAppear = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });

  const subAppear = spring({
    frame: frame - 60,
    fps,
    config: SPRING.snappy,
  });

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
          width: 240,
          height: 240,
          objectFit: "contain",
          transform: `translateY(${noonojiY}px) scale(${Math.max(0, noonojiScale)})`,
          marginBottom: 30,
          borderRadius: 120,
        }}
      />

      <div
        style={{
          fontSize: 56,
          fontWeight: 900,
          color: "#1A1A1A",
          textAlign: "center",
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - Math.max(0, titleAppear)) * 30}px)`,
          lineHeight: 1.5,
          padding: "0 200px",
        }}
      >
        자소서 쓰려고 자료 찾다가
        <br />
        파일 난장판 된 적 있지 않나요?
      </div>

      <div
        style={{
          fontSize: 36,
          fontWeight: 500,
          color: "rgba(0,0,0,0.4)",
          textAlign: "center",
          opacity: Math.max(0, subAppear),
          transform: `translateY(${(1 - Math.max(0, subAppear)) * 20}px)`,
          marginTop: 24,
        }}
      >
        PDF, 뉴스, 유튜브... 정리가 안 되죠
      </div>
    </AbsoluteFill>
  );
};
