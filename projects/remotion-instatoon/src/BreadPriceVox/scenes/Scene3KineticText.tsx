// Scene 3 — Kinetic Text: "물가는 계속 오르는데 월급은 그대로다"
// VOX 스타일: stagger slam + Yellow 배경 원형 reveal + 파티클
// 비대칭 모션: 등장=bouncy, 전체=smooth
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
import { KINETIC_LINES, KINETIC_SUB } from "../data";

// 결정론적 파티클 (random(seed) 사용 — Math.random() 금지)
const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  x: random(`bx-${i}`) * 1080,
  y: random(`by-${i}`) * 1920,
  size: 6 + random(`bs-${i}`) * 14,
  delay: Math.floor(random(`bd-${i}`) * 30),
  seed: `b-${i}`,
}));

// stagger 딜레이 (프레임)
const LINE_DELAYS = [0, 12, 24, 36] as const;

export const Scene3KineticText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 배경 Yellow 원형 reveal
  const bgProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.heavy, delay: 0 })
  );
  const bgScale = interpolate(bgProgress, [0, 1], [0, 1]);

  // 서브 텍스트 (통계 표기)
  const subProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 56 })
  );
  const subY = interpolate(subProgress, [0, 1], [24, 0]);
  const subOpacity = interpolate(frame, [56, 68], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 하단 VOX 바 딜레이 등장
  const barOpacity = interpolate(frame, [70, 82], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ background: COLORS.fg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* Yellow 배경 원형 reveal (중심 확장) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 2600,
          height: 2600,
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
        const pScale = interpolate(pProgress, [0, 0.6, 1], [0, 1.2, 1]);
        const pOpacity = interpolate(pProgress, [0, 0.3, 1], [0, 0.4, 0.2]);
        const floatY = interpolate(
          Math.sin((frame / 30 + i * 0.8) * 1.1),
          [-1, 1],
          [-14, 14]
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
              background: i % 3 === 0 ? COLORS.fg : COLORS.white,
              opacity: pOpacity,
              transform: `scale(${pScale})`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* 상단 VOX 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
          zIndex: 10,
        }}
      />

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
        {KINETIC_LINES.map((line, i) => {
          const delay = LINE_DELAYS[i];
          const lineScale = Math.max(
            0,
            spring({ frame, fps, config: SPRING.bouncy, delay })
          );
          const lineOpacity = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateRight: "clamp",
          });

          // 홀수 라인(1, 3): "계속 오르는데", "그대로다" → 검은 배경 Yellow 텍스트
          const isEmphasized = i === 1 || i === 3;

          return (
            <div
              key={line}
              style={{
                opacity: lineOpacity,
                transform: `scale(${lineScale})`,
                transformOrigin: "left center",
                marginBottom: i < KINETIC_LINES.length - 1 ? 6 : 40,
              }}
            >
              {isEmphasized ? (
                <div
                  style={{
                    display: "inline-block",
                    background: COLORS.fg,
                    borderRadius: 12,
                    paddingLeft: 18,
                    paddingRight: 18,
                    paddingTop: 4,
                    paddingBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPE.hero,
                      fontWeight: 900,
                      color: COLORS.accent,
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

        {/* 서브 텍스트 — 통계 요약 */}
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
              background: COLORS.fg,
              borderRadius: 100,
              paddingLeft: 28,
              paddingRight: 28,
              paddingTop: 14,
              paddingBottom: 14,
            }}
          >
            <span
              style={{
                fontSize: TYPE.label,
                fontWeight: 700,
                color: COLORS.accent,
                letterSpacing: "-0.01em",
              }}
            >
              {KINETIC_SUB}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 VOX 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
          opacity: barOpacity,
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};
