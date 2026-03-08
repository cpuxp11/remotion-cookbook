// ============================================================
// Step2Scene — STEP 2. 서버에 초대
// OAuth2 → 브라우저 → 서버 선택 → 완료 플로우 다이어그램
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";

const FLOW_STEPS = [
  { icon: "🔗", label: "OAuth2 URL\n생성" },
  { icon: "🌐", label: "브라우저\n열기" },
  { icon: "🖥️", label: "서버\n선택" },
  { icon: "✅", label: "초대\n완료" },
] as const;

export const Step2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const badgeAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const titleAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });
  const lineW = interpolate(
    spring({ frame: frame - 30, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 320]
  );

  // 플로우 스텝 스태거
  const stepSprings = FLOW_STEPS.map((_, i) =>
    spring({ frame: frame - 50 - i * 18, fps, config: SPRING.bouncy })
  );

  // 화살표 스태거 (스텝 사이)
  const arrowSprings = FLOW_STEPS.slice(0, -1).map((_, i) =>
    spring({ frame: frame - 65 - i * 18, fps, config: SPRING.smooth })
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 160px",
        }}
      >
        {/* STEP 배지 */}
        <div
          style={{
            display: "inline-flex",
            marginBottom: 24,
            opacity: Math.max(0, badgeAppear),
            transform: `translateX(${(1 - badgeAppear) * -20}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: colors.accent,
              color: colors.bg,
              fontSize: type.caption,
              fontWeight: 900,
              fontFamily: FONT.pretendard,
              padding: "6px 20px",
              borderRadius: 4,
              letterSpacing: "0.12em",
            }}
          >
            STEP 2
          </div>
        </div>

        {/* 타이틀 */}
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.03em",
            marginBottom: 16,
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 16}px)`,
          }}
        >
          서버에 초대
        </div>

        {/* accent 라인 */}
        <div
          style={{
            width: lineW,
            height: 5,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 80,
          }}
        />

        {/* 플로우 다이어그램 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
          }}
        >
          {FLOW_STEPS.map((step, i) => {
            const s = stepSprings[i];
            const isLast = i === FLOW_STEPS.length - 1;
            return (
              <React.Fragment key={i}>
                {/* 스텝 카드 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                    opacity: Math.max(0, s),
                    transform: `scale(${Math.max(0.7, s)}) translateY(${(1 - Math.max(0, s)) * 20}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: 24,
                      backgroundColor: colors.surface,
                      border: `3px solid ${isLast ? colors.safe : colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 52,
                      boxShadow: isLast ? `0 0 32px ${colors.safe}44` : "none",
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    style={{
                      fontSize: type.label,
                      fontWeight: 700,
                      color: isLast ? colors.safe : colors.text,
                      fontFamily: FONT.pretendard,
                      textAlign: "center",
                      whiteSpace: "pre-line",
                      lineHeight: 1.3,
                    }}
                  >
                    {step.label}
                  </div>
                </div>

                {/* 화살표 */}
                {!isLast && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      margin: "0 24px",
                      marginBottom: 40,
                      opacity: Math.max(0, arrowSprings[i]),
                      transform: `scaleX(${Math.max(0, arrowSprings[i])})`,
                    }}
                  >
                    {/* 화살표 라인 */}
                    <div
                      style={{
                        width: 80,
                        height: 3,
                        backgroundColor: colors.accent,
                        borderRadius: 2,
                      }}
                    />
                    {/* 화살표 헤드 */}
                    <div
                      style={{
                        width: 0,
                        height: 0,
                        borderTop: "10px solid transparent",
                        borderBottom: "10px solid transparent",
                        borderLeft: `14px solid ${colors.accent}`,
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 힌트 텍스트 */}
        <div
          style={{
            marginTop: 64,
            textAlign: "center",
            opacity: Math.max(0, spring({ frame: frame - 110, fps, config: SPRING.smooth })),
            fontSize: type.label,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          Developer Portal → OAuth2 → URL Generator → bot 스코프 선택
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
