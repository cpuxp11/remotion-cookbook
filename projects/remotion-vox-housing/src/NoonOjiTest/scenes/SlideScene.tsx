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

interface SlideSceneProps {
  step: number;
  title: string;
  slideAsset: string;
  noonojiSide: "left" | "right";
}

export const SlideScene: React.FC<SlideSceneProps> = ({
  step,
  title,
  slideAsset,
  noonojiSide,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 스텝 라벨 등장
  const labelAppear = spring({
    frame: frame - 5,
    fps,
    config: SPRING.snappy,
  });

  // 타이틀 등장
  const titleAppear = spring({
    frame: frame - 15,
    fps,
    config: SPRING.snappy,
  });

  // 슬라이드 등장
  const slideAppear = spring({
    frame: frame - 30,
    fps,
    config: SPRING.snappy,
  });
  const slideScale = 0.9 + Math.max(0, slideAppear) * 0.1;

  // 눈오지 등장
  const noonojiAppear = spring({
    frame: frame - 45,
    fps,
    config: SPRING.bouncy,
  });
  const noonojiX =
    noonojiSide === "right"
      ? (1 - Math.max(0, noonojiAppear)) * 200
      : -(1 - Math.max(0, noonojiAppear)) * 200;

  // 눈오지 idle 흔들림
  const idleY = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* 상단: STEP 라벨 + 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 160,
          right: 160,
        }}
      >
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
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: "#1A1A1A",
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
          }}
        >
          {title}
        </div>
      </div>

      {/* 슬라이드 이미지 */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: noonojiSide === "right" ? 120 : 280,
          width: 1100,
          opacity: Math.max(0, slideAppear),
          transform: `scale(${slideScale})`,
        }}
      >
        <Img
          src={staticFile(slideAsset)}
          style={{
            width: "100%",
            borderRadius: 20,
            boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
          }}
        />
      </div>

      {/* 눈오지 캐릭터 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          [noonojiSide]: 80,
          transform: `translateX(${noonojiX}px) translateY(${idleY}px)`,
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
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
