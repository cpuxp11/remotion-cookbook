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
}

export const SlideScene: React.FC<SlideSceneProps> = ({
  step,
  title,
  slideAsset,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const titleAppear = spring({ frame: frame - 15, fps, config: SPRING.snappy });
  const slideAppear = spring({ frame: frame - 30, fps, config: SPRING.snappy });
  const slideScale = 0.9 + Math.max(0, slideAppear) * 0.1;
  const noonojiAppear = spring({ frame: frame - 45, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      <div style={{ position: "absolute", top: 60, left: 160, right: 400 }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#FF6B35",
            letterSpacing: "0.15em",
            opacity: Math.max(0, labelAppear),
            marginBottom: 12,
          }}
        >
          STEP {step}
        </div>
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

      <div
        style={{
          position: "absolute",
          top: 220,
          left: 120,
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
            boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
          }}
        />
      </div>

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
