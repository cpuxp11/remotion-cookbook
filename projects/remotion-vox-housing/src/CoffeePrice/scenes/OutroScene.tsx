// ============================================================
// OutroScene — 마무리 메시지
// SplitTextReveal + FilmGrain 공유 컴포넌트
// 출처 텍스트 + 하단 크레딧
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
import { SplitTextReveal, FilmGrain } from "../../shared/components";
import { SOURCES } from "../data";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // accent 바 (상단 강조)
  const barW = interpolate(
    spring({ frame: frame - 5, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 120]
  );

  // 첫 번째 라인: "결국 우리는"
  const line1Delay = 15;

  // 두 번째 라인: "임대료를 마시는 거다"
  const line2Delay = 55;

  // 출처 등장
  const sourceAppear = spring({ frame: frame - 100, fps, config: SPRING.smooth });

  // 하단 크레딧 등장
  const creditAppear = spring({ frame: frame - 120, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          padding: "80px 160px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* accent 상단 바 */}
        <div
          style={{
            width: barW,
            height: 6,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* 첫 줄: "결국 우리는" */}
        <SplitTextReveal
          text="결국 우리는"
          fontSize={type.impact}
          fontWeight={900}
          color={colors.muted}
          staggerFrames={5}
          align="left"
          theme="dark"
          platform="youtube"
          delay={line1Delay}
        />

        {/* 두 번째 줄: "임대료를 마시는 거다" — accent 강조 */}
        <div style={{ marginTop: 16 }}>
          <SplitTextReveal
            text="임대료를 마시는 거다"
            fontSize={type.impact}
            fontWeight={900}
            color={colors.accent}
            staggerFrames={5}
            align="left"
            theme="dark"
            platform="youtube"
            delay={line2Delay}
          />
        </div>

        {/* 구분선 */}
        <div
          style={{
            width: 80,
            height: 3,
            backgroundColor: colors.surface,
            borderRadius: 2,
            marginTop: 64,
            marginBottom: 40,
            opacity: Math.max(0, sourceAppear),
          }}
        />

        {/* 출처 목록 */}
        <div
          style={{
            opacity: Math.max(0, sourceAppear),
            transform: `translateY(${(1 - Math.max(0, sourceAppear)) * 16}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.muted,
              fontFamily: FONT.pretendard,
              letterSpacing: "0.08em",
              marginBottom: 8,
              textTransform: "uppercase" as const,
            }}
          >
            출처
          </div>
          {(SOURCES as readonly string[]).map((src, i) => (
            <div
              key={i}
              style={{
                fontSize: type.caption,
                fontWeight: 500,
                color: colors.muted,
                fontFamily: FONT.pretendard,
                lineHeight: 1.5,
              }}
            >
              · {src}
            </div>
          ))}
        </div>

        {/* 하단 크레딧 */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 160,
            opacity: Math.max(0, creditAppear),
            transform: `translateY(${(1 - Math.max(0, creditAppear)) * 12}px)`,
            textAlign: "right",
            fontFamily: FONT.pretendard,
          }}
        >
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 700,
              color: colors.accent,
              letterSpacing: "0.06em",
            }}
          >
            데이터 저널리즘
          </div>
          <div
            style={{
              fontSize: type.caption,
              fontWeight: 500,
              color: colors.muted,
              marginTop: 4,
            }}
          >
            한국소비자원 2025
          </div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.05} />
    </AbsoluteFill>
  );
};
