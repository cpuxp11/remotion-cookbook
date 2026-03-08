// ============================================================
// FeatureTableScene — 7개 기능 비교 테이블 (stagger reveal)
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { FEATURES, NETFLIX_COLOR, YOUTUBE_COLOR } from "../data";

export const FeatureTableScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  const COL_LEFT = layout.padX;
  const COL_W = (layout.width - layout.padX * 2) / 3;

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
          기능 비교
        </div>
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          <div
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: NETFLIX_COLOR }}>N</span>
            {" vs "}
            <span style={{ color: YOUTUBE_COLOR }}>YT</span>
            {" — 기능 대결 7라운드"}
          </div>
        </div>
      </div>

      {/* 테이블 헤더 */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: COL_LEFT,
          right: layout.padX,
          display: "flex",
          fontFamily: FONT.pretendard,
          borderBottom: `2px solid ${colors.border}`,
          paddingBottom: 12,
        }}
      >
        <div style={{ width: COL_W, fontSize: type.label, fontWeight: 700, color: colors.muted }}>기능</div>
        <div style={{ width: COL_W, fontSize: type.label, fontWeight: 800, color: NETFLIX_COLOR, textAlign: "center" }}>NETFLIX</div>
        <div style={{ width: COL_W, fontSize: type.label, fontWeight: 800, color: YOUTUBE_COLOR, textAlign: "center" }}>YOUTUBE</div>
      </div>

      {/* 기능 행 */}
      <div
        style={{
          position: "absolute",
          top: 275,
          left: COL_LEFT,
          right: layout.padX,
        }}
      >
        {FEATURES.map((row, i) => {
          const delay = 20 + i * 14;
          const appear = spring({ frame: frame - delay, fps, config: SPRING.snappy });
          const opacity = Math.max(0, appear);
          const translateY = (1 - appear) * 30;

          const winnerColor =
            row.winner === "netflix" ? NETFLIX_COLOR :
            row.winner === "youtube" ? YOUTUBE_COLOR :
            colors.border;

          const badge =
            row.winner === "netflix" ? "N" :
            row.winner === "youtube" ? "YT" :
            "--";

          const ROW_H = 96;

          return (
            <div
              key={row.feature}
              style={{
                opacity,
                transform: `translateY(${translateY}px)`,
                display: "flex",
                alignItems: "center",
                height: ROW_H,
                borderLeft: `4px solid ${winnerColor}`,
                paddingLeft: 16,
                backgroundColor: i % 2 === 0 ? colors.surface : "transparent",
                borderRadius: 8,
                marginBottom: 4,
                fontFamily: FONT.pretendard,
              }}
            >
              {/* 기능명 + 승자 배지 */}
              <div style={{ width: COL_W, display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    fontSize: type.body,
                    fontWeight: 700,
                    color: colors.text,
                  }}
                >
                  {row.feature}
                </span>
                <span
                  style={{
                    fontSize: type.caption,
                    fontWeight: 900,
                    color: winnerColor,
                    backgroundColor: `${winnerColor}22`,
                    borderRadius: 6,
                    padding: "2px 10px",
                    minWidth: 40,
                    textAlign: "center",
                  }}
                >
                  {badge}
                </span>
              </div>

              {/* 넷플릭스 값 */}
              <div
                style={{
                  width: COL_W,
                  textAlign: "center",
                  fontSize: type.label,
                  fontWeight: row.winner === "netflix" ? 800 : 500,
                  color: row.winner === "netflix" ? NETFLIX_COLOR : colors.muted,
                }}
              >
                {row.netflix}
              </div>

              {/* 유튜브 값 */}
              <div
                style={{
                  width: COL_W,
                  textAlign: "center",
                  fontSize: type.label,
                  fontWeight: row.winner === "youtube" ? 800 : 500,
                  color: row.winner === "youtube" ? YOUTUBE_COLOR : colors.muted,
                }}
              >
                {row.youtube}
              </div>
            </div>
          );
        })}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
