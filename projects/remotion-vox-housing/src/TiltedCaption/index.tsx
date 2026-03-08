import React from "react";
import {
  AbsoluteFill,
  Img,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
  Sequence,
} from "remotion";
import { FONT, SPRING } from "../shared/tokens";

const NOONOJI_IMG = "assets/noonoji-portfolio/noonoji.jpg";

export const TILTED_CAPTION_FRAMES = 90; // 3초 @ 30fps

const CAPTIONS = [
  { text: "코딩 못해도", delay: 5, color: "#FFE234", rotate: -6 },
  { text: "영상 만든다고?", delay: 20, color: "#FF6B35", rotate: 4 },
  { text: "ㅇㅇ 진짜임", delay: 42, color: "#4AC97E", rotate: -3 },
];

export const TiltedCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 배경 그라데이션 회전
  const bgRotate = interpolate(frame, [0, 90], [0, 15]);

  // 눈오지 등장 (bouncy)
  const noonojiProgress = spring({
    frame: frame - 0,
    fps,
    config: SPRING.bouncy,
  });

  // 눈오지 idle 떠다니기
  const idleY = Math.sin(frame * 0.08) * 8;
  const idleRotate = Math.sin(frame * 0.05) * 3;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0D0D0D",
        fontFamily: FONT.pretendard,
        overflow: "hidden",
      }}
    >
      {/* 배경 장식 원들 */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,226,52,0.15) 0%, transparent 70%)",
          top: -100,
          right: -100,
          transform: `rotate(${bgRotate}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)",
          bottom: -50,
          left: -50,
        }}
      />

      {/* 눈오지 캐릭터 */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: "50%",
          transform: `translateX(-50%) translateY(${idleY}px) rotate(${idleRotate}deg) scale(${Math.max(0, noonojiProgress)})`,
        }}
      >
        <Img
          src={staticFile(NOONOJI_IMG)}
          style={{
            width: 280,
            height: 280,
            objectFit: "contain",
            borderRadius: 140,
            border: "4px solid rgba(255,226,52,0.6)",
            filter: "drop-shadow(0 8px 32px rgba(255,226,52,0.3))",
          }}
        />
      </div>

      {/* 기울어진 자막들 — 핵심 이펙트 */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {CAPTIONS.map((cap, i) => {
          // 기울어진 상태에서 스케일업 (scale 0 → 1 + 살짝 overshoot)
          const scaleProgress = spring({
            frame: frame - cap.delay,
            fps,
            config: { damping: 10, stiffness: 150, mass: 0.8 },
          });

          // 등장 후 살짝 흔들리는 느낌
          const wobble =
            frame > cap.delay + 15
              ? Math.sin((frame - cap.delay) * 0.12 + i * 2) * 1.5
              : 0;

          const scale = Math.max(0, scaleProgress);
          const opacity = Math.max(0, scaleProgress);

          return (
            <div
              key={i}
              style={{
                fontSize: i === 2 ? 88 : 72,
                fontWeight: 900,
                color: cap.color,
                textAlign: "center",
                transform: `rotate(${cap.rotate + wobble}deg) scale(${scale})`,
                opacity,
                textShadow: `0 0 40px ${cap.color}66, 0 4px 12px rgba(0,0,0,0.5)`,
                letterSpacing: i === 2 ? 8 : 2,
                WebkitTextStroke: i === 2 ? "2px rgba(255,255,255,0.15)" : "none",
              }}
            >
              {cap.text}
            </div>
          );
        })}
      </div>

      {/* 하단 출처 */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 28,
          fontWeight: 500,
          color: "rgba(255,255,255,0.3)",
          opacity: interpolate(frame, [60, 75], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        @noonoji
      </div>
    </AbsoluteFill>
  );
};
