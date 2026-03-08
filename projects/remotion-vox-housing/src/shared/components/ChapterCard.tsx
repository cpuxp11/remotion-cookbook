import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

interface ChapterCardProps extends VoxBaseProps {
  number?: number | string; // "01", "02" 등
  title: string;
  subtitle?: string;
  fullscreen?: boolean; // true면 화면 전체 가득 채움
}

export const ChapterCard: React.FC<ChapterCardProps> = ({
  number,
  title,
  subtitle,
  fullscreen = true,
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens(theme, platform);

  // 배경 sweep (왼→오)
  const sweepProgress = spring({ frame: frame - delay, fps, config: SPRING.smooth });
  const sweepX = interpolate(Math.max(0, sweepProgress), [0, 1], [-layout.width, 0]);

  // 번호 등장
  const numAppear = spring({ frame: frame - delay - 5, fps, config: SPRING.bouncy });

  // 타이틀 등장 (단어별 stagger)
  const titleAppear = spring({ frame: frame - delay - 12, fps, config: SPRING.snappy });

  // 서브타이틀 등장
  const subAppear = spring({ frame: frame - delay - 22, fps, config: SPRING.smooth });

  // 하단 액센트 바
  const barWidth = interpolate(Math.max(0, spring({ frame: frame - delay - 18, fps, config: SPRING.snappy })), [0, 1], [0, 120]);

  const containerStyle: React.CSSProperties = fullscreen
    ? {
        position: "absolute" as const,
        inset: 0,
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.bg,
        overflow: "hidden",
      }
    : {
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        justifyContent: "center",
        padding: `${layout.padY}px ${layout.padX}px`,
      };

  return (
    <div style={containerStyle}>
      {/* 배경 컬러 sweep */}
      {fullscreen && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: colors.accent,
            transform: `translateX(${sweepX}px)`,
            zIndex: 0,
          }}
        />
      )}

      {/* 콘텐츠 */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        {/* 챕터 번호 */}
        {number !== undefined && (
          <div
            style={{
              opacity: Math.max(0, numAppear),
              transform: `scale(${0.6 + numAppear * 0.4})`,
              fontSize: type.caption,
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase" as const,
              color: fullscreen ? colors.bg : colors.accent,
              fontFamily: FONT.pretendard,
              marginBottom: 16,
            }}
          >
            CHAPTER {String(number).padStart(2, "0")}
          </div>
        )}

        {/* 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 30}px)`,
            fontSize: type.impact,
            fontWeight: 900,
            color: fullscreen ? colors.bg : colors.text,
            fontFamily: FONT.pretendard,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: 20,
          }}
        >
          {title}
        </div>

        {/* 액센트 바 */}
        <div
          style={{
            width: barWidth,
            height: 4,
            backgroundColor: fullscreen ? colors.bg : colors.accent,
            margin: "0 auto 20px",
            borderRadius: 2,
          }}
        />

        {/* 서브타이틀 */}
        {subtitle && (
          <div
            style={{
              opacity: Math.max(0, subAppear),
              transform: `translateY(${(1 - subAppear) * 12}px)`,
              fontSize: type.label,
              fontWeight: 500,
              color: fullscreen ? `${colors.bg}CC` : colors.muted,
              fontFamily: FONT.pretendard,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
