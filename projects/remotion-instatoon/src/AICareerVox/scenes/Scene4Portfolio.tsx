// Scene 4 — 포트폴리오: AI 포트폴리오 전략
// VOX 스타일: 프로젝트 카드 stagger + SVG 원형 강조 + Yellow 태그
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { PORTFOLIO_ITEMS } from "../data";

// SVG 원형 강조 (손그림 동그라미)
const SvgCircle: React.FC<{ progress: number; r: number }> = ({ progress, r }) => {
  const circumference = 2 * Math.PI * r * 1.5;
  return (
    <svg
      width={r * 2 + 20}
      height={r * 2 + 20}
      viewBox={`0 0 ${r * 2 + 20} ${r * 2 + 20}`}
      style={{ position: "absolute", top: -10, left: -10, pointerEvents: "none" }}
    >
      <ellipse
        cx={r + 10}
        cy={r + 10}
        rx={r + 4}
        ry={r - 2}
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform={`rotate(-90 ${r + 10} ${r + 10})`}
      />
    </svg>
  );
};

export const Scene4Portfolio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 12fps 스터터 (SVG 데코용)
  const stutterFrame = Math.floor(frame / 2) * 2;

  // 섹션 레이블
  const labelScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 0 })
  );

  // 타이틀
  const titleProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 8 })
  );
  const titleY = interpolate(titleProgress, [0, 1], [40, 0]);
  const titleOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  // SVG 원형 강조 reveal (stutter 적용)
  const circleProgress = Math.max(
    0,
    spring({ frame: stutterFrame, fps, config: SPRING.smooth, delay: 24 })
  );

  // 메인 포인트 숫자 카운트업
  const countProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 28 })
  );
  const countValue = Math.round(interpolate(countProgress, [0, 1], [0, 3]));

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
        {/* 섹션 레이블 */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 24,
            transform: `scale(${labelScale})`,
            transformOrigin: "left center",
            width: "fit-content",
          }}
        >
          <div
            style={{
              background: COLORS.accent,
              borderRadius: 8,
              paddingLeft: 20,
              paddingRight: 20,
              paddingTop: 8,
              paddingBottom: 8,
            }}
          >
            <span
              style={{
                fontSize: TYPE.caption,
                fontWeight: 900,
                color: COLORS.fg,
                letterSpacing: "0.06em",
              }}
            >
              PART 03
            </span>
          </div>
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.muted,
              letterSpacing: "0.04em",
            }}
          >
            포트폴리오
          </span>
        </div>

        {/* 타이틀 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              fontSize: TYPE.title,
              fontWeight: 900,
              color: COLORS.fg,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            포트폴리오,
            <br />
            AI로{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              <span style={{ position: "relative", zIndex: 1 }}>자동화</span>
              {/* SVG 원형 강조 (12fps 스터터) */}
              <SvgCircle progress={circleProgress} r={52} />
            </span>
          </div>
        </div>

        {/* 핵심 숫자 — VOX Counter 스타일 */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            marginBottom: 40,
            opacity: titleOpacity,
          }}
        >
          <span
            style={{
              fontSize: 120,
              fontWeight: 900,
              color: COLORS.fg,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {countValue}
          </span>
          <span
            style={{
              fontSize: TYPE.title,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "-0.02em",
            }}
          >
            가지
          </span>
          <span
            style={{
              fontSize: TYPE.body,
              fontWeight: 500,
              color: COLORS.muted,
              letterSpacing: "-0.01em",
            }}
          >
            포트폴리오 전략
          </span>
        </div>

        {/* 포트폴리오 카드 stagger */}
        {PORTFOLIO_ITEMS.map((item, i) => {
          const cardSpring = Math.max(
            0,
            spring({ frame, fps, config: SPRING.snappy, delay: item.delay })
          );
          const cardX = interpolate(cardSpring, [0, 1], [-60, 0]);
          const cardOpacity = interpolate(
            frame,
            [item.delay, item.delay + 14],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          return (
            <div
              key={item.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 20,
                opacity: cardOpacity,
                transform: `translateX(${cardX}px)`,
                background: COLORS.white,
                borderRadius: 16,
                padding: "18px 22px",
                borderLeft: `5px solid ${i === 0 ? COLORS.accent : COLORS.surfaceDeep}`,
              }}
            >
              {/* 번호 */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: i === 0 ? COLORS.accent : COLORS.surface,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 900,
                    color: COLORS.fg,
                  }}
                >
                  {i + 1}
                </span>
              </div>

              {/* 텍스트 */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 700,
                    color: COLORS.fg,
                    lineHeight: 1.2,
                    marginBottom: 5,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: TYPE.caption,
                    fontWeight: 500,
                    color: COLORS.muted,
                    lineHeight: 1.3,
                  }}
                >
                  {item.desc}
                </div>
              </div>

              {/* 태그 */}
              <div
                style={{
                  background: i === 0 ? COLORS.fg : COLORS.surface,
                  borderRadius: 8,
                  paddingLeft: 12,
                  paddingRight: 12,
                  paddingTop: 6,
                  paddingBottom: 6,
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: i === 0 ? COLORS.accent : COLORS.muted,
                    letterSpacing: "0.02em",
                  }}
                >
                  {item.tag}
                </span>
              </div>
            </div>
          );
        })}

        {/* 결과 박스 */}
        {(() => {
          const boxProgress = Math.max(
            0,
            spring({ frame, fps, config: SPRING.snappy, delay: 110 })
          );
          const boxOpacity = interpolate(frame, [110, 124], [0, 1], {
            extrapolateRight: "clamp",
          });
          return (
            <div
              style={{
                opacity: boxOpacity,
                transform: `scale(${boxProgress})`,
                transformOrigin: "left center",
                background: COLORS.fg,
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginTop: 8,
              }}
            >
              <span style={{ fontSize: 36 }}>🏆</span>
              <div>
                <div
                  style={{
                    fontSize: TYPE.subtitle,
                    fontWeight: 900,
                    color: COLORS.accent,
                    letterSpacing: "-0.02em",
                  }}
                >
                  제작 시간 80% 단축
                </div>
                <div
                  style={{
                    fontSize: TYPE.caption,
                    fontWeight: 500,
                    color: COLORS.white,
                    opacity: 0.75,
                    marginTop: 4,
                  }}
                >
                  AI 도구 활용 포트폴리오 완성 기준
                </div>
              </div>
            </div>
          );
        })()}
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
