// ============================================================
// CompareScene — SplitScreen: 좌 "ChatGPT 알려줌" / 우 "Claude Code 직접 함"
// "직접"에 accent glow + underline, 서브: "내 컴퓨터에서, 지금 바로"
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { COMPARISON } from "../data";

export const CompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  const chatgpt = COMPARISON.chatgpt;
  const claude = COMPARISON.claudeCode;

  // 왼쪽 등장
  const leftAppear = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.smooth }));

  // 구분선
  const dividerAppear = Math.max(0, spring({ frame: frame - 30, fps, config: SPRING.snappy }));
  const dividerHeight = interpolate(dividerAppear, [0, 1], [0, layout.height * 0.6]);

  // 오른쪽 등장
  const rightAppear = Math.max(0, spring({ frame: frame - 40, fps, config: SPRING.snappy }));

  // "직접" glow pulse
  const glowPulse = Math.max(0, spring({ frame: frame - 80, fps, config: SPRING.bouncy }));

  // 서브 텍스트 등장
  const subAppear = Math.max(0, spring({ frame: frame - 120, fps, config: SPRING.smooth }));

  const halfW = layout.width / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 왼쪽: ChatGPT */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: halfW,
          height: layout.height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: leftAppear,
        }}
      >
        <div
          style={{
            fontSize: type.label,
            fontWeight: 700,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.06em",
            marginBottom: 24,
          }}
        >
          {chatgpt.label}
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.sub,
            fontFamily: FONT.pretendard,
          }}
        >
          {chatgpt.tagline}
        </div>
      </div>

      {/* 구분선 */}
      <div
        style={{
          position: "absolute",
          left: halfW - 2,
          top: (layout.height - dividerHeight) / 2,
          width: 4,
          height: dividerHeight,
          backgroundColor: colors.accent,
          borderRadius: 2,
        }}
      />

      {/* 오른쪽: Claude Code */}
      <div
        style={{
          position: "absolute",
          left: halfW,
          top: 0,
          width: halfW,
          height: layout.height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: rightAppear,
          transform: `translateX(${(1 - rightAppear) * 40}px)`,
        }}
      >
        <div
          style={{
            fontSize: type.label,
            fontWeight: 700,
            color: colors.accent,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.06em",
            marginBottom: 24,
          }}
        >
          {claude.label}
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            position: "relative",
          }}
        >
          {/* "직접" 글로우 */}
          <span
            style={{
              color: colors.accent,
              textShadow: `0 0 ${glowPulse * 30}px ${colors.accent}88`,
              textDecoration: "underline",
              textDecorationColor: colors.accent,
              textUnderlineOffset: "8px",
              textDecorationThickness: "4px",
            }}
          >
            직접
          </span>
          <span> 해줍니다</span>
        </div>

        {/* 서브 */}
        <div
          style={{
            marginTop: 32,
            opacity: subAppear,
            transform: `translateY(${(1 - subAppear) * 16}px)`,
            fontSize: type.body,
            fontWeight: 600,
            color: colors.sub,
            fontFamily: FONT.pretendard,
          }}
        >
          {claude.sub}
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
