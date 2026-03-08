// ============================================================
// SubscriberScene — 3.25억 vs 1.25억 듀얼 카운터
// ============================================================
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { SUBSCRIBERS, NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

interface DualCounterProps {
  targetValue: number;
  unit: string;
  label: string;
  color: string;
  delay: number;
}

const DualCounter: React.FC<DualCounterProps> = ({ targetValue, unit, label, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const countUp = interpolate(frame - delay, [0, 60], [0, targetValue], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  });

  const numScale = spring({ frame: frame - delay, fps, config: SPRING.bouncy });
  const labelAppear = spring({ frame: frame - delay - 40, fps, config: SPRING.smooth });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        fontFamily: FONT.pretendard,
      }}
    >
      {/* 숫자 */}
      <div
        style={{
          transform: `scale(${Math.max(0, numScale)})`,
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
        }}
      >
        <span
          style={{
            fontSize: type.hero,
            fontWeight: 900,
            color,
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          {countUp.toFixed(2)}
        </span>
        <span
          style={{
            fontSize: type.impact,
            fontWeight: 700,
            color: colors.muted,
            lineHeight: 1,
            paddingBottom: 16,
          }}
        >
          {unit}
        </span>
      </div>

      {/* 레이블 */}
      <div
        style={{
          opacity: Math.max(0, labelAppear),
          transform: `translateY(${(1 - labelAppear) * 12}px)`,
          fontSize: type.label,
          fontWeight: 600,
          color: colors.muted,
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const SubscriberScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 2025 데이터
  const netflixSubs = SUBSCRIBERS.find((s) => s.platform === "netflix" && s.year === 2025)!;
  const youtubeSubs = SUBSCRIBERS.find((s) => s.platform === "youtube" && s.year === 2025)!;

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 인사이트 카드
  const insightAppear = spring({ frame: frame - 130, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: layout.padY,
          left: layout.padX,
          right: layout.padX,
          textAlign: "center",
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * 16}px)`,
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            marginBottom: 12,
          }}
        >
          글로벌 유료 가입자 (2025)
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          가입자 격차
        </div>
      </div>

      {/* 듀얼 카운터 */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        {/* 넷플릭스 */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: NETFLIX_COLOR,
              fontFamily: FONT.pretendard,
              marginBottom: 24,
            }}
          >
            NETFLIX
          </div>
          <DualCounter
            targetValue={netflixSubs.subscribersM / 100}
            unit="억 명"
            label={`${netflixSubs.subscribersM}백만 명`}
            color={NETFLIX_COLOR}
            delay={20}
          />
        </div>

        {/* VS 구분자 */}
        <div
          style={{
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.border,
            fontFamily: FONT.pretendard,
          }}
        >
          VS
        </div>

        {/* 유튜브 */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: type.subtitle,
              fontWeight: 900,
              color: YOUTUBE_COLOR,
              fontFamily: FONT.pretendard,
              marginBottom: 24,
            }}
          >
            YOUTUBE PREMIUM
          </div>
          <DualCounter
            targetValue={youtubeSubs.subscribersM / 100}
            unit="억 명"
            label={`${youtubeSubs.subscribersM}백만 명 (Music 포함)`}
            color={YOUTUBE_COLOR}
            delay={35}
          />
        </div>
      </div>

      {/* 인사이트 카드 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, insightAppear),
          transform: `translateY(${(1 - insightAppear) * 20}px)`,
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding: "24px 40px",
          borderLeft: `5px solid ${colors.accent}`,
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            fontSize: type.body,
            fontWeight: 700,
            color: colors.text,
            marginBottom: 8,
          }}
        >
          넷플릭스가 2.6배 더 많은 유료 가입자 보유
        </div>
        <div
          style={{
            fontSize: type.label,
            fontWeight: 500,
            color: colors.muted,
          }}
        >
          유튜브 프리미엄은 YouTube Music 구독자 포함 수치
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
