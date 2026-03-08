// Scene 3 — Together: 키워드 pill (AI, 코딩, 협업, 성장) stagger
// VOX 다크: pill 카드 stagger slide-in + 헤드라인
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { KEYWORD_PILLS, TOGETHER_HEADLINE, TOGETHER_SUB } from "../data";

export const Scene3Together: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 헤드라인 slide up
  const headProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 0 })
  );
  const headY = interpolate(headProgress, [0, 1], [30, 0]);
  const headOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  // accent 바 reveal
  const barProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 8 })
  );
  const barWidth = interpolate(barProgress, [0, 1], [0, 360]);

  // 서브 텍스트
  const subOpacity = interpolate(frame, [68, 80], [0, 1], {
    extrapolateRight: "clamp",
  });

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
        <filter id="noise-s3">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s3)" />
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
          gap: 0,
        }}
      >
        {/* 헤드라인 */}
        <div
          style={{
            opacity: headOpacity,
            transform: `translateY(${headY}px)`,
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontSize: TYPE.title,
              fontWeight: 900,
              color: COLORS.fg,
              letterSpacing: "-0.02em",
            }}
          >
            {TOGETHER_HEADLINE}
          </span>
        </div>

        {/* accent 바 */}
        <div
          style={{
            height: 5,
            width: barWidth,
            background: COLORS.accent,
            borderRadius: 3,
            marginBottom: 52,
          }}
        />

        {/* 키워드 pill 2x2 그리드 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, auto)",
            gap: 24,
            justifyContent: "start",
            marginBottom: 52,
          }}
        >
          {KEYWORD_PILLS.map((pill, i) => {
            const delay = 20 + i * 10;
            const pillProgress = Math.max(
              0,
              spring({ frame, fps, config: SPRING.bouncy, delay })
            );
            const pillScale = pillProgress;
            const pillOpacity = interpolate(frame, [delay, delay + 12], [0, 1], {
              extrapolateRight: "clamp",
            });

            const isRed = pill.color === COLORS.accent;

            return (
              <div
                key={pill.label}
                style={{
                  opacity: pillOpacity,
                  transform: `scale(${pillScale})`,
                  transformOrigin: "left center",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isRed ? COLORS.accent : COLORS.accentGold,
                  borderRadius: 100,
                  paddingLeft: 48,
                  paddingRight: 48,
                  paddingTop: 20,
                  paddingBottom: 20,
                  minWidth: 180,
                }}
              >
                <span
                  style={{
                    fontSize: TYPE.subtitle,
                    fontWeight: 900,
                    color: isRed ? COLORS.fg : "#0D0D0D",
                    letterSpacing: "-0.01em",
                    whiteSpace: "nowrap" as const,
                  }}
                >
                  {pill.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* 서브 텍스트 */}
        <div
          style={{
            opacity: subOpacity,
          }}
        >
          <span
            style={{
              fontSize: TYPE.body,
              fontWeight: 500,
              color: COLORS.muted,
              letterSpacing: "0.01em",
            }}
          >
            {TOGETHER_SUB}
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
