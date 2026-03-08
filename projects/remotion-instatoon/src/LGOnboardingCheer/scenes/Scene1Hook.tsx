// Scene 1 — Hook: "LG 교육 온보딩" slam + 날짜 배지
// VOX 다크 스타일: LG 레드 accent, 배경 노이즈, slam 등장
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { EVENT } from "../data";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "LG" 대형 slam 등장
  const lgScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.slam, delay: 0 })
  );
  const lgOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  // "교육 온보딩" 두 번째 줄 슬라이드업
  const titleProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 12 })
  );
  const titleY = interpolate(titleProgress, [0, 1], [40, 0]);
  const titleOpacity = interpolate(frame, [12, 24], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 날짜 배지 bounce in
  const badgeScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 28 })
  );
  const badgeOpacity = interpolate(frame, [28, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // LG 레드 accent 바 reveal
  const barProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 40 })
  );
  const barWidth = interpolate(barProgress, [0, 1], [0, 480]);

  // 서브라벨
  const subOpacity = interpolate(frame, [52, 64], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ background: COLORS.bg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* 배경 노이즈 (SVG feTurbulence) */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.04,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="noise-s1">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s1)" />
      </svg>

      {/* 비네팅 */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 메인 콘텐츠 — 세로 중앙 정렬 */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* "LG" 대형 slam */}
        <div
          style={{
            opacity: lgOpacity,
            transform: `scale(${lgScale})`,
            transformOrigin: "left center",
            lineHeight: 1,
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: TYPE.hero,
              fontWeight: 900,
              color: COLORS.accent,
              letterSpacing: "-0.04em",
              textShadow: `0 0 60px ${COLORS.accent}66`,
            }}
          >
            LG
          </span>
        </div>

        {/* "교육 온보딩" 슬라이드업 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 32,
          }}
        >
          <span
            style={{
              fontSize: TYPE.display,
              fontWeight: 900,
              color: COLORS.fg,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            교육 온보딩
          </span>
        </div>

        {/* LG 레드 accent 바 */}
        <div
          style={{
            height: 6,
            width: barWidth,
            background: COLORS.accent,
            borderRadius: 3,
            marginBottom: 36,
          }}
        />

        {/* 날짜 배지 */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            transformOrigin: "left center",
            marginBottom: 28,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: COLORS.surface,
              border: `2px solid ${COLORS.accent}`,
              borderRadius: 100,
              paddingLeft: 28,
              paddingRight: 28,
              paddingTop: 12,
              paddingBottom: 12,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: COLORS.accent,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: TYPE.body,
                fontWeight: 700,
                color: COLORS.fg,
                letterSpacing: "0.04em",
              }}
            >
              {EVENT.date}
            </span>
          </div>
        </div>

        {/* 서브라벨 */}
        <div
          style={{
            opacity: subOpacity,
            fontSize: TYPE.caption,
            fontWeight: 600,
            color: COLORS.muted,
            letterSpacing: "0.08em",
            textTransform: "uppercase" as const,
          }}
        >
          {EVENT.subtitle}
        </div>
      </div>

      {/* 상단 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: COLORS.accent,
        }}
      />
    </AbsoluteFill>
  );
};
