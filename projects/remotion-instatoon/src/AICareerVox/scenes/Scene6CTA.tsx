// Scene 6 — CTA: 수강 신청 Kinetic Text
// VOX 스타일: stagger 텍스트 슬램 + Yellow 배경 펄스 + 파티클 효과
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
import { CTA } from "../data";

// 파티클 (결정론적 random 사용)
interface Particle {
  x: number;
  y: number;
  size: number;
  delay: number;
  seed: string;
}

const PARTICLES: Particle[] = Array.from({ length: 14 }, (_, i) => ({
  x: random(`px-${i}`) * 1080,
  y: random(`py-${i}`) * 1920,
  size: 8 + random(`ps-${i}`) * 18,
  delay: Math.floor(random(`pd-${i}`) * 40),
  seed: `p-${i}`,
}));

export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 배경 Yellow 전체 reveal
  const bgProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.heavy, delay: 0 })
  );
  const bgScale = interpolate(bgProgress, [0, 1], [0, 1]);

  // CTA 텍스트 라인 stagger slam
  const lineDelays = [8, 18, 28] as const;

  // 서브 텍스트
  const subProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 48 })
  );
  const subY = interpolate(subProgress, [0, 1], [30, 0]);
  const subOpacity = interpolate(frame, [48, 62], [0, 1], {
    extrapolateRight: "clamp",
  });

  // CTA 버튼
  const btnProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 64 })
  );
  const btnScale = interpolate(btnProgress, [0, 1], [0.5, 1]);
  const btnOpacity = interpolate(frame, [64, 78], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 강사 크레딧
  const creditProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 80 })
  );
  const creditOpacity = interpolate(frame, [80, 94], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ background: COLORS.fg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* Yellow 배경 원형 reveal (중심에서 확장) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 2400,
          height: 2400,
          borderRadius: "50%",
          background: COLORS.accent,
          transform: `translate(-50%, -50%) scale(${bgScale})`,
          transformOrigin: "center center",
        }}
      />

      {/* 파티클 — 결정론적 random */}
      {PARTICLES.map((p, i) => {
        const pProgress = Math.max(
          0,
          spring({ frame, fps, config: SPRING.bouncy, delay: p.delay })
        );
        const pScale = interpolate(pProgress, [0, 0.6, 1], [0, 1.3, 1]);
        const pOpacity = interpolate(pProgress, [0, 0.3, 1], [0, 0.5, 0.25]);
        // 부유 모션
        const floatY = interpolate(
          Math.sin((frame / 30 + i * 0.7) * 1.2),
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
              borderRadius: i % 3 === 0 ? "50%" : i % 3 === 1 ? "4px" : "0%",
              background: i % 2 === 0 ? COLORS.fg : COLORS.white,
              opacity: pOpacity,
              transform: `scale(${pScale})`,
              transformOrigin: "center center",
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* 상단 VOX 바 */}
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
          zIndex: 5,
        }}
      >
        {/* Kinetic 텍스트 라인 stagger */}
        {CTA.lines.map((line, i) => {
          const delay = lineDelays[i];
          const lineScale = Math.max(
            0,
            spring({ frame, fps, config: SPRING.bouncy, delay })
          );
          const lineOpacity = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateRight: "clamp",
          });

          const isMiddle = i === 1;

          return (
            <div
              key={line}
              style={{
                opacity: lineOpacity,
                transform: `scale(${lineScale})`,
                transformOrigin: "left center",
                marginBottom: i < CTA.lines.length - 1 ? 4 : 32,
                position: "relative",
              }}
            >
              {isMiddle ? (
                // 가운데 라인 — 검은 배경 강조
                <div
                  style={{
                    display: "inline-block",
                    background: COLORS.fg,
                    borderRadius: 12,
                    paddingLeft: 16,
                    paddingRight: 16,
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

        {/* 서브 텍스트 */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              fontSize: TYPE.body,
              fontWeight: 600,
              color: COLORS.fg,
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
              whiteSpace: "pre-line" as const,
            }}
          >
            {CTA.subtext}
          </div>
        </div>

        {/* CTA 버튼 */}
        <div
          style={{
            opacity: btnOpacity,
            transform: `scale(${btnScale})`,
            transformOrigin: "left center",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: COLORS.fg,
              borderRadius: 100,
              paddingLeft: 36,
              paddingRight: 36,
              paddingTop: 20,
              paddingBottom: 20,
            }}
          >
            <span
              style={{
                fontSize: TYPE.body,
                fontWeight: 800,
                color: COLORS.white,
                letterSpacing: "-0.01em",
              }}
            >
              {CTA.cta}
            </span>
            <span style={{ fontSize: 28 }}>→</span>
          </div>
        </div>

        {/* 강사 크레딧 — 로워서드 스타일 */}
        <div
          style={{
            opacity: creditOpacity,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 5,
              height: 32,
              background: COLORS.fg,
              borderRadius: 3,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: TYPE.label,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "0.02em",
            }}
          >
            {CTA.instructor}
          </span>
        </div>
      </div>

      {/* 하단 VOX 바 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};
