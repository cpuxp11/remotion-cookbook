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

  // 눈오지 등장
  const noonojiScale = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  const noonojiY = (1 - Math.max(0, noonojiScale)) * 200;

  // 메인 텍스트 3줄 순차 등장
  const line1 = spring({ frame: frame - 40, fps, config: SPRING.snappy });
  const line2 = spring({ frame: frame - 80, fps, config: SPRING.snappy });
  const line3 = spring({ frame: frame - 140, fps, config: SPRING.snappy });

  // 3번째 줄 강조 스케일
  const line3Scale = spring({
    frame: frame - 160,
    fps,
    config: SPRING.bouncy,
  });

  const idleY = Math.sin(frame * 0.06) * 6;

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
          width: 220,
          height: 220,
          objectFit: "contain",
          transform: `translateY(${noonojiY + idleY}px) scale(${Math.max(0, noonojiScale)})`,
          marginBottom: 36,
          borderRadius: 110,
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))",
        }}
      />

      {/* 1번째 줄 */}
      <div
        style={{
          fontSize: 52,
          fontWeight: 900,
          color: "#1A1A1A",
          textAlign: "center",
          opacity: Math.max(0, line1),
          transform: `translateY(${(1 - Math.max(0, line1)) * 30}px)`,
          lineHeight: 1.5,
        }}
      >
        포트폴리오 때문에 밤새본 적 있지 않나요?
      </div>

      {/* 2번째 줄 */}
      <div
        style={{
          fontSize: 38,
          fontWeight: 500,
          color: "rgba(0,0,0,0.45)",
          textAlign: "center",
          opacity: Math.max(0, line2),
          transform: `translateY(${(1 - Math.max(0, line2)) * 20}px)`,
          marginTop: 16,
        }}
      >
        뭘 써야 할지 모르겠고, 디자인은 더 막막하고...
      </div>

      {/* 3번째 줄 (강조) */}
      <div
        style={{
          fontSize: 46,
          fontWeight: 800,
          color: "#FF6B35",
          textAlign: "center",
          opacity: Math.max(0, line3),
          transform: `translateY(${(1 - Math.max(0, line3)) * 20}px) scale(${0.95 + Math.max(0, line3Scale) * 0.05})`,
          marginTop: 28,
        }}
      >
        근데 이걸 AI로 하루 만에 끝낼 수 있다면?
      </div>
    </AbsoluteFill>
  );
};
