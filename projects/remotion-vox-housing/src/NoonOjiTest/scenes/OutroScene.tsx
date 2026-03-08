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

  // 눈오지 큰 등장
  const noonojiScale = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });

  // 메인 텍스트
  const textAppear = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });

  // 서브 텍스트
  const subAppear = spring({
    frame: frame - 50,
    fps,
    config: SPRING.snappy,
  });

  // idle 흔들림
  const idleY = Math.sin(frame * 0.06) * 8;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: FONT.pretendard,
      }}
    >
      {/* 눈오지 */}
      <Img
        src={staticFile(ASSETS.noonoji)}
        style={{
          width: 320,
          height: 320,
          objectFit: "contain",
          borderRadius: 160,
          transform: `scale(${Math.max(0, noonojiScale)}) translateY(${idleY}px)`,
          marginBottom: 40,
          filter: "drop-shadow(0 6px 20px rgba(0,0,0,0.4))",
        }}
      />

      {/* 메인 메시지 */}
      <div
        style={{
          fontSize: 56,
          fontWeight: 900,
          color: "#1A1A1A",
          textAlign: "center",
          opacity: Math.max(0, textAppear),
          transform: `translateY(${(1 - Math.max(0, textAppear)) * 30}px)`,
          lineHeight: 1.4,
        }}
      >
        AI는 도구일 뿐,
        <br />
        <span style={{ color: "#FF6B35" }}>당신의 이야기</span>가 합격을
        만듭니다
      </div>

      {/* 채널 유도 */}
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
