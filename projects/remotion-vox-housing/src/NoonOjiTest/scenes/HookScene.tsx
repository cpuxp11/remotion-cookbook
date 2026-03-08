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

  // 눈오지 바운스 등장
  const noonojiScale = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  const noonojiY = (1 - Math.max(0, noonojiScale)) * 200;

  // 타이틀 등장
  const titleAppear = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });
  const titleOp = Math.max(0, titleAppear);

  // 서브타이틀
  const subAppear = spring({
    frame: frame - 50,
    fps,
    config: SPRING.snappy,
  });
  const subOp = Math.max(0, subAppear);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: FONT.pretendard,
      }}
    >
      {/* 눈오지 캐릭터 */}
      <Img
        src={staticFile(ASSETS.noonoji)}
        style={{
          width: 280,
          height: 280,
          objectFit: "contain",
          transform: `translateY(${noonojiY}px) scale(${Math.max(0, noonojiScale)})`,
          marginBottom: 30,
          borderRadius: 140,
        }}
      />

      {/* 메인 타이틀 */}
      <div
        style={{
          fontSize: 72,
          fontWeight: 900,
          color: "#1A1A1A",
          textAlign: "center",
          opacity: titleOp,
          transform: `translateY(${(1 - titleOp) * 30}px)`,
        }}
      >
        AI로 취업 준비하는 시대
      </div>

      {/* 서브타이틀 */}
      <div
        style={{
          fontSize: 40,
          fontWeight: 500,
          color: "#FF6B35",
          textAlign: "center",
          opacity: subOp,
          transform: `translateY(${(1 - subOp) * 20}px)`,
          marginTop: 20,
        }}
      >
        단 10분이면 충분합니다
      </div>
    </AbsoluteFill>
  );
};
