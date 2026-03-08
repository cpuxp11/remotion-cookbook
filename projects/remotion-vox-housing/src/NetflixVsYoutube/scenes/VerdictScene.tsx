// ============================================================
// VerdictScene — "콘텐츠 구매 vs 경험 구매"
// 좌: 넷플릭스 카드 / 우: 유튜브 카드 / 아래: 결론
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

interface VerdictCardProps {
  platform: string;
  color: string;
  headline: string;
  tagline: string;
  points: string[];
  delay: number;
  side: "left" | "right";
}

const VerdictCard: React.FC<VerdictCardProps> = ({
  platform, color, headline, tagline, points, delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const appear = spring({ frame: frame - delay, fps, config: SPRING.snappy });
  const opacity = Math.max(0, appear);
  const translateY = (1 - appear) * 50;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: "36px 40px",
        borderTop: `6px solid ${color}`,
        fontFamily: FONT.pretendard,
        flex: 1,
      }}
    >
      {/* 플랫폼명 */}
      <div
        style={{
          fontSize: type.label,
          fontWeight: 800,
          color,
          letterSpacing: "0.12em",
          marginBottom: 16,
        }}
      >
        {platform}
      </div>

      {/* 헤드라인 */}
      <div
        style={{
          fontSize: type.subtitle,
          fontWeight: 900,
          color: colors.text,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          marginBottom: 12,
        }}
      >
        {headline}
      </div>

      {/* 태그라인 */}
      <div
        style={{
          fontSize: type.body,
          fontWeight: 500,
          color: colors.muted,
          marginBottom: 28,
        }}
      >
        {tagline}
      </div>

      {/* 포인트 목록 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {points.map((pt, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <span
              style={{
                fontSize: type.body,
                fontWeight: 900,
                color,
                lineHeight: 1.3,
                flexShrink: 0,
              }}
            >
              ▸
            </span>
            <span
              style={{
                fontSize: type.body,
                fontWeight: 500,
                color: colors.sub,
                lineHeight: 1.4,
              }}
            >
              {pt}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const VerdictScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const conclusionAppear = spring({ frame: frame - 130, fps, config: SPRING.smooth });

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
          최종 판정
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          어떤 구독이 당신에게 맞는가?
        </div>
      </div>

      {/* 듀얼 카드 */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: layout.padX,
          right: layout.padX,
          display: "flex",
          gap: 32,
          height: 580,
        }}
      >
        <VerdictCard
          platform="NETFLIX"
          color={NETFLIX_COLOR}
          headline="콘텐츠 구매"
          tagline="정해진 것을 제대로 보고 싶다면"
          points={[
            "오리지널 시리즈 597편/년",
            "광고 없는 몰입감 있는 시청",
            "한국 콘텐츠 연 8,000억원 투자",
            "스탠다드 13,500원 — 압도적 가성비",
          ]}
          delay={25}
          side="left"
        />

        <VerdictCard
          platform="YOUTUBE PREMIUM"
          color={YOUTUBE_COLOR}
          headline="경험 구매"
          tagline="유튜브를 이미 즐기고 있다면"
          points={[
            "유튜브 뮤직 무제한 포함",
            "광고 제거 + 백그라운드 재생",
            "전 세계 크리에이터 콘텐츠",
            "가족 최대 5인 동시 시청",
          ]}
          delay={40}
          side="right"
        />
      </div>

      {/* 결론 카드 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, conclusionAppear),
          transform: `translateY(${(1 - conclusionAppear) * 20}px)`,
          backgroundColor: colors.bgLight,
          borderRadius: 16,
          padding: "24px 40px",
          borderLeft: `5px solid ${colors.accent}`,
          fontFamily: FONT.pretendard,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: type.body,
            fontWeight: 700,
            color: colors.text,
          }}
        >
          둘 다 쓰는 당신 — 월{" "}
          <span style={{ color: colors.accent, fontWeight: 900 }}>28,400원</span>
          을 내고 있습니다
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
