// ============================================================
// HookScene — "점심값이 같다고?" 충격 도입
// SplitTextReveal + 카운터 애니메이션
// CoffeePrice와 완전히 다른 접근: 두 도시 이름이 좌우로 갈라지며 등장
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { SEOUL_COLOR, TOKYO_COLOR } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 서울 텍스트 등장 (왼쪽에서)
  const seoulAppear = spring({ frame: frame - 10, fps, config: SPRING.bouncy });
  const seoulX = interpolate(Math.max(0, seoulAppear), [0, 1], [-200, 0]);

  // 도쿄 텍스트 등장 (오른쪽에서)
  const tokyoAppear = spring({ frame: frame - 20, fps, config: SPRING.bouncy });
  const tokyoX = interpolate(Math.max(0, tokyoAppear), [0, 1], [200, 0]);

  // VS 등장 (중앙, bouncy)
  const vsAppear = spring({ frame: frame - 35, fps, config: SPRING.bouncy });

  // 서브 질문 등장
  const questionAppear = spring({ frame: frame - 70, fps, config: SPRING.snappy });

  // 점심값 카운터
  const counterStart = 80;
  const seoulCounter = interpolate(frame - counterStart, [0, 40], [0, 6.69], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tokyoCounter = interpolate(frame - counterStart, [0, 40], [0, 6.68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const counterOpacity = spring({ frame: frame - counterStart, fps, config: SPRING.smooth });

  // 충격 텍스트
  const shockAppear = spring({ frame: frame - 130, fps, config: SPRING.bouncy });

  // noise 떨림 (충격 텍스트)
  const wobbleX = noise2D("shock-x", frame * 0.06, 0) * 3;
  const wobbleY = noise2D("shock-y", 0, frame * 0.06) * 3;

  // 하단 accent bar
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 90, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 400]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* 서울 vs 도쿄 헤더 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* 서울 */}
          <div
            style={{
              transform: `translateX(${seoulX}px)`,
              opacity: Math.max(0, seoulAppear),
            }}
          >
            <span
              style={{
                fontSize: type.impact,
                fontWeight: 900,
                color: SEOUL_COLOR,
                fontFamily: FONT.pretendard,
                letterSpacing: "-0.03em",
              }}
            >
              SEOUL
            </span>
          </div>

          {/* VS */}
          <div
            style={{
              transform: `scale(${Math.max(0, vsAppear)})`,
              opacity: Math.max(0, vsAppear),
            }}
          >
            <span
              style={{
                fontSize: type.subtitle,
                fontWeight: 700,
                color: colors.muted,
                fontFamily: FONT.pretendard,
              }}
            >
              VS
            </span>
          </div>

          {/* 도쿄 */}
          <div
            style={{
              transform: `translateX(${tokyoX}px)`,
              opacity: Math.max(0, tokyoAppear),
            }}
          >
            <span
              style={{
                fontSize: type.impact,
                fontWeight: 900,
                color: TOKYO_COLOR,
                fontFamily: FONT.pretendard,
                letterSpacing: "-0.03em",
              }}
            >
              TOKYO
            </span>
          </div>
        </div>

        {/* 서브 질문 — SplitTextReveal 사용 */}
        <div
          style={{
            opacity: Math.max(0, questionAppear),
            transform: `translateY(${(1 - Math.max(0, questionAppear)) * 16}px)`,
            marginBottom: 32,
          }}
        >
          <SplitTextReveal
            text="직장인의 하루, 얼마나 다를까?"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
            delay={70}
          />
        </div>

        {/* accent 언더라인 */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* 점심값 비교 카운터 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 80,
            opacity: Math.max(0, counterOpacity),
            fontFamily: FONT.pretendard,
          }}
        >
          {/* 서울 */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: type.hero * 0.5,
                fontWeight: 900,
                color: SEOUL_COLOR,
              }}
            >
              ${seoulCounter.toFixed(2)}
            </div>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 600,
                color: colors.muted,
                marginTop: 8,
              }}
            >
              서울 점심값
            </div>
          </div>

          {/* = */}
          <div
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: colors.accent,
            }}
          >
            =
          </div>

          {/* 도쿄 */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: type.hero * 0.5,
                fontWeight: 900,
                color: TOKYO_COLOR,
              }}
            >
              ${tokyoCounter.toFixed(2)}
            </div>
            <div
              style={{
                fontSize: type.caption,
                fontWeight: 600,
                color: colors.muted,
                marginTop: 8,
              }}
            >
              도쿄 점심값
            </div>
          </div>
        </div>

        {/* 충격 텍스트 */}
        <div
          style={{
            marginTop: 48,
            opacity: Math.max(0, shockAppear),
            transform: `scale(${0.6 + Math.max(0, shockAppear) * 0.4}) translate(${wobbleX}px, ${wobbleY}px)`,
            fontSize: type.subtitle,
            fontWeight: 800,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.01em",
          }}
        >
          점심값이 완전히 같다?!
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
