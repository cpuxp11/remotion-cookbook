// ============================================================
// RentCompareScene — 월세 좌우 카드 비교 + WaffleChart
// 좌=서울, 우=도쿄, 각 카드 안에 금액 + WaffleChart 통합
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { WaffleChart, FilmGrain } from "../../shared/components";
import { SEOUL_COLOR, TOKYO_COLOR } from "../data";

export const RentCompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 타이틀
  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 서울 카드 (왼쪽에서 등장)
  const seoulAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });
  const seoulX = interpolate(Math.max(0, seoulAppear), [0, 1], [-60, 0]);

  // 도쿄 카드 (오른쪽에서 등장)
  const tokyoAppear = spring({ frame: frame - 35, fps, config: SPRING.snappy });
  const tokyoX = interpolate(Math.max(0, tokyoAppear), [0, 1], [60, 0]);

  // VS
  const vsAppear = spring({ frame: frame - 50, fps, config: SPRING.bouncy });

  // 하단 인사이트
  const insightAppear = spring({ frame: frame - 130, fps, config: SPRING.smooth });

  // 중앙 구분선
  const lineH = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 500]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 120px",
        }}
      >
        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.12em",
              marginBottom: 12,
            }}
          >
            시내 1룸 월세 비교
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
            월세는 놀랍도록{" "}
            <span style={{ color: colors.accent }}>같다</span>
          </div>
        </div>

        {/* 카드 영역 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 60,
            flex: 1,
          }}
        >
          {/* 서울 카드 */}
          <div
            style={{
              opacity: Math.max(0, seoulAppear),
              transform: `translateX(${seoulX}px)`,
              backgroundColor: colors.surface,
              borderRadius: 24,
              padding: "48px 56px",
              minWidth: 420,
              textAlign: "center",
              fontFamily: FONT.pretendard,
              borderTop: `6px solid ${SEOUL_COLOR}`,
            }}
          >
            <div
              style={{
                fontSize: type.label,
                fontWeight: 700,
                color: SEOUL_COLOR,
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              SEOUL
            </div>
            <div
              style={{
                fontSize: type.impact * 0.85,
                fontWeight: 900,
                color: colors.text,
                letterSpacing: "-0.03em",
                marginBottom: 8,
              }}
            >
              124만원
            </div>
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 700,
                color: SEOUL_COLOR,
                marginBottom: 32,
              }}
            >
              $875 /월
            </div>

            {/* WaffleChart */}
            <WaffleChart
              total={100}
              highlighted={34}
              label="월급 중 월세"
              gridCols={10}
              theme="dark"
              platform="youtube"
              delay={60}
            />
            <div
              style={{
                marginTop: 16,
                fontSize: type.body,
                fontWeight: 700,
                color: colors.muted,
              }}
            >
              월급의 <span style={{ color: SEOUL_COLOR }}>33.6%</span>
            </div>
          </div>

          {/* 중앙: VS + 구분선 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 3,
                height: lineH * 0.4,
                backgroundColor: colors.border,
                borderRadius: 2,
              }}
            />
            <div
              style={{
                opacity: Math.max(0, vsAppear),
                transform: `scale(${Math.max(0, vsAppear)})`,
                fontSize: type.subtitle,
                fontWeight: 900,
                color: colors.accent,
                fontFamily: FONT.pretendard,
              }}
            >
              VS
            </div>
            <div
              style={{
                width: 3,
                height: lineH * 0.4,
                backgroundColor: colors.border,
                borderRadius: 2,
              }}
            />
          </div>

          {/* 도쿄 카드 */}
          <div
            style={{
              opacity: Math.max(0, tokyoAppear),
              transform: `translateX(${tokyoX}px)`,
              backgroundColor: colors.surface,
              borderRadius: 24,
              padding: "48px 56px",
              minWidth: 420,
              textAlign: "center",
              fontFamily: FONT.pretendard,
              borderTop: `6px solid ${TOKYO_COLOR}`,
            }}
          >
            <div
              style={{
                fontSize: type.label,
                fontWeight: 700,
                color: TOKYO_COLOR,
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              TOKYO
            </div>
            <div
              style={{
                fontSize: type.impact * 0.85,
                fontWeight: 900,
                color: colors.text,
                letterSpacing: "-0.03em",
                marginBottom: 8,
              }}
            >
              13만엔
            </div>
            <div
              style={{
                fontSize: type.subtitle,
                fontWeight: 700,
                color: TOKYO_COLOR,
                marginBottom: 32,
              }}
            >
              $869 /월
            </div>

            {/* WaffleChart */}
            <WaffleChart
              total={100}
              highlighted={32}
              label="월급 중 월세"
              gridCols={10}
              theme="dark"
              platform="youtube"
              delay={75}
            />
            <div
              style={{
                marginTop: 16,
                fontSize: type.body,
                fontWeight: 700,
                color: colors.muted,
              }}
            >
              월급의 <span style={{ color: TOKYO_COLOR }}>31.5%</span>
            </div>
          </div>
        </div>

        {/* 하단 인사이트 */}
        <div
          style={{
            opacity: Math.max(0, insightAppear),
            transform: `translateY(${(1 - Math.max(0, insightAppear)) * 16}px)`,
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: "16px 32px",
            fontFamily: FONT.pretendard,
            marginTop: 16,
          }}
        >
          <span style={{ fontSize: type.body, color: colors.muted }}>
            USD 환산 차이 단 <span style={{ color: colors.accent, fontWeight: 800 }}>$6</span>
            {" "}— 둘 다 30% 이상 주거비 부담
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
