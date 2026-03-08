// Scene 1 — Counter: "빵 한 개 1,500원 → 3,500원" 충격 숫자
// VOX 시각적 앵커: 빵 아이콘 텍스트 + Yellow 강조 배경
// 12fps 스터터: 배경 장식 요소에만 적용
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { COUNTER_DATA } from "../data";

export const Scene1Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 12fps 스터터 — 장식 요소에만 적용
  const stutterFrame = Math.floor(frame / 2) * 2;

  // 태그 라벨 등장 (slide up)
  const tagProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 0 })
  );
  const tagY = interpolate(tagProgress, [0, 1], [20, 0]);
  const tagOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  // "before" 가격 등장 (scale in)
  const beforeScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 10 })
  );
  const beforeOpacity = interpolate(frame, [10, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 화살표 reveal
  const arrowProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 28 })
  );
  const arrowOpacity = interpolate(frame, [28, 38], [0, 1], {
    extrapolateRight: "clamp",
  });

  // "after" 가격 — 더 강하게 bouncy
  const afterScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 38 })
  );
  const afterOpacity = interpolate(frame, [38, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Yellow accent 바 reveal
  const barProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 52 })
  );
  const barWidth = interpolate(barProgress, [0, 1], [0, 340]);

  // 변화율 뱃지 등장
  const badgeScale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 62 })
  );
  const badgeOpacity = interpolate(frame, [62, 74], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 서브 텍스트 (소스 표기)
  const subOpacity = interpolate(frame, [80, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 배경 빵 아이콘 장식 (12fps 스터터 적용)
  const bgIconOpacity = interpolate(stutterFrame, [0, 20], [0, 0.06], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ background: COLORS.bg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* 상단 VOX 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
        }}
      />

      {/* 배경 장식 — 빵 아이콘 반복 (12fps 스터터, 낮은 opacity) */}
      {["🍞", "🥐", "🥖", "🥨", "🧁"].map((icon, i) => (
        <div
          key={icon}
          style={{
            position: "absolute",
            left: 80 + i * 200,
            top: 1400 + (i % 2) * 180,
            fontSize: 120,
            opacity: bgIconOpacity,
            transform: `rotate(${i * 15 - 30}deg)`,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {icon}
        </div>
      ))}

      {/* 메인 콘텐츠 */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 태그 라벨 */}
        <div
          style={{
            opacity: tagOpacity,
            transform: `translateY(${tagY}px)`,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              width: 6,
              height: 38,
              background: COLORS.accent,
              borderRadius: 3,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.fg,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
            }}
          >
            빵값 리포트
          </span>
        </div>

        {/* 씬 제목 */}
        <div
          style={{
            fontSize: TYPE.subtitle,
            fontWeight: 700,
            color: COLORS.fg,
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
            opacity: tagOpacity,
            transform: `translateY(${tagY}px)`,
            marginBottom: 64,
          }}
        >
          {COUNTER_DATA.label}
        </div>

        {/* ── Before 가격 ── */}
        <div
          style={{
            opacity: beforeOpacity,
            transform: `scale(${beforeScale})`,
            transformOrigin: "left center",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
            }}
          >
            <span
              style={{
                fontSize: TYPE.caption,
                fontWeight: 700,
                color: COLORS.muted,
                letterSpacing: "0.04em",
              }}
            >
              {COUNTER_DATA.before.year}년
            </span>
            <span
              style={{
                fontSize: TYPE.title,
                fontWeight: 900,
                color: COLORS.muted,
                letterSpacing: "-0.03em",
                textDecoration: "line-through",
              }}
            >
              {COUNTER_DATA.before.display}
            </span>
          </div>
        </div>

        {/* 화살표 */}
        <div
          style={{
            opacity: arrowOpacity,
            fontSize: 52,
            fontWeight: 900,
            color: COLORS.fg,
            marginBottom: 16,
            paddingLeft: 4,
          }}
        >
          ↓
        </div>

        {/* ── After 가격 — Yellow 하이라이트 + 대형 숫자 ── */}
        <div
          style={{
            opacity: afterOpacity,
            transform: `scale(${afterScale})`,
            transformOrigin: "left center",
            marginBottom: 32,
            position: "relative",
            display: "inline-block",
          }}
        >
          {/* Yellow 하이라이트 배경 */}
          <div
            style={{
              position: "absolute",
              left: -12,
              right: -12,
              bottom: 4,
              height: "40%",
              background: COLORS.accent,
              zIndex: 0,
              borderRadius: 6,
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                fontSize: TYPE.caption,
                fontWeight: 700,
                color: COLORS.fg,
                letterSpacing: "0.04em",
              }}
            >
              {COUNTER_DATA.after.year}년
            </span>
            <span
              style={{
                fontSize: TYPE.hero,
                fontWeight: 900,
                color: COLORS.fg,
                letterSpacing: "-0.03em",
                lineHeight: 1.0,
              }}
            >
              {COUNTER_DATA.after.display}
            </span>
          </div>
        </div>

        {/* VOX Yellow 밑줄 바 */}
        <div
          style={{
            height: 8,
            width: barWidth,
            background: COLORS.accent,
            borderRadius: 4,
            marginBottom: 40,
          }}
        />

        {/* 변화율 뱃지 */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            transformOrigin: "left center",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: COLORS.fg,
              borderRadius: 100,
              paddingLeft: 28,
              paddingRight: 28,
              paddingTop: 14,
              paddingBottom: 14,
            }}
          >
            <span
              style={{
                fontSize: TYPE.body,
                fontWeight: 900,
                color: COLORS.accent,
                letterSpacing: "-0.01em",
              }}
            >
              {COUNTER_DATA.changeRate}
            </span>
            <span
              style={{
                fontSize: TYPE.label,
                fontWeight: 600,
                color: COLORS.white,
                letterSpacing: "-0.01em",
              }}
            >
              5년간 상승
            </span>
          </div>
        </div>

        {/* 소스 표기 */}
        <div
          style={{
            opacity: subOpacity,
            fontSize: TYPE.caption,
            fontWeight: 500,
            color: COLORS.muted,
            letterSpacing: "0.01em",
          }}
        >
          {COUNTER_DATA.source}
        </div>
      </div>

      {/* 하단 VOX 시그니처 바 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: COLORS.fg,
        }}
      />
    </AbsoluteFill>
  );
};
