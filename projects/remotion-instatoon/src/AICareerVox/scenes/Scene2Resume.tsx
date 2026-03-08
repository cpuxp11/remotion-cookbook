// Scene 2 — 자소서: AI로 자소서 3단계 완성
// VOX 스타일: stagger 카드 + SVG 밑줄 데코 + Yellow 강조
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { RESUME_TIPS } from "../data";

// SVG 손그림 밑줄 데코
const SvgUnderline: React.FC<{ progress: number; width: number }> = ({
  progress,
  width,
}) => {
  const pathLen = width * 1.5;
  return (
    <svg
      width={width}
      height={16}
      viewBox={`0 0 ${width} 16`}
      style={{ display: "block", marginTop: 6 }}
    >
      <path
        d={`M 4 10 Q ${width * 0.3} 4 ${width * 0.6} 10 Q ${width * 0.8} 14 ${width - 4} 8`}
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

export const Scene2Resume: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 섹션 레이블 등장
  const labelScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 0 })
  );

  // 타이틀 slide up
  const titleProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 8 })
  );
  const titleY = interpolate(titleProgress, [0, 1], [40, 0]);
  const titleOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 밑줄 SVG reveal
  const underlineProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 22 })
  );

  // 스텝 카드 stagger
  const stepDelays = [35, 60, 85] as const;

  // 하단 결과 박스
  const boxProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 115 })
  );
  const boxOpacity = interpolate(frame, [115, 128], [0, 1], {
    extrapolateRight: "clamp",
  });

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
        {/* 섹션 레이블 pill */}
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
              PART 01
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
            자소서
          </span>
        </div>

        {/* 타이틀 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 4,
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
            AI로 자소서를
            <br />
            <span
              style={{
                position: "relative",
                display: "inline-block",
              }}
            >
              3단계
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: -4,
                  height: "30%",
                  background: COLORS.accent,
                  zIndex: -1,
                  borderRadius: 3,
                }}
              />
            </span>
            로 완성
          </div>
          {/* SVG 손그림 밑줄 */}
          <SvgUnderline progress={underlineProgress} width={380} />
        </div>

        {/* 서브 텍스트 */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 500,
            color: COLORS.muted,
            marginBottom: 48,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            letterSpacing: "-0.01em",
          }}
        >
          막막했던 자소서, 이제 AI가 해결
        </div>

        {/* 스텝 카드 stagger */}
        {RESUME_TIPS.map((tip, i) => {
          const delay = stepDelays[i];
          const cardSpring = Math.max(
            0,
            spring({ frame, fps, config: SPRING.snappy, delay })
          );
          const cardX = interpolate(cardSpring, [0, 1], [-60, 0]);
          const cardOpacity = interpolate(
            frame,
            [delay, delay + 14],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          const isFirst = i === 0;

          return (
            <div
              key={tip.step}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                marginBottom: 24,
                opacity: cardOpacity,
                transform: `translateX(${cardX}px)`,
                background: isFirst ? COLORS.white : COLORS.surface,
                borderRadius: 16,
                padding: "20px 24px",
                borderLeft: isFirst
                  ? `6px solid ${COLORS.accent}`
                  : `6px solid ${COLORS.surfaceDeep}`,
              }}
            >
              {/* 스텝 번호 배지 */}
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: isFirst ? COLORS.accent : COLORS.fg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: TYPE.label,
                    fontWeight: 900,
                    color: isFirst ? COLORS.fg : COLORS.white,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {tip.step}
                </span>
              </div>

              {/* 텍스트 블록 */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: TYPE.body,
                    fontWeight: 700,
                    color: COLORS.fg,
                    lineHeight: 1.2,
                    marginBottom: 6,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {tip.label}
                </div>
                <div
                  style={{
                    fontSize: TYPE.label,
                    fontWeight: 500,
                    color: COLORS.muted,
                    lineHeight: 1.3,
                  }}
                >
                  {tip.desc}
                </div>
              </div>

              {/* 아이콘 */}
              <div style={{ fontSize: 36, flexShrink: 0 }}>{tip.icon}</div>
            </div>
          );
        })}

        {/* 결과 강조 박스 */}
        <div
          style={{
            opacity: boxOpacity,
            transform: `scale(${boxProgress})`,
            transformOrigin: "left center",
            background: COLORS.accent,
            borderRadius: 16,
            padding: "22px 28px",
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <span style={{ fontSize: 40 }}>🎯</span>
          <div>
            <div
              style={{
                fontSize: TYPE.subtitle,
                fontWeight: 900,
                color: COLORS.fg,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              합격률 3배 UP
            </div>
            <div
              style={{
                fontSize: TYPE.label,
                fontWeight: 600,
                color: COLORS.fg,
                opacity: 0.75,
                marginTop: 4,
              }}
            >
              AI 자소서 활용 수강생 평균 결과
            </div>
          </div>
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
