// ============================================================
// HookScene — "시간 없는데 콘텐츠 올려야 할 때?"
// 긴급함 + 공감 훅, 큰 텍스트 중심
// Platform: reels (1080x1920)
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { TIP_COLORS } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  // 시계 아이콘 등장
  const clockAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });
  const clockScale = Math.max(0, clockAppear);

  // "시간 없는데" 등장
  const line1Appear = spring({ frame: frame - 20, fps, config: SPRING.snappy });

  // "콘텐츠 올려야 할 때?" 등장
  const line2Appear = spring({ frame: frame - 35, fps, config: SPRING.snappy });

  // 서브 카피
  const subAppear = spring({ frame: frame - 65, fps, config: SPRING.smooth });

  // 하단 팁 갯수 배지
  const badgeAppear = spring({ frame: frame - 85, fps, config: SPRING.bouncy });

  // 긴급 펄스 (배경)
  const pulse = Math.sin(frame * 0.08) * 0.02 + 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 긴급 배경 펄스 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: TIP_COLORS.tip1,
          opacity: pulse,
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "250px 80px",
        }}
      >
        {/* 시계 이모지 */}
        <div
          style={{
            transform: `scale(${clockScale})`,
            fontSize: 120,
            marginBottom: 40,
            lineHeight: 1,
          }}
        >
          ⏰
        </div>

        {/* 메인 타이틀 — 시간 없는데 */}
        <div
          style={{
            opacity: Math.max(0, line1Appear),
            transform: `translateY(${(1 - Math.max(0, line1Appear)) * 30}px)`,
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}
        >
          시간 없는데
        </div>

        {/* 메인 타이틀 — 콘텐츠 올려야 할 때? */}
        <div
          style={{
            opacity: Math.max(0, line2Appear),
            transform: `translateY(${(1 - Math.max(0, line2Appear)) * 30}px)`,
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            marginBottom: 48,
          }}
        >
          콘텐츠 올려야 할 때?
        </div>

        {/* 서브 카피 */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            transform: `translateY(${(1 - Math.max(0, subAppear)) * 12}px)`,
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            lineHeight: 1.5,
            marginBottom: 40,
          }}
        >
          날먹이지만 좋은 콘텐츠 만드는 법
        </div>

        {/* 팁 갯수 배지 */}
        <div
          style={{
            opacity: Math.max(0, badgeAppear),
            transform: `scale(${0.8 + Math.max(0, badgeAppear) * 0.2})`,
            backgroundColor: colors.accent,
            borderRadius: 40,
            padding: "16px 40px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: type.body,
              fontWeight: 900,
              color: "#000",
              fontFamily: FONT.pretendard,
            }}
          >
            3가지 꿀팁
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
