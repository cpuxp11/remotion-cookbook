// Scene 1 — VOX Hook: "AI 시대, 취업 판이 바뀌었다"
// 시각적 앵커: 날아다니는 단어들 (AI 주제 앵커)
// 12fps 스터터 효과: 그래픽 요소에만 적용
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { FLOATING_WORDS } from "../data";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 12fps 스터터 — 그래픽 앵커에만 적용
  const stutterFrame = Math.floor(frame / 2) * 2;

  // Hook 텍스트 — bouncy 등장
  const l1Scale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 0 })
  );
  const l1Opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  const l2Scale = Math.max(
    0,
    spring({ frame, fps, config: SPRING.bouncy, delay: 10 })
  );
  const l2Opacity = interpolate(frame, [10, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 강조 Yellow 바 reveal — snappy
  const barProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 24 })
  );
  const barWidth = interpolate(barProgress, [0, 1], [0, 320]);

  // 서브 텍스트 slide up — smooth
  const subProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.smooth, delay: 34 })
  );
  const subY = interpolate(subProgress, [0, 1], [30, 0]);
  const subOpacity = interpolate(frame, [34, 48], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 로워서드 강사명 슬라이드 인
  const lowerProgress = Math.max(
    0,
    spring({ frame, fps, config: SPRING.snappy, delay: 80 })
  );
  const lowerX = interpolate(lowerProgress, [0, 1], [-200, 0]);
  const lowerOpacity = interpolate(frame, [80, 95], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ background: COLORS.bg, fontFamily: FONT.family, overflow: "hidden" }}
    >
      {/* ── 날아다니는 단어 앵커 (12fps 스터터, 배경 레이어) ── */}
      {FLOATING_WORDS.map((word, i) => {
        const wordProgress = Math.max(
          0,
          spring({
            frame: stutterFrame,
            fps,
            config: SPRING.bouncy,
            delay: word.delay * 2,
          })
        );
        const wordScale = interpolate(wordProgress, [0, 1], [0.2, 1]);
        const wordOpacity = interpolate(wordProgress, [0, 0.5, 1], [0, 0.18, 0.14]);
        // 부유 모션 — random seed로 결정론적
        const floatY = interpolate(
          Math.sin((stutterFrame / 30 + i * 1.2) * 1),
          [-1, 1],
          [-12, 12]
        );

        return (
          <div
            key={word.text}
            style={{
              position: "absolute",
              left: word.x,
              top: word.y + floatY,
              fontSize: word.size,
              fontWeight: 900,
              color: COLORS.fg,
              opacity: wordOpacity,
              transform: `scale(${wordScale})`,
              transformOrigin: "center center",
              letterSpacing: "-0.02em",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {word.text}
          </div>
        );
      })}

      {/* ── 상단 VOX 시그니처 바 ── */}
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

      {/* ── 메인 콘텐츠 ── */}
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
        {/* 태그 레이블 */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              width: 6,
              height: 36,
              background: COLORS.accent,
              borderRadius: 3,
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
            AI 취업 전략 강의
          </span>
        </div>

        {/* Hook Line 1 */}
        <div
          style={{
            fontSize: TYPE.hero,
            fontWeight: 900,
            color: COLORS.fg,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            opacity: l1Opacity,
            transform: `scale(${l1Scale})`,
            transformOrigin: "left center",
            marginBottom: 4,
          }}
        >
          AI 시대,
        </div>

        {/* Hook Line 2 — Yellow 강조 */}
        <div
          style={{
            fontSize: TYPE.hero,
            fontWeight: 900,
            color: COLORS.fg,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            opacity: l2Opacity,
            transform: `scale(${l2Scale})`,
            transformOrigin: "left center",
            marginBottom: 4,
            position: "relative",
            display: "inline-block",
          }}
        >
          {/* Yellow 하이라이트 배경 */}
          <span
            style={{
              position: "absolute",
              left: -8,
              right: -8,
              bottom: 2,
              height: "38%",
              background: COLORS.accent,
              zIndex: 0,
              borderRadius: 4,
            }}
          />
          <span style={{ position: "relative", zIndex: 1 }}>취업 준비의</span>
        </div>

        {/* Hook Line 3 */}
        <div
          style={{
            fontSize: TYPE.hero,
            fontWeight: 900,
            color: COLORS.fg,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            opacity: l2Opacity,
            transform: `scale(${l2Scale})`,
            transformOrigin: "left center",
            marginBottom: 40,
          }}
        >
          판이 바뀌었다
        </div>

        {/* VOX Yellow 밑줄 바 */}
        <div
          style={{
            height: 8,
            width: barWidth,
            background: COLORS.accent,
            borderRadius: 4,
            marginBottom: 48,
          }}
        />

        {/* 서브 텍스트 */}
        <div
          style={{
            fontSize: TYPE.body,
            fontWeight: 500,
            color: COLORS.fg,
            lineHeight: 1.5,
            letterSpacing: "-0.01em",
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          자소서 · 면접 · 포트폴리오
          <br />
          AI로 완성하는 법
        </div>
      </div>

      {/* ── 로워서드 (강사 정보) ── */}
      <div
        style={{
          position: "absolute",
          bottom: SAFE.bottom + 20,
          left: 0,
          right: 0,
          opacity: lowerOpacity,
          transform: `translateX(${lowerX}px)`,
        }}
      >
        {/* Yellow 강조 바 */}
        <div
          style={{
            height: 6,
            width: 200,
            background: COLORS.accent,
            marginLeft: SAFE.left,
            marginBottom: 12,
          }}
        />
        <div
          style={{
            background: COLORS.fg,
            marginLeft: SAFE.left,
            display: "inline-block",
            paddingLeft: 24,
            paddingRight: 32,
            paddingTop: 14,
            paddingBottom: 14,
            borderRadius: "0 12px 12px 0",
          }}
        >
          <div
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.accent,
              letterSpacing: "0.04em",
              marginBottom: 4,
            }}
          >
            강사
          </div>
          <div
            style={{
              fontSize: TYPE.subtitle,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: "-0.01em",
            }}
          >
            최병찬
          </div>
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
