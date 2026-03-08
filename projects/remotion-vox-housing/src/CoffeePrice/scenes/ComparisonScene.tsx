// ============================================================
// ComparisonScene — 프랜차이즈 3개 비교
// @remotion/layout-utils fitText — 이름 길이 자동 크기 조절
// WaffleChart 공유 컴포넌트 — 각 가격 비율 시각화
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fitText } from "@remotion/layout-utils";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { WaffleChart, FilmGrain } from "../../shared/components";
import { FRANCHISE_COMPARISON } from "../data";

const BRANDS = FRANCHISE_COMPARISON as unknown as {
  name: string;
  price: number;
  color: string;
  waffle: number;
}[];

// fitText는 컴포넌트 바깥에서 호출하면 안 됨 (폰트 로드 타이밍 이슈)
// 각 브랜드 카드 내부에서 처리
const BrandCard: React.FC<{
  brand: (typeof BRANDS)[number];
  index: number;
  frame: number;
  fps: number;
}> = ({ brand, index, frame, fps }) => {
  const { colors, type } = getTokens("dark", "youtube");

  const cardAppear = spring({
    frame: frame - 20 - index * 18,
    fps,
    config: SPRING.snappy,
  });

  // fitText: 브랜드 이름이 길어도 240px 안에 맞춤
  const { fontSize: nameFontSize } = fitText({
    text: brand.name,
    withinWidth: 280,
    fontFamily: FONT.pretendard,
    fontWeight: "900",
  });

  // 가격 바 너비 애니메이션 (최대 가격 기준 비율)
  const maxPrice = BRANDS[0].price;
  const barRatio = brand.price / maxPrice;
  const barWidth = interpolate(
    Math.max(0, cardAppear),
    [0, 1],
    [0, barRatio * 520]
  );

  // WaffleChart delay
  const waffleDelay = 30 + index * 18;

  return (
    <div
      style={{
        opacity: Math.max(0, cardAppear),
        transform: `translateX(${(1 - Math.max(0, cardAppear)) * 40}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: "32px 36px",
        backgroundColor: colors.surface,
        borderRadius: 16,
        borderLeft: `6px solid ${brand.color}`,
      }}
    >
      {/* 브랜드 이름 — fitText 자동 크기 */}
      <div
        style={{
          fontSize: Math.min(nameFontSize, type.subtitle),
          fontWeight: 900,
          color: colors.text,
          fontFamily: FONT.pretendard,
          display: "inline-block",
          whiteSpace: "pre" as const,
          lineHeight: 1.1,
        }}
      >
        {brand.name}
      </div>

      {/* 가격 */}
      <div
        style={{
          fontSize: type.impact,
          fontWeight: 900,
          color: brand.color,
          fontFamily: FONT.pretendard,
          lineHeight: 1,
          letterSpacing: "-0.03em",
        }}
      >
        {brand.price.toLocaleString("ko-KR")}
        <span
          style={{
            fontSize: type.label,
            fontWeight: 600,
            color: colors.muted,
            marginLeft: 8,
          }}
        >
          원
        </span>
      </div>

      {/* 가격 비율 바 */}
      <div
        style={{
          height: 8,
          backgroundColor: colors.bgLight ?? "#1A1A1A",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: barWidth,
            height: "100%",
            backgroundColor: brand.color,
            borderRadius: 4,
          }}
        />
      </div>

      {/* WaffleChart */}
      <WaffleChart
        total={50}
        highlighted={brand.waffle}
        gridCols={10}
        cellSize={32}
        theme="dark"
        platform="youtube"
        delay={waffleDelay}
      />
    </div>
  );
};

export const ComparisonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill style={{ padding: "80px 160px", display: "flex", flexDirection: "column" }}>

        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 20}px)`,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
              marginBottom: 12,
            }}
          >
            프랜차이즈 비교
          </div>
          <div
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              fontFamily: FONT.pretendard,
              letterSpacing: "-0.02em",
            }}
          >
            같은 커피, 다른{" "}
            <span style={{ color: colors.accent }}>가격</span>
          </div>
        </div>

        {/* 브랜드 카드 3개 */}
        <div style={{ display: "flex", gap: 40, flex: 1, alignItems: "stretch" }}>
          {BRANDS.map((brand, i) => (
            <div key={brand.name} style={{ flex: 1 }}>
              <BrandCard brand={brand} index={i} frame={frame} fps={fps} />
            </div>
          ))}
        </div>

        {/* 하단 출처 */}
        <div
          style={{
            marginTop: 32,
            fontSize: type.caption,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          * 아메리카노 기준 / 2025년 1월 기준
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
