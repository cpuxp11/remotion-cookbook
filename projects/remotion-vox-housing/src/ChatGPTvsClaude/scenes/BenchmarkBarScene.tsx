// ============================================================
// BenchmarkBarScene — 벤치마크 양방향 바 차트
// 중앙 기준선에서 좌(GPT)/우(Claude) 양방향
// Platform: reels (1080x1920) — 세로형 레이아웃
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
import { FilmGrain } from "../../shared/components";
import { BENCHMARKS, GPT_COLOR, CLAUDE_COLOR } from "../data";

// Reels 세로형 레이아웃 상수 — 파생 상수로 간격 보장 (R2)
// SVG text y = baseline. 간격 공식: gap >= max(fs1, fs2) * 1.3
const W = 1080;
const CENTER_X = W / 2;
const BAR_HEIGHT = 72;
const MAX_BAR_W = 380;

// 텍스트 간격은 getTokens() 값 기준 파생 (reels: body=44, caption=32)
// label baseline → sublabel baseline 간격: max(44, 32) * 1.3 = 57px
// sublabel baseline → bar top 간격: 16px 패딩
const LABEL_TO_SUBLABEL_GAP = 57;  // max(body, caption) * 1.3
const SUBLABEL_TO_BAR_PAD = 16;
const LABEL_BLOCK_H = LABEL_TO_SUBLABEL_GAP + SUBLABEL_TO_BAR_PAD; // 73px: label baseline에서 bar top까지

// 행 높이: label 블록 + bar + 행간 여백
const ROW_GAP = 40;
const ROW_H = LABEL_BLOCK_H + BAR_HEIGHT + ROW_GAP; // 73 + 72 + 40 = 185px

// 시작 Y: 범례(top:480 + ~38px = 518) + 60px 여유 = 578 → label baseline 기준
const START_Y = 580;

// 픽셀 적산 검증:
//   row0 label baseline: 580, sublabel: 580+57=637, bar top: 637+16=653, bar bottom: 725
//   row1 label baseline: 580+185=765, sublabel: 822, bar top: 838, bar bottom: 910
//   row2 label baseline: 580+370=950, sublabel: 1007, bar top: 1023, bar bottom: 1095
//   인사이트 카드 bottom=250 → top=1670 (충분한 여백)

export const BenchmarkBarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const legendAppear = spring({ frame: frame - 20, fps, config: SPRING.smooth });

  // 100% 기준 (모든 값이 백분율이므로 고정 100)
  const MAX_VAL = 100;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>

      {/* ── 타이틀 영역 ── */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 80,
          right: 80,
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
        }}
      >
        {/* 섹션 레이블 */}
        <div
          style={{
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            marginBottom: 12,
          }}
        >
          벤치마크 비교
        </div>

        {/* 메인 타이틀 — 2줄 분리 (div \n은 렌더링 안 됨) */}
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          <span style={{ color: GPT_COLOR }}>GPT</span>
          {" vs "}
          <span style={{ color: CLAUDE_COLOR }}>Claude</span>
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          두뇌 성능 직접 비교
        </div>
      </div>

      {/* ── 범례 ── */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          opacity: Math.max(0, legendAppear),
          fontFamily: FONT.pretendard,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: GPT_COLOR }}
          />
          <span style={{ fontSize: type.label, fontWeight: 700, color: colors.text }}>
            ChatGPT-4o
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: CLAUDE_COLOR }}
          />
          <span style={{ fontSize: type.label, fontWeight: 700, color: colors.text }}>
            Claude Opus 4
          </span>
        </div>
      </div>

      {/* ── 바 차트 SVG ── */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: 1920,
          overflow: "visible",
        }}
        viewBox={`0 0 ${W} 1920`}
      >
        {/* 중앙 세로 기준선 — 첫 bar top부터 마지막 bar bottom까지 */}
        <line
          x1={CENTER_X}
          y1={START_Y + LABEL_TO_SUBLABEL_GAP + SUBLABEL_TO_BAR_PAD - 12}
          x2={CENTER_X}
          y2={START_Y + (BENCHMARKS.length - 1) * ROW_H + LABEL_TO_SUBLABEL_GAP + SUBLABEL_TO_BAR_PAD + BAR_HEIGHT + 12}
          stroke={colors.border}
          strokeWidth={2}
          strokeDasharray="8 6"
          opacity={0.5}
        />

        {BENCHMARKS.map((bench, i) => {
          // 파생 좌표 (매직넘버 없음 — 모든 Y는 상수에서 계산)
          const labelY = START_Y + i * ROW_H;                        // label baseline
          const sublabelY = labelY + LABEL_TO_SUBLABEL_GAP;          // sublabel baseline (57px 아래)
          const barY = sublabelY + SUBLABEL_TO_BAR_PAD;              // bar top (16px 아래)
          const barCenterY = barY + BAR_HEIGHT / 2;                  // bar 세로 중앙

          const barDelay = 30 + i * 12;

          // GPT 바 (왼쪽)
          const gptProgress = Math.max(
            0,
            spring({ frame: frame - barDelay, fps, config: SPRING.snappy })
          );
          const gptW = interpolate(gptProgress, [0, 1], [0, (bench.gpt.value / MAX_VAL) * MAX_BAR_W]);

          // Claude 바 (오른쪽)
          const claudeProgress = Math.max(
            0,
            spring({ frame: frame - barDelay - 6, fps, config: SPRING.snappy })
          );
          const claudeW = interpolate(
            claudeProgress,
            [0, 1],
            [0, (bench.claude.value / MAX_VAL) * MAX_BAR_W]
          );

          const labelOpacity = Math.max(0, gptProgress);

          return (
            <g key={bench.key}>
              {/* 카테고리 레이블 (label baseline) */}
              <text
                x={CENTER_X}
                y={labelY}
                textAnchor="middle"
                fill={colors.text}
                fontSize={type.body}
                fontWeight={800}
                fontFamily={FONT.pretendard}
                opacity={labelOpacity}
              >
                {bench.label}
              </text>
              {/* 벤치마크 서브레이블 (sublabel baseline, 57px 아래) */}
              <text
                x={CENTER_X}
                y={sublabelY}
                textAnchor="middle"
                fill={colors.muted}
                fontSize={type.caption}
                fontWeight={500}
                fontFamily={FONT.pretendard}
                opacity={labelOpacity}
              >
                {bench.sublabel}
              </text>

              {/* GPT 바 (왼쪽 — 중앙에서 왼쪽으로) */}
              <rect
                x={CENTER_X - gptW - 4}
                y={barY}
                width={gptW}
                height={BAR_HEIGHT}
                rx={10}
                fill={GPT_COLOR}
                opacity={0.9}
              />

              {/* GPT 값 레이블 */}
              {gptW > 30 && (
                <text
                  x={CENTER_X - gptW - 16}
                  y={barCenterY + 7}
                  textAnchor="end"
                  fill={GPT_COLOR}
                  fontSize={type.label}
                  fontWeight={900}
                  fontFamily={FONT.pretendard}
                  opacity={labelOpacity}
                >
                  {bench.gpt.display}
                </text>
              )}

              {/* Claude 바 (오른쪽) */}
              <rect
                x={CENTER_X + 4}
                y={barY}
                width={claudeW}
                height={BAR_HEIGHT}
                rx={10}
                fill={CLAUDE_COLOR}
                opacity={0.9}
              />

              {/* Claude 값 레이블 */}
              {claudeW > 30 && (
                <text
                  x={CENTER_X + claudeW + 16}
                  y={barCenterY + 7}
                  textAnchor="start"
                  fill={CLAUDE_COLOR}
                  fontSize={type.label}
                  fontWeight={900}
                  fontFamily={FONT.pretendard}
                  opacity={labelOpacity}
                >
                  {bench.claude.display}
                </text>
              )}

              {/* 승자 배지 (바 위 오른쪽) */}
              {labelOpacity > 0.5 && bench.winner !== "tie" && (
                <text
                  x={bench.winner === "claude" ? CENTER_X + claudeW + 16 : CENTER_X - gptW - 16}
                  y={barY - 8}
                  textAnchor={bench.winner === "claude" ? "start" : "end"}
                  fill={colors.accent}
                  fontSize={type.caption}
                  fontWeight={700}
                  fontFamily={FONT.pretendard}
                  opacity={Math.max(0, spring({ frame: frame - barDelay - 20, fps, config: SPRING.bouncy }))}
                >
                  WIN
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* ── 하단 인사이트 카드 ── */}
      <div
        style={{
          position: "absolute",
          bottom: 300,
          left: 80,
          right: 80,
          opacity: Math.max(
            0,
            spring({ frame: frame - 120, fps, config: SPRING.smooth })
          ),
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding: "24px 32px",
          borderLeft: `4px solid ${CLAUDE_COLOR}`,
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
          코딩 능력은 Claude가 압도적
        </div>
        <div
          style={{
            fontSize: type.label,
            fontWeight: 500,
            color: colors.muted,
          }}
        >
          SWE-bench 기준 {"\u2003"}Claude 72.5% vs GPT 49.0%
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
