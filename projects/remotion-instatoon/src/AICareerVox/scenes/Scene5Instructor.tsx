// Scene 5 — 강사 소개: 최병찬 로워서드 + 스탯
// VOX 스타일: 글라스모피즘 카드 + 로워서드 슬라이드 인 + 스탯 카운트업
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { INSTRUCTOR } from "../data";

export const Scene5Instructor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 배경 Yellow 블록 reveal
  const bgBlockProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.heavy, delay: 0 })
  );
  const bgBlockH = interpolate(bgBlockProgress, [0, 1], [0, 560]);

  // 타이틀 등장
  const titleProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 12 })
  );
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);
  const titleOpacity = interpolate(frame, [12, 26], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 강사명 slam
  const nameScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 22 })
  );
  const nameOpacity = interpolate(frame, [22, 34], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 로워서드 슬라이드 인
  const lowerProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 40 })
  );
  const lowerX = interpolate(lowerProgress, [0, 1], [-300, 0]);
  const lowerOpacity = interpolate(frame, [40, 54], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 스탯 카드 stagger
  const statDelays = [65, 85, 105] as const;

  return (
    <AbsoluteFill
      style={{ background: COLORS.bg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* 상단 VOX 바 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
        }}
      />

      {/* Yellow 배경 블록 (상단 절반) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: bgBlockH,
          background: COLORS.accent,
        }}
      />

      {/* 콘텐츠 영역 */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 상단 레이블 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              opacity: 0.7,
            }}
          >
            강사 소개
          </span>
        </div>

        {/* 강사명 대형 */}
        <div
          style={{
            opacity: nameOpacity,
            transform: `scale(${nameScale})`,
            transformOrigin: "left center",
            marginBottom: 8,
          }}
        >
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              color: COLORS.fg,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            {INSTRUCTOR.name}
          </div>
        </div>

        {/* 직함 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 32,
          }}
        >
          <span
            style={{
              fontSize: TYPE.subtitle,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "-0.01em",
              opacity: 0.8,
            }}
          >
            {INSTRUCTOR.title}
          </span>
        </div>

        {/* 로워서드 스타일 태그라인 */}
        <div
          style={{
            opacity: lowerOpacity,
            transform: `translateX(${lowerX}px)`,
            marginBottom: 48,
          }}
        >
          {/* 왼쪽 강조 바 */}
          <div
            style={{
              display: "flex",
              alignItems: "stretch",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 6,
                background: COLORS.fg,
                borderRadius: 3,
                flexShrink: 0,
              }}
            />
            <div
              style={{
                background: COLORS.white,
                borderRadius: "0 16px 16px 0",
                padding: "18px 24px",
                flex: 1,
              }}
            >
              <div
                style={{
                  fontSize: TYPE.body,
                  fontWeight: 700,
                  color: COLORS.fg,
                  lineHeight: 1.4,
                  letterSpacing: "-0.01em",
                  whiteSpace: "pre-line" as const,
                }}
              >
                {INSTRUCTOR.tagline}
              </div>
            </div>
          </div>
        </div>

        {/* 구분선 */}
        <div
          style={{
            height: 2,
            background: COLORS.surfaceDeep,
            marginBottom: 36,
            opacity: lowerOpacity,
          }}
        />

        {/* 스탯 카드 3개 */}
        <div
          style={{
            display: "flex",
            gap: 16,
          }}
        >
          {INSTRUCTOR.stats.map((stat, i) => {
            const delay = statDelays[i];
            const statSpring = Math.max(
              0,
              spring({ frame, fps, config: SPRING.bouncy, delay })
            );
            const statScale = interpolate(statSpring, [0, 1], [0.5, 1]);
            const statOpacity = interpolate(frame, [delay, delay + 14], [0, 1], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  opacity: statOpacity,
                  transform: `scale(${statScale})`,
                  transformOrigin: "center bottom",
                  background: i === 0 ? COLORS.fg : COLORS.white,
                  borderRadius: 16,
                  padding: "22px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    fontSize: TYPE.subtitle,
                    fontWeight: 900,
                    color: i === 0 ? COLORS.accent : COLORS.fg,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: TYPE.caption,
                    fontWeight: 600,
                    color: i === 0 ? COLORS.white : COLORS.muted,
                    letterSpacing: "0.02em",
                    textAlign: "center" as const,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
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
        }}
      />
    </AbsoluteFill>
  );
};
