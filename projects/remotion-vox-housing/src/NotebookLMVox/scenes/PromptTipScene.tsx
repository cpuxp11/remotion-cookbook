// ============================================================
// PromptTipScene — 프롬프트 카드 + 결과 (270f = 9s)
// Dense: title+bar → prompt card → typing effect → result badges → arrow → callout → wobble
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
import { TIP_PROMPT, TIP_RESULTS, NLM_COLOR } from "../data";

export const PromptTipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // Phase 1 (f0-25): Title + accent bar
  const captionAppear = spring({ frame: frame - 0, fps, config: SPRING.snappy });
  const barW = interpolate(
    Math.max(0, spring({ frame: frame - 15, fps, config: SPRING.smooth })),
    [0, 1],
    [0, 200],
  );

  // Phase 2 (f25-70): Prompt card appears
  const promptAppear = spring({ frame: frame - 25, fps, config: SPRING.bouncy });
  const promptWobble = noise2D("prompt", frame * 0.02, 0) * 1.5;

  // Phase 3 (f70-110): Typing effect — char count interpolation
  const typingProgress = interpolate(
    frame - 65,
    [0, 40],
    [0, TIP_PROMPT.length],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const visibleText = TIP_PROMPT.slice(0, Math.floor(typingProgress));
  const showCursor = frame > 65 && frame < 115 && Math.floor(frame / 4) % 2 === 0;

  // Phase 4 (f100-140): Three result badges stagger
  const resultBaseDelay = 100;

  // Phase 5 (f140-180): Arrow from prompt to results
  const arrowAppear = spring({ frame: frame - 135, fps, config: SPRING.smooth });

  // Phase 6 (f180-220): Bottom callout
  const calloutAppear = spring({ frame: frame - 175, fps, config: SPRING.bouncy });
  const calloutWobbleX = noise2D("callout-x", frame * 0.03, 0) * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "50px 120px",
        }}
      >
        {/* Caption */}
        <div
          style={{
            opacity: Math.max(0, captionAppear),
            transform: `translateY(${(1 - Math.max(0, captionAppear)) * 12}px)`,
            fontSize: type.caption,
            fontWeight: 700,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            marginBottom: 10,
          }}
        >
          PRO TIP
        </div>

        {/* Title */}
        <div style={{ marginBottom: 10 }}>
          <SplitTextReveal
            text="AI에게 역으로 질문하기"
            fontSize={type.title}
            fontWeight={900}
            color={colors.text}
            theme="dark"
            platform="youtube"
            delay={5}
          />
        </div>

        {/* Accent bar */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 28,
          }}
        />

        {/* Prompt card with typing effect */}
        <div
          style={{
            opacity: Math.max(0, promptAppear),
            transform: `translateY(${(1 - Math.max(0, promptAppear)) * 25}px) rotate(${frame > 110 ? promptWobble : 0}deg)`,
            backgroundColor: colors.surface,
            borderRadius: 18,
            padding: "28px 36px",
            maxWidth: 1200,
            width: "100%",
            borderLeft: `6px solid ${colors.accent}`,
            fontFamily: FONT.pretendard,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.accent,
              letterSpacing: "0.08em",
              marginBottom: 12,
            }}
          >
            PROMPT
          </div>
          <div
            style={{
              fontSize: type.body * 0.9,
              fontWeight: 600,
              color: colors.text,
              lineHeight: 1.6,
              minHeight: type.body * 2.5,
            }}
          >
            &ldquo;{frame > 65 ? visibleText : ""}{showCursor ? "|" : ""}{frame >= 115 ? TIP_PROMPT.slice(Math.floor(typingProgress)) : ""}&rdquo;
          </div>
        </div>

        {/* Arrow indicator */}
        <div
          style={{
            opacity: Math.max(0, arrowAppear),
            marginBottom: 16,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <svg width="40" height="32" viewBox="0 0 40 32">
            <line
              x1="20" y1="0" x2="20" y2="24"
              stroke={NLM_COLOR}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="24"
              strokeDashoffset={24 * (1 - Math.max(0, arrowAppear))}
            />
            <polygon
              points="12,20 20,32 28,20"
              fill={NLM_COLOR}
              opacity={Math.max(0, arrowAppear) > 0.7 ? 1 : 0}
            />
          </svg>
          <span
            style={{
              opacity: Math.max(0, arrowAppear),
              fontSize: type.caption,
              fontWeight: 700,
              color: NLM_COLOR,
              fontFamily: FONT.pretendard,
            }}
          >
            AI가 알려줍니다
          </span>
        </div>

        {/* Result badges */}
        <div
          style={{
            display: "flex",
            gap: 24,
            width: "100%",
            maxWidth: 1200,
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          {TIP_RESULTS.map((result, i) => {
            const resultAppear = spring({
              frame: frame - resultBaseDelay - i * 10,
              fps,
              config: SPRING.bouncy,
            });
            const wobbleY = noise2D(`res-${i}`, i, frame * 0.025) * 2;

            return (
              <div
                key={result}
                style={{
                  opacity: Math.max(0, resultAppear),
                  transform: `scale(${0.7 + Math.max(0, resultAppear) * 0.3}) translateY(${(1 - Math.max(0, resultAppear)) * 16 + (frame > 220 ? wobbleY : 0)}px)`,
                  backgroundColor: `${NLM_COLOR}15`,
                  borderRadius: 14,
                  padding: "22px 28px",
                  flex: 1,
                  textAlign: "center",
                  fontFamily: FONT.pretendard,
                  borderTop: `4px solid ${NLM_COLOR}`,
                }}
              >
                <div
                  style={{
                    fontSize: type.subtitle * 0.8,
                    fontWeight: 900,
                    color: NLM_COLOR,
                    marginBottom: 8,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  style={{
                    fontSize: type.body * 0.9,
                    fontWeight: 700,
                    color: colors.text,
                  }}
                >
                  {result}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom callout */}
        <div
          style={{
            opacity: Math.max(0, calloutAppear),
            transform: `scale(${0.85 + Math.max(0, calloutAppear) * 0.15}) translateX(${calloutWobbleX}px)`,
            backgroundColor: colors.surface,
            borderRadius: 14,
            padding: "14px 32px",
            borderTop: `4px solid ${colors.accent}`,
            fontFamily: FONT.pretendard,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: type.body * 0.9,
              fontWeight: 700,
              color: colors.accent,
            }}
          >
            어떤 질문을 할지 모를 때 → AI에게 역질문!
          </span>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
