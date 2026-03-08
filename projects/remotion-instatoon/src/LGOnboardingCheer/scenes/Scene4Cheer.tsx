// Scene 4 — Cheer: "여러분이 주인공!" kinetic + 원형 reveal + 파티클
// VOX 다크: LG 레드 원형 배경 확장 + slam 텍스트 + 결정론적 파티클
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  random,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { CHEER_LINES, CHEER_SUB } from "../data";

// 결정론적 파티클 (random(seed) 사용 — Math.random() 금지)
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  x: random(`lg-px-${i}`) * 1920,
  y: random(`lg-py-${i}`) * 1080,
  size: 8 + random(`lg-ps-${i}`) * 18,
  delay: Math.floor(random(`lg-pd-${i}`) * 24),
  isGold: random(`lg-pg-${i}`) > 0.5,
  seed: `lg-p-${i}`,
}));

const LINE_DELAYS = [0, 14] as const;

export const Scene4Cheer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 배경 원형 LG 레드 reveal
  const bgProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.heavy, delay: 0 })
  );
  const bgScale = interpolate(bgProgress, [0, 1], [0, 1]);

  // 서브 텍스트
  const subProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 52 })
  );
  const subY = interpolate(subProgress, [0, 1], [24, 0]);
  const subOpacity = interpolate(frame, [52, 66], [0, 1], {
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
        <filter id="noise-s4">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s4)" />
      </svg>

      {/* LG 레드 원형 배경 reveal */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 2800,
          height: 2800,
          borderRadius: "50%",
          background: COLORS.accent,
          transform: `translate(-50%, -50%) scale(${bgScale})`,
          transformOrigin: "center center",
        }}
      />

      {/* 결정론적 파티클 */}
      {PARTICLES.map((p, i) => {
        const pProgress = Math.max(
          0,
          spring({ frame, fps, config: SPRING.bouncy, delay: p.delay })
        );
        const pScale = interpolate(pProgress, [0, 0.6, 1], [0, 1.3, 1]);
        const pOpacity = interpolate(pProgress, [0, 0.3, 1], [0, 0.5, 0.22]);
        const floatY = interpolate(
          Math.sin(((frame / 30 + i * 0.9) * Math.PI) / 1.5),
          [-1, 1],
          [-16, 16]
        );

        return (
          <div
            key={p.seed}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y + floatY,
              width: p.size,
              height: p.size,
              borderRadius: i % 2 === 0 ? "50%" : "4px",
              background: p.isGold ? COLORS.accentGold : COLORS.fg,
              opacity: pOpacity,
              transform: `scale(${pScale})`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* 메인 콘텐츠 — 세로 중앙 정렬 */}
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
          zIndex: 5,
        }}
      >
        {/* Kinetic 텍스트 라인 stagger slam */}
        {CHEER_LINES.map((line, i) => {
          const delay = LINE_DELAYS[i];
          const lineScale = Math.max(
            0,
            spring({ frame, fps, config: SPRING.slam, delay })
          );
          const lineOpacity = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateRight: "clamp",
          });

          // 두 번째 줄 "주인공!" → gold 강조 박스
          const isEmphasized = i === 1;

          return (
            <div
              key={line}
              style={{
                opacity: lineOpacity,
                transform: `scale(${lineScale})`,
                transformOrigin: "left center",
                marginBottom: i < CHEER_LINES.length - 1 ? 8 : 44,
              }}
            >
              {isEmphasized ? (
                <div
                  style={{
                    display: "inline-block",
                    background: COLORS.accentGold,
                    borderRadius: 12,
                    paddingLeft: 20,
                    paddingRight: 20,
                    paddingTop: 4,
                    paddingBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPE.hero,
                      fontWeight: 900,
                      color: "#0D0D0D",
                      letterSpacing: "-0.03em",
                      lineHeight: 1.05,
                    }}
                  >
                    {line}
                  </span>
                </div>
              ) : (
                <span
                  style={{
                    fontSize: TYPE.hero,
                    fontWeight: 900,
                    color: COLORS.fg,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.05,
                  }}
                >
                  {line}
                </span>
              )}
            </div>
          );
        })}

        {/* 서브 텍스트 */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(0,0,0,0.35)",
              borderRadius: 100,
              paddingLeft: 28,
              paddingRight: 28,
              paddingTop: 14,
              paddingBottom: 14,
              backdropFilter: "blur(4px)",
            }}
          >
            <span
              style={{
                fontSize: TYPE.label,
                fontWeight: 700,
                color: COLORS.fg,
                letterSpacing: "0em",
              }}
            >
              {CHEER_SUB}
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
          background: COLORS.accentGold,
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};
