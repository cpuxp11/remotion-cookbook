// ============================================================
// AgentScene — "에이전트를 만들면 반복 작업은 자동으로"
// 예시 2개: before → after (accent "자동"), 빌드업 에너지
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { AGENT_EXAMPLES } from "../data";

export const AgentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 메인 텍스트
  const mainAppear = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.snappy }));

  // 예시 카드 stagger
  const exampleAppears = AGENT_EXAMPLES.map((_, i) =>
    Math.max(0, spring({ frame: frame - 60 - i * 30, fps, config: SPRING.snappy }))
  );

  // "자동" 화살표 등장
  const arrowAppears = AGENT_EXAMPLES.map((_, i) =>
    Math.max(0, spring({ frame: frame - 90 - i * 30, fps, config: SPRING.bouncy }))
  );

  // "자동" 텍스트 글로우
  const afterAppears = AGENT_EXAMPLES.map((_, i) =>
    Math.max(0, spring({ frame: frame - 110 - i * 30, fps, config: SPRING.bouncy }))
  );

  const ROW_H = 120;
  const ROW_GAP = 40;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 메인 텍스트 */}
        <div
          style={{
            opacity: mainAppear,
            transform: `translateY(${(1 - mainAppear) * 24}px)`,
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            marginBottom: 80,
            letterSpacing: "-0.02em",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          에이전트를 만들면{"\n"}반복 작업은 자동으로
        </div>

        {/* 예시들 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: ROW_GAP,
          }}
        >
          {AGENT_EXAMPLES.map((example, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 40,
                opacity: exampleAppears[i],
                transform: `translateX(${(1 - exampleAppears[i]) * 40}px)`,
              }}
            >
              {/* Before */}
              <div
                style={{
                  width: 480,
                  height: ROW_H,
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  border: `2px solid ${colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: type.body,
                  fontWeight: 600,
                  color: colors.sub,
                  fontFamily: FONT.pretendard,
                }}
              >
                {example.before}
              </div>

              {/* 화살표 */}
              <div
                style={{
                  opacity: arrowAppears[i],
                  fontSize: type.subtitle,
                  fontWeight: 700,
                  color: colors.accent,
                  fontFamily: FONT.pretendard,
                  transform: `translateX(${(1 - arrowAppears[i]) * -20}px)`,
                }}
              >
                {">"}
              </div>

              {/* After — "자동" */}
              <div
                style={{
                  width: 280,
                  height: ROW_H,
                  backgroundColor: `${colors.accent}18`,
                  borderRadius: 16,
                  border: `3px solid ${colors.accent}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: afterAppears[i],
                  transform: `scale(${0.8 + afterAppears[i] * 0.2})`,
                  boxShadow: afterAppears[i] > 0.5
                    ? `0 0 ${afterAppears[i] * 24}px ${colors.accent}44`
                    : "none",
                }}
              >
                <span
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 900,
                    color: colors.accent,
                    fontFamily: FONT.pretendard,
                  }}
                >
                  {example.after}
                </span>
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
