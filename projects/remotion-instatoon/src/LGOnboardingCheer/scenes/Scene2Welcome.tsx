// Scene 2 — Welcome: "새로운 시작을 축하합니다" stagger 텍스트
// VOX 다크: 각 줄이 stagger로 slide-up, accent 하이라이트
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { WELCOME_LINES, WELCOME_SUB } from "../data";

export const Scene2Welcome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 각 줄 stagger 등장
  const lineDelays = [0, 16] as const;

  // 서브 텍스트
  const subProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 44 })
  );
  const subY = interpolate(subProgress, [0, 1], [20, 0]);
  const subOpacity = interpolate(frame, [44, 58], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 왼쪽 accent 세로 바 reveal
  const barProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 0 })
  );
  const barHeight = interpolate(barProgress, [0, 1], [0, 180]);

  // gold 밑줄 바 reveal
  const underlineProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 36 })
  );
  const underlineWidth = interpolate(underlineProgress, [0, 1], [0, 560]);

  return (
    <AbsoluteFill
      style={{ background: COLORS.bg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* 배경 노이즈 */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.04,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="noise-s2">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s2)" />
      </svg>

      {/* 비네팅 */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 메인 콘텐츠 */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* accent 세로 바 + 텍스트 행 */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 28, marginBottom: 48 }}>
          {/* 왼쪽 LG 레드 세로 바 */}
          <div
            style={{
              width: 8,
              height: barHeight,
              background: COLORS.accent,
              borderRadius: 4,
              flexShrink: 0,
              marginTop: 8,
            }}
          />

          {/* 텍스트 블록 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {WELCOME_LINES.map((line, i) => {
              const delay = lineDelays[i];
              const lineProgress = Math.max(
                0,
                spring({ frame, fps, config: SPRING.snappy, delay })
              );
              const lineY = interpolate(lineProgress, [0, 1], [50, 0]);
              const lineOpacity = interpolate(frame, [delay, delay + 14], [0, 1], {
                extrapolateRight: "clamp",
              });

              // 두 번째 줄("축하합니다")은 gold accent 색상
              const isEmphasized = i === 1;

              return (
                <div
                  key={line}
                  style={{
                    opacity: lineOpacity,
                    transform: `translateY(${lineY}px)`,
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPE.title,
                      fontWeight: 900,
                      color: isEmphasized ? COLORS.accentGold : COLORS.fg,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                    }}
                  >
                    {line}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* gold 밑줄 */}
        <div
          style={{
            height: 5,
            width: underlineWidth,
            background: COLORS.accentGold,
            borderRadius: 3,
            marginBottom: 40,
            marginLeft: 36,
          }}
        />

        {/* 서브 텍스트 */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            marginLeft: 36,
          }}
        >
          <span
            style={{
              fontSize: TYPE.body,
              fontWeight: 500,
              color: COLORS.muted,
              letterSpacing: "0.01em",
              lineHeight: 1.5,
            }}
          >
            {WELCOME_SUB}
          </span>
        </div>
      </div>

      {/* 상단 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: COLORS.accent,
        }}
      />
    </AbsoluteFill>
  );
};
