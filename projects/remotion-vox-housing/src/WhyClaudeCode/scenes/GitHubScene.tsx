// ============================================================
// GitHubScene — "GitHub에서 찾아서 그대로 조립"
// 3단 흐름: 검색 → 가져오기 → 완성
// professional spring, 회복 에너지
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { GITHUB_FLOW } from "../data";

export const GitHubScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 메인 텍스트
  const mainAppear = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.snappy }));

  // 3단 흐름 stagger
  const stepAppears = GITHUB_FLOW.map((_, i) =>
    Math.max(0, spring({ frame: frame - 50 - i * 25, fps, config: SPRING.snappy }))
  );

  // 화살표 등장 (step 사이)
  const arrowAppears = [0, 1].map((i) =>
    Math.max(0, spring({ frame: frame - 75 - i * 25, fps, config: SPRING.smooth }))
  );

  const STEP_W = 400;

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
          }}
        >
          GitHub에서 찾아서 그대로 조립
        </div>

        {/* 3단 흐름 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
          }}
        >
          {GITHUB_FLOW.map((item, i) => (
            <React.Fragment key={i}>
              {/* 스텝 카드 */}
              <div
                style={{
                  width: STEP_W,
                  opacity: stepAppears[i],
                  transform: `translateY(${(1 - stepAppears[i]) * 30}px)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                {/* 스텝 넘버 원 */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: i === 2 ? colors.accent : colors.surface,
                    border: `3px solid ${i === 2 ? colors.accent : colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: type.body,
                    fontWeight: 900,
                    color: i === 2 ? colors.bg : colors.text,
                    fontFamily: FONT.pretendard,
                  }}
                >
                  {i + 1}
                </div>

                {/* 스텝 라벨 */}
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 800,
                    color: i === 2 ? colors.accent : colors.text,
                    fontFamily: FONT.pretendard,
                  }}
                >
                  {item.step}
                </div>

                {/* 설명 */}
                <div
                  style={{
                    fontSize: type.body,
                    fontWeight: 500,
                    color: colors.sub,
                    fontFamily: FONT.pretendard,
                    textAlign: "center",
                    lineHeight: 1.5,
                    maxWidth: 340,
                  }}
                >
                  {item.desc}
                </div>
              </div>

              {/* 화살표 (마지막 스텝 후에는 없음) */}
              {i < 2 && (
                <div
                  style={{
                    opacity: arrowAppears[i],
                    fontSize: type.subtitle,
                    fontWeight: 700,
                    color: colors.accent,
                    fontFamily: FONT.pretendard,
                    marginLeft: 16,
                    marginRight: 16,
                    marginBottom: 60,
                  }}
                >
                  {">"}
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
