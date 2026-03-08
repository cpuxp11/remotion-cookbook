// ============================================================
// FileActionScene — "내 컴퓨터 파일을" + 3개 액션 카드 stagger
// bouncy spring (damping:8), accent glow pulse
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { FILE_ACTIONS } from "../data";

// 이모지 대신 텍스트 아이콘
const TEXT_ICONS = ["+", "//", "="] as const;

export const FileActionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  // 메인 텍스트 등장
  const mainAppear = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.snappy }));

  // 3개 카드 stagger (bouncy)
  const cardAppears = FILE_ACTIONS.map((_, i) =>
    Math.max(0, spring({ frame: frame - 50 - i * 20, fps, config: SPRING.bouncy }))
  );

  // accent glow pulse (카드 등장 후)
  const glowPhase = Math.max(0, spring({ frame: frame - 130, fps, config: SPRING.smooth }));

  // 서브 텍스트
  const subAppear = Math.max(0, spring({ frame: frame - 200, fps, config: SPRING.smooth }));

  const CARD_W = 380;
  const CARD_H = 240;
  const CARD_GAP = 60;
  const totalW = CARD_W * 3 + CARD_GAP * 2;
  const startX = (layout.width - totalW) / 2;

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
            marginBottom: 60,
            letterSpacing: "-0.02em",
          }}
        >
          내 컴퓨터 파일을
        </div>

        {/* 3개 액션 카드 */}
        <div
          style={{
            display: "flex",
            gap: CARD_GAP,
            marginBottom: 60,
          }}
        >
          {FILE_ACTIONS.map((action, i) => {
            const appear = cardAppears[i];
            const glowIntensity = interpolate(glowPhase, [0, 1], [0, 20]);

            return (
              <div
                key={i}
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  backgroundColor: colors.surface,
                  borderRadius: 20,
                  border: `2px solid ${colors.border}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  opacity: appear,
                  transform: `scale(${0.6 + appear * 0.4}) translateY(${(1 - appear) * 40}px)`,
                  boxShadow: glowPhase > 0.5
                    ? `0 0 ${glowIntensity}px ${colors.accent}44`
                    : "none",
                }}
              >
                {/* 텍스트 아이콘 */}
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 900,
                    color: colors.accent,
                    fontFamily: FONT.mono,
                  }}
                >
                  {TEXT_ICONS[i]}
                </div>

                {/* 레이블 */}
                <div
                  style={{
                    fontSize: type.subtitle,
                    fontWeight: 800,
                    color: colors.text,
                    fontFamily: FONT.pretendard,
                  }}
                >
                  {action.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* 서브 텍스트 */}
        <div
          style={{
            opacity: subAppear,
            transform: `translateY(${(1 - subAppear) * 16}px)`,
            fontSize: type.subtitle,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          내가 아무것도 안 해도
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
