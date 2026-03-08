// ============================================================
// HookScene — 디스코드 인증 봇 훅
// ❌❌❌ → ✅✅✅ 애니메이션 + 스태거 등장
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 타이틀 등장
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });

  // 서브타이틀 등장
  const subtitleAppear = spring({ frame: frame - 30, fps, config: SPRING.snappy });

  // accent 언더라인
  const lineW = interpolate(
    spring({ frame: frame - 20, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 480]
  );

  // ❌ 세 개 스태거
  const cross1 = spring({ frame: frame - 50, fps, config: SPRING.bouncy });
  const cross2 = spring({ frame: frame - 62, fps, config: SPRING.bouncy });
  const cross3 = spring({ frame: frame - 74, fps, config: SPRING.bouncy });

  // ✅ 세 개 스태거 (❌ 이후)
  const check1 = spring({ frame: frame - 90, fps, config: SPRING.bouncy });
  const check2 = spring({ frame: frame - 104, fps, config: SPRING.bouncy });
  const check3 = spring({ frame: frame - 118, fps, config: SPRING.bouncy });

  const crosses = [cross1, cross2, cross3];
  const checks = [check1, check2, check3];

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          padding: "80px 160px",
        }}
      >
        {/* 메인 타이틀 */}
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.04em",
            opacity: Math.max(0, titleAppear),
            transform: `scale(${Math.max(0.8, titleAppear)}) translateY(${(1 - titleAppear) * 24}px)`,
            textAlign: "center",
          }}
        >
          디스코드 인증 봇
        </div>

        {/* accent 언더라인 */}
        <div
          style={{
            width: lineW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginTop: 12,
            marginBottom: 28,
          }}
        />

        {/* 서브타이틀 */}
        <div
          style={{
            fontSize: type.subtitle,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.02em",
            opacity: Math.max(0, subtitleAppear),
            transform: `translateY(${(1 - subtitleAppear) * 20}px)`,
            textAlign: "center",
            marginBottom: 72,
          }}
        >
          코딩 몰라도 10분이면 만듭니다
        </div>

        {/* ❌❌❌ → ✅✅✅ 애니메이션 */}
        <div
          style={{
            display: "flex",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* ❌ × 3 */}
          {crosses.map((s, i) => (
            <div
              key={`cross-${i}`}
              style={{
                fontSize: 80,
                opacity: Math.max(0, s) * Math.max(0, 1 - checks[i]),
                transform: `scale(${Math.max(0, s)})`,
                lineHeight: 1,
              }}
            >
              ❌
            </div>
          ))}

          {/* 화살표 */}
          <div
            style={{
              fontSize: type.subtitle,
              color: colors.accent,
              fontWeight: 900,
              opacity: Math.max(0, check1),
              transform: `scale(${Math.max(0, check1)})`,
              margin: "0 16px",
            }}
          >
            →
          </div>

          {/* ✅ × 3 */}
          {checks.map((s, i) => (
            <div
              key={`check-${i}`}
              style={{
                fontSize: 80,
                opacity: Math.max(0, s),
                transform: `scale(${Math.max(0, s)})`,
                lineHeight: 1,
              }}
            >
              ✅
            </div>
          ))}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
