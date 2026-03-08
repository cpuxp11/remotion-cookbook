// Scene 5 — Outro: "파이팅!" 마무리
// VOX 다크: 글로우 원 + 대형 텍스트 + 행사 정보 + 태그라인
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { OUTRO_WORD, OUTRO_SUB, OUTRO_DATE } from "../data";

export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "파이팅!" 대형 slam
  const wordScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.slam, delay: 0 })
  );
  const wordOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  // accent 밑줄 바 reveal
  const barProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 14 })
  );
  const barWidth = interpolate(barProgress, [0, 1], [0, 520]);

  // 행사 정보 텍스트
  const infoProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 26 })
  );
  const infoY = interpolate(infoProgress, [0, 1], [20, 0]);
  const infoOpacity = interpolate(frame, [26, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 날짜 배지
  const badgeScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 44 })
  );
  const badgeOpacity = interpolate(frame, [44, 56], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 글로우 pulse — Math.sin 기반, 진폭 작게 유지
  const glowPulse = 0.5 + 0.5 * Math.sin((frame / 30) * Math.PI * 0.8);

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
        <filter id="noise-s5">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s5)" />
      </svg>

      {/* LG 레드 방사형 글로우 배경 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, ${COLORS.accent}1A 0%, transparent 65%)`,
          opacity: glowPulse,
          pointerEvents: "none",
        }}
      />

      {/* 비네팅 */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.6) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 글로우 원 (장식) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          border: `2px solid ${COLORS.accent}33`,
          transform: "translate(-50%, -50%)",
          opacity: glowPulse * 0.6,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 900,
          height: 900,
          borderRadius: "50%",
          border: `1px solid ${COLORS.accent}1A`,
          transform: "translate(-50%, -50%)",
          opacity: glowPulse * 0.4,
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
          alignItems: "flex-start",
          zIndex: 5,
        }}
      >
        {/* "파이팅!" 대형 slam */}
        <div
          style={{
            opacity: wordOpacity,
            transform: `scale(${wordScale})`,
            transformOrigin: "left center",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontSize: TYPE.display,
              fontWeight: 900,
              color: COLORS.fg,
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              textShadow: `0 0 80px ${COLORS.accent}88`,
            }}
          >
            {OUTRO_WORD}
          </span>
        </div>

        {/* accent 밑줄 바 */}
        <div
          style={{
            height: 7,
            width: barWidth,
            background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accentGold})`,
            borderRadius: 4,
            marginBottom: 40,
          }}
        />

        {/* 행사 정보 */}
        <div
          style={{
            opacity: infoOpacity,
            transform: `translateY(${infoY}px)`,
            marginBottom: 32,
          }}
        >
          <span
            style={{
              fontSize: TYPE.subtitle,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "-0.01em",
            }}
          >
            {OUTRO_SUB}
          </span>
        </div>

        {/* 날짜 배지 */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: COLORS.surface,
              border: `2px solid ${COLORS.accent}66`,
              borderRadius: 100,
              paddingLeft: 28,
              paddingRight: 28,
              paddingTop: 12,
              paddingBottom: 12,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: COLORS.accentGold,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: TYPE.body,
                fontWeight: 700,
                color: COLORS.muted,
                letterSpacing: "0.04em",
              }}
            >
              {OUTRO_DATE}
            </span>
          </div>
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
          background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accentGold})`,
        }}
      />

      {/* 하단 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: `linear-gradient(90deg, ${COLORS.accentGold}, ${COLORS.accent})`,
        }}
      />
    </AbsoluteFill>
  );
};
