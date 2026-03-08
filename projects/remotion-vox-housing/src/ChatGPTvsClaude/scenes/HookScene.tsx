// ============================================================
// HookScene — "GPT vs Claude, 누가 이길까?"
// SplitTextReveal + 양측 로고/이름 등장 + 임팩트 서브라인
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
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { GPT_COLOR, CLAUDE_COLOR } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  // GPT 이름 — 왼쪽에서 슬라이드인
  const gptAppear = spring({ frame: frame - 5, fps, config: SPRING.bouncy });
  const gptX = interpolate(Math.max(0, gptAppear), [0, 1], [-300, 0]);

  // Claude 이름 — 오른쪽에서 슬라이드인
  const claudeAppear = spring({ frame: frame - 18, fps, config: SPRING.bouncy });
  const claudeX = interpolate(Math.max(0, claudeAppear), [0, 1], [300, 0]);

  // VS — 중앙 팝인
  const vsAppear = spring({ frame: frame - 30, fps, config: SPRING.bouncy });

  // 서브 카피
  const subAppear = spring({ frame: frame - 60, fps, config: SPRING.snappy });

  // 하단 임팩트 질문
  const questionAppear = spring({ frame: frame - 90, fps, config: SPRING.snappy });

  // accent 언더라인 (GPT측)
  const barGpt = interpolate(
    Math.max(0, spring({ frame: frame - 110, fps, config: SPRING.smooth })),
    [0, 1], [0, 220]
  );
  // accent 언더라인 (Claude측)
  const barClaude = interpolate(
    Math.max(0, spring({ frame: frame - 120, fps, config: SPRING.smooth })),
    [0, 1], [0, 220]
  );

  // noise 미세 떨림 (VS 배지)
  const wobX = noise2D("vs-wx", frame * 0.04, 0) * 2;
  const wobY = noise2D("vs-wy", 0, frame * 0.04) * 2;

  const W = 1080;
  const CENTER_X = W / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 배경 분할 라인 (중앙 세로) */}
      <div
        style={{
          position: "absolute",
          left: CENTER_X - 1,
          top: 0,
          width: 2,
          height: "100%",
          backgroundColor: colors.border,
          opacity: 0.3,
        }}
      />

      {/* 좌측 GPT 배경 틴트 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: CENTER_X,
          height: "100%",
          backgroundColor: GPT_COLOR,
          opacity: 0.05,
        }}
      />

      {/* 우측 Claude 배경 틴트 */}
      <div
        style={{
          position: "absolute",
          left: CENTER_X,
          top: 0,
          width: CENTER_X,
          height: "100%",
          backgroundColor: CLAUDE_COLOR,
          opacity: 0.05,
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: `250px 80px`,
          gap: 0,
        }}
      >
        {/* AI 대결 레이블 */}
        <div
          style={{
            opacity: Math.max(0, subAppear),
            transform: `translateY(${(1 - Math.max(0, subAppear)) * 12}px)`,
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            marginBottom: 32,
          }}
        >
          AI 대결 2025
        </div>

        {/* GPT vs Claude 헤더 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            marginBottom: 16,
            width: "100%",
          }}
        >
          {/* ChatGPT */}
          <div
            style={{
              transform: `translateX(${gptX}px)`,
              opacity: Math.max(0, gptAppear),
              flex: 1,
              textAlign: "right",
            }}
          >
            <div
              style={{
                fontSize: type.impact,
                fontWeight: 900,
                color: GPT_COLOR,
                fontFamily: FONT.pretendard,
                letterSpacing: "-0.03em",
                lineHeight: 1.0,
              }}
            >
              GPT
            </div>
            <div
              style={{
                fontSize: type.label,
                fontWeight: 600,
                color: GPT_COLOR,
                fontFamily: FONT.pretendard,
                opacity: 0.7,
                marginTop: 4,
              }}
            >
              ChatGPT-4o
            </div>
          </div>

          {/* VS 배지 */}
          <div
            style={{
              transform: `scale(${Math.max(0, vsAppear)}) translate(${wobX}px, ${wobY}px)`,
              opacity: Math.max(0, vsAppear),
              backgroundColor: colors.surface,
              border: `3px solid ${colors.accent}`,
              borderRadius: 12,
              padding: "12px 18px",
              minWidth: 80,
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontSize: type.subtitle,
                fontWeight: 900,
                color: colors.accent,
                fontFamily: FONT.pretendard,
                letterSpacing: "0.05em",
              }}
            >
              VS
            </span>
          </div>

          {/* Claude */}
          <div
            style={{
              transform: `translateX(${claudeX}px)`,
              opacity: Math.max(0, claudeAppear),
              flex: 1,
              textAlign: "left",
            }}
          >
            <div
              style={{
                fontSize: type.impact,
                fontWeight: 900,
                color: CLAUDE_COLOR,
                fontFamily: FONT.pretendard,
                letterSpacing: "-0.03em",
                lineHeight: 1.0,
              }}
            >
              Claude
            </div>
            <div
              style={{
                fontSize: type.label,
                fontWeight: 600,
                color: CLAUDE_COLOR,
                fontFamily: FONT.pretendard,
                opacity: 0.7,
                marginTop: 4,
              }}
            >
              Opus 4
            </div>
          </div>
        </div>

        {/* 두 모델 언더라인 */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            marginBottom: 48,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "flex-end", flex: 1, paddingRight: 54 }}>
            <div
              style={{
                width: barGpt,
                height: 4,
                backgroundColor: GPT_COLOR,
                borderRadius: 2,
              }}
            />
          </div>
          <div style={{ width: 80 }} />
          <div style={{ display: "flex", justifyContent: "flex-start", flex: 1, paddingLeft: 54 }}>
            <div
              style={{
                width: barClaude,
                height: 4,
                backgroundColor: CLAUDE_COLOR,
                borderRadius: 2,
              }}
            />
          </div>
        </div>

        {/* 핵심 질문 — SplitTextReveal */}
        <div
          style={{
            opacity: Math.max(0, questionAppear),
            transform: `translateY(${(1 - Math.max(0, questionAppear)) * 20}px)`,
            width: "100%",
            textAlign: "center",
          }}
        >
          <SplitTextReveal
            text="누가 더 똑똑하고 가성비가 좋을까?"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="reels"
            align="center"
            staggerFrames={5}
            delay={90}
          />
        </div>

        {/* 아래 힌트 */}
        <div
          style={{
            marginTop: 48,
            opacity: Math.max(
              0,
              spring({ frame: frame - 130, fps, config: SPRING.smooth })
            ),
            fontSize: type.body,
            fontWeight: 600,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          코딩 · 추론 · 가격 · 속도 직접 비교
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
