// Scene 3 — 면접: AI 면접 준비법
// VOX 스타일: Q&A 카드 + 12fps 스터터 + SVG 화살표 데코
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { INTERVIEW_QA } from "../data";

// SVG 화살표 데코 (손그림 스타일)
const SvgArrow: React.FC<{ progress: number }> = ({ progress }) => {
  const pathLen = 80 * 1.5;
  return (
    <svg width={60} height={48} viewBox="0 0 60 48">
      <path
        d="M 8 8 C 20 8 40 24 50 36"
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - progress)}
      />
      <path
        d="M 50 36 L 38 30 M 50 36 L 44 22"
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - progress)}
      />
    </svg>
  );
};

export const Scene3Interview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 12fps 스터터 (그래픽 요소용)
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

  // SVG 화살표 reveal
  const arrowProgress = Math.max(
    0,
    spring({ frame: stutterFrame, fps, config: SPRING.smooth, delay: 20 })
  );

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
              background: COLORS.fg,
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
                color: COLORS.accent,
                letterSpacing: "0.06em",
              }}
            >
              PART 02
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
            면접
          </span>
        </div>

        {/* 타이틀 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 48,
            position: "relative",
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
            면접 답변,
            <br />
            <span style={{ position: "relative", display: "inline-block" }}>
              <span
                style={{
                  position: "absolute",
                  left: -6,
                  right: -6,
                  bottom: 2,
                  height: "35%",
                  background: COLORS.accent,
                  zIndex: 0,
                  borderRadius: 3,
                }}
              />
              <span style={{ position: "relative", zIndex: 1 }}>AI가 완성</span>
            </span>
          </div>

          {/* SVG 화살표 데코 (12fps 스터터 적용) */}
          <div
            style={{
              position: "absolute",
              right: 20,
              top: 0,
            }}
          >
            <SvgArrow progress={arrowProgress} />
          </div>
        </div>

        {/* Q&A 카드 stagger */}
        {INTERVIEW_QA.map((qa, i) => {
          const cardSpring = Math.max(
            0,
            spring({ frame, fps, config: SPRING.snappy, delay: qa.delay })
          );
          const cardY = interpolate(cardSpring, [0, 1], [50, 0]);
          const cardOpacity = interpolate(
            frame,
            [qa.delay, qa.delay + 14],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
                marginBottom: 24,
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              {/* Q 부분 */}
              <div
                style={{
                  background: COLORS.white,
                  padding: "16px 20px",
                  borderLeft: `5px solid ${COLORS.muted}`,
                  marginBottom: 3,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPE.label,
                      fontWeight: 900,
                      color: COLORS.muted,
                      flexShrink: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    Q.
                  </span>
                  <span
                    style={{
                      fontSize: TYPE.label,
                      fontWeight: 600,
                      color: COLORS.fg,
                      lineHeight: 1.4,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {qa.q}
                  </span>
                </div>
              </div>

              {/* A 부분 — Yellow 강조 */}
              <div
                style={{
                  background: i === 0 ? COLORS.accent : COLORS.surface,
                  padding: "14px 20px",
                  borderLeft: `5px solid ${i === 0 ? COLORS.fg : COLORS.surfaceDeep}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPE.label,
                      fontWeight: 900,
                      color: i === 0 ? COLORS.fg : COLORS.accent,
                      flexShrink: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    AI
                  </span>
                  <span
                    style={{
                      fontSize: TYPE.caption,
                      fontWeight: 600,
                      color: COLORS.fg,
                      lineHeight: 1.4,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {qa.a}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* 하단 팁 박스 */}
        {(() => {
          const tipProgress = Math.max(
            0,
            spring({ frame, fps, config: SPRING.snappy, delay: 118 })
          );
          const tipOpacity = interpolate(frame, [118, 130], [0, 1], {
            extrapolateRight: "clamp",
          });
          return (
            <div
              style={{
                opacity: tipOpacity,
                transform: `scale(${tipProgress})`,
                transformOrigin: "left center",
                background: COLORS.white,
                border: `3px solid ${COLORS.accent}`,
                borderRadius: 16,
                padding: "18px 24px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ fontSize: 36, flexShrink: 0 }}>💡</span>
              <div
                style={{
                  fontSize: TYPE.label,
                  fontWeight: 600,
                  color: COLORS.fg,
                  lineHeight: 1.4,
                  letterSpacing: "-0.01em",
                }}
              >
                모의 면접 연습도 AI와 함께
                <br />
                <span style={{ color: COLORS.muted, fontWeight: 500 }}>
                  질문 예측 + 피드백까지 자동화
                </span>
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
