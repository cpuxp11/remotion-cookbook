// ============================================================
// LimitScene — ChatGPT 한계: "알려줍니다 → 직접 해야 합니다"
// 좌측에 ChatGPT 레이블, 화살표 등장, 하단 보조 설명 stagger
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { COMPARISON } from "../data";

export const LimitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  const data = COMPARISON.chatgpt;

  // ChatGPT 레이블 등장
  const labelAppear = Math.max(0, spring({ frame: frame - 10, fps, config: SPRING.snappy }));

  // 태그라인 "알려줍니다"
  const tagAppear = Math.max(0, spring({ frame: frame - 30, fps, config: SPRING.bouncy }));

  // 화살표 등장
  const arrowAppear = Math.max(0, spring({ frame: frame - 70, fps, config: SPRING.snappy }));
  const arrowX = interpolate(arrowAppear, [0, 1], [-40, 0]);

  // "직접 해야 합니다" 등장
  const resultAppear = Math.max(0, spring({ frame: frame - 90, fps, config: SPRING.snappy }));

  // 하단 보조 설명 stagger
  const subLines = data.sub.split("\n");
  const subAppears = subLines.map((_, i) =>
    Math.max(0, spring({ frame: frame - 140 - i * 12, fps, config: SPRING.smooth }))
  );

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingLeft: layout.padX,
          paddingRight: layout.padX,
        }}
      >
        {/* ChatGPT 레이블 */}
        <div
          style={{
            opacity: labelAppear,
            transform: `translateX(${(1 - labelAppear) * -30}px)`,
            fontSize: type.label,
            fontWeight: 700,
            color: colors.muted,
            fontFamily: FONT.pretendard,
            letterSpacing: "0.08em",
            marginBottom: 24,
          }}
        >
          {data.label}
        </div>

        {/* 메인 흐름: 알려줍니다 → 직접 해야 합니다 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* 알려줍니다 */}
          <div
            style={{
              opacity: tagAppear,
              transform: `scale(${0.7 + tagAppear * 0.3})`,
              fontSize: type.title,
              fontWeight: 900,
              color: colors.text,
              fontFamily: FONT.pretendard,
            }}
          >
            {data.tagline}
          </div>

          {/* 화살표 */}
          <div
            style={{
              opacity: arrowAppear,
              transform: `translateX(${arrowX}px)`,
              fontSize: type.subtitle,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: FONT.pretendard,
            }}
          >
            {">"}
          </div>

          {/* 직접 해야 합니다 */}
          <div
            style={{
              opacity: resultAppear,
              transform: `translateY(${(1 - resultAppear) * 20}px)`,
              fontSize: type.title,
              fontWeight: 900,
              color: colors.danger,
              fontFamily: FONT.pretendard,
            }}
          >
            직접 해야 합니다
          </div>
        </div>

        {/* 하단 보조 설명 stagger */}
        {subLines.map((line, i) => (
          <div
            key={i}
            style={{
              opacity: subAppears[i],
              transform: `translateX(${(1 - subAppears[i]) * 20}px)`,
              fontSize: type.body,
              fontWeight: 500,
              color: colors.sub,
              fontFamily: FONT.pretendard,
              lineHeight: 1.6,
              marginBottom: 8,
            }}
          >
            {line}
          </div>
        ))}
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
