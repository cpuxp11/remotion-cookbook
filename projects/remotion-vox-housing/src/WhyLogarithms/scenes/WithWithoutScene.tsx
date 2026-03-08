import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { WHY_LOG } from "../data";

export const WithWithoutScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, font } = getTokens("dark", "youtube");

  const DELAY = 20;
  const STAGGER = 25;

  // Header entrance
  const headerSpring = spring({
    frame: frame - 0,
    fps,
    config: SPRING.snappy,
  });
  const headerOpacity = Math.max(0, headerSpring);
  const headerY = (1 - Math.max(0, headerSpring)) * 40;

  // Bottom insight (delay 120)
  const insightSpring = spring({
    frame: frame - 120,
    fps,
    config: SPRING.snappy,
  });
  const insightOpacity = Math.max(0, insightSpring);
  const insightY = (1 - Math.max(0, insightSpring)) * 30;

  const innerWidth = layout.width - layout.padX * 2;
  const colWidth = (innerWidth - 2) / 2; // 2px for divider

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        paddingTop: layout.padY,
        paddingBottom: layout.padY,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 40,
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div
          style={{
            width: colWidth,
            fontFamily: font.pretendard,
            fontSize: type.subtitle,
            fontWeight: 700,
            color: colors.danger,
          }}
        >
          로그 없이
        </div>
        {/* Divider */}
        <div
          style={{
            width: 2,
            backgroundColor: colors.border,
            marginRight: 0,
          }}
        />
        <div
          style={{
            width: colWidth,
            paddingLeft: 40,
            fontFamily: font.pretendard,
            fontSize: type.subtitle,
            fontWeight: 700,
            color: colors.safe,
          }}
        >
          로그로 바꾸면
        </div>
      </div>

      {/* Data rows */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {WHY_LOG.soundRaw.map((row, i) => {
          const rowSpring = spring({
            frame: frame - DELAY - i * STAGGER,
            fps,
            config: SPRING.snappy,
          });
          const rowOpacity = Math.max(0, rowSpring);
          const rowY = (1 - Math.max(0, rowSpring)) * 30;

          return (
            <div
              key={row.label}
              style={{
                display: "flex",
                flexDirection: "row",
                opacity: rowOpacity,
                transform: `translateY(${rowY}px)`,
              }}
            >
              {/* Left column */}
              <div
                style={{
                  width: colWidth,
                  fontFamily: font.pretendard,
                  fontSize: type.label,
                  fontWeight: 600,
                  color: colors.muted,
                }}
              >
                {row.label}: {row.value}
              </div>
              {/* Divider */}
              <div
                style={{
                  width: 2,
                  backgroundColor: colors.border,
                }}
              />
              {/* Right column */}
              <div
                style={{
                  width: colWidth,
                  paddingLeft: 40,
                  fontFamily: font.pretendard,
                  fontSize: type.label,
                  fontWeight: 600,
                  color: colors.text,
                }}
              >
                {row.label}: {row.db}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom insight */}
      <div
        style={{
          fontFamily: font.pretendard,
          fontSize: type.body,
          fontWeight: 700,
          color: colors.accent,
          opacity: insightOpacity,
          transform: `translateY(${insightY}px)`,
          marginTop: 8,
        }}
      >
        록콘서트는 대화보다 100만 배 큰 소리
      </div>
    </AbsoluteFill>
  );
};
