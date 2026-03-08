// ============================================================
// HookScene — "ChatGPT로 충분하지 않나요?"
// Cool 배경, 대형 텍스트 bounce 등장 → 서브 텍스트 fade-in
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { HOOK_STAT } from "../data";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 메인 텍스트 bounce 등장
  const mainScale = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.bouncy }));
  const mainOpacity = Math.max(0, spring({ frame: frame - 8, fps, config: SPRING.smooth }));

  // 서브 텍스트 fade-in
  const subAppear = Math.max(0, spring({ frame: frame - 60, fps, config: SPRING.smooth }));

  // 출처 등장
  const sourceAppear = Math.max(0, spring({ frame: frame - 100, fps, config: SPRING.smooth }));

  // 컨텍스트 텍스트
  const contextAppear = Math.max(0, spring({ frame: frame - 130, fps, config: SPRING.snappy }));

  // accent 언더라인
  const lineWidth = Math.max(0, spring({ frame: frame - 90, fps, config: SPRING.smooth })) * 400;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* 메인 훅 텍스트 */}
        <div
          style={{
            fontSize: type.impact,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            textAlign: "center",
            transform: `scale(${0.5 + mainScale * 0.5})`,
            opacity: mainOpacity,
            marginBottom: 40,
          }}
        >
          ChatGPT로 충분하지 않나요?
        </div>

        {/* accent 언더라인 */}
        <div
          style={{
            width: lineWidth,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* 서브: 해커톤 결과 */}
        <div
          style={{
            opacity: subAppear,
            transform: `translateY(${(1 - subAppear) * 20}px)`,
            textAlign: "center",
            fontFamily: FONT.pretendard,
            marginBottom: 16,
          }}
        >
          <span
            style={{
              fontSize: type.title,
              fontWeight: 900,
              color: colors.accent,
            }}
          >
            {HOOK_STAT.number}
          </span>
          <span
            style={{
              fontSize: type.body,
              fontWeight: 500,
              color: colors.sub,
              marginLeft: 20,
            }}
          >
            {HOOK_STAT.description.replace("\n", " ")}
          </span>
        </div>

        {/* 컨텍스트 */}
        <div
          style={{
            opacity: contextAppear,
            transform: `translateY(${(1 - contextAppear) * 16}px)`,
            fontSize: type.subtitle,
            fontWeight: 700,
            color: colors.text,
            fontFamily: FONT.pretendard,
            textAlign: "center",
            marginTop: 32,
          }}
        >
          {HOOK_STAT.context}
        </div>

        {/* 출처 */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            opacity: sourceAppear * 0.6,
            fontSize: type.caption,
            fontWeight: 500,
            color: colors.muted,
            fontFamily: FONT.pretendard,
          }}
        >
          {HOOK_STAT.source}
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
