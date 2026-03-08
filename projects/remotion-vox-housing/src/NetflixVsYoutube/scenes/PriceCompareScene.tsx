// ============================================================
// PriceCompareScene — 좌우 분할 요금제 카드
// 넷플릭스 3개 / 유튜브 3개 stagger reveal
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { PRICE_PLANS, NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

const netflixPlans = PRICE_PLANS.filter((p) => p.platform === "netflix");
const youtubePlans = PRICE_PLANS.filter((p) => p.platform === "youtube");

interface PlanCardProps {
  name: string;
  priceKRW: number;
  resolution: string;
  screens: number;
  hasAds: boolean;
  note?: string;
  color: string;
  index: number;
  side: "left" | "right";
}

const PlanCard: React.FC<PlanCardProps> = ({
  name, priceKRW, resolution, screens, hasAds, note, color, index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const delay = 25 + index * 12;
  const appear = spring({ frame: frame - delay, fps, config: SPRING.snappy });
  const opacity = Math.max(0, appear);
  const translateY = (1 - appear) * 40;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: "28px 32px",
        borderLeft: `5px solid ${color}`,
        marginBottom: 20,
        fontFamily: FONT.pretendard,
      }}
    >
      {/* 플랜명 + 광고 뱃지 */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <span
          style={{
            fontSize: type.body,
            fontWeight: 800,
            color: colors.text,
          }}
        >
          {name}
        </span>
        {hasAds && (
          <span
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.muted,
              backgroundColor: colors.bgLight,
              borderRadius: 6,
              padding: "2px 10px",
            }}
          >
            광고 포함
          </span>
        )}
      </div>

      {/* 가격 */}
      <div
        style={{
          fontSize: type.subtitle,
          fontWeight: 900,
          color: color,
          marginBottom: 10,
          letterSpacing: "-0.02em",
        }}
      >
        {priceKRW.toLocaleString("ko-KR")}
        <span style={{ fontSize: type.label, fontWeight: 500, color: colors.muted, marginLeft: 4 }}>
          원/월
        </span>
      </div>

      {/* 스펙 */}
      <div
        style={{
          display: "flex",
          gap: 20,
          fontSize: type.caption,
          fontWeight: 500,
          color: colors.muted,
        }}
      >
        <span>{resolution}</span>
        <span>동시 {screens}대</span>
        {note && (
          <span style={{ color: colors.accent, fontWeight: 700 }}>{note}</span>
        )}
      </div>
    </div>
  );
};

export const PriceCompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 타이틀
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 중앙 분리선
  const lineH = interpolate(
    spring({ frame: frame - 15, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 700]
  );

  const CENTER_X = layout.width / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: layout.padY,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * 16}px)`,
          textAlign: "center",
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
          요금제 비교 (한국, 2025)
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          <span style={{ color: NETFLIX_COLOR }}>넷플릭스</span>
          {" vs "}
          <span style={{ color: YOUTUBE_COLOR }}>유튜브 프리미엄</span>
        </div>
      </div>

      {/* 중앙 분리선 */}
      <div
        style={{
          position: "absolute",
          left: CENTER_X - 1,
          top: 230,
          width: 2,
          height: lineH,
          backgroundColor: colors.border,
          borderRadius: 1,
        }}
      />

      {/* 넷플릭스 컬럼 (좌) */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: layout.padX,
          width: CENTER_X - layout.padX - 40,
        }}
      >
        {/* 헤더 */}
        <div
          style={{
            fontSize: type.subtitle,
            fontWeight: 900,
            color: NETFLIX_COLOR,
            fontFamily: FONT.pretendard,
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          NETFLIX
        </div>

        {netflixPlans.map((plan, i) => (
          <PlanCard
            key={plan.name}
            name={plan.name}
            priceKRW={plan.priceKRW}
            resolution={plan.resolution}
            screens={plan.screens}
            hasAds={plan.hasAds}
            note={plan.note}
            color={NETFLIX_COLOR}
            index={i}
            side="left"
          />
        ))}
      </div>

      {/* 유튜브 컬럼 (우) */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: CENTER_X + 40,
          right: layout.padX,
        }}
      >
        {/* 헤더 */}
        <div
          style={{
            fontSize: type.subtitle,
            fontWeight: 900,
            color: YOUTUBE_COLOR,
            fontFamily: FONT.pretendard,
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          YOUTUBE PREMIUM
        </div>

        {youtubePlans.map((plan, i) => (
          <PlanCard
            key={plan.name}
            name={plan.name}
            priceKRW={plan.priceKRW}
            resolution={plan.resolution}
            screens={plan.screens}
            hasAds={plan.hasAds}
            note={plan.note}
            color={YOUTUBE_COLOR}
            index={i}
            side="right"
          />
        ))}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
