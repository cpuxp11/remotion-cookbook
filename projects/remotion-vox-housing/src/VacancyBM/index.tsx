// ============================================================
// VacancyBM — AI 기반 공실 수익화 및 자동 정산 플랫폼
// PDF 슬라이드 기반 영상 (1920x1080 YouTube 포맷)
//
// 총 15개 슬라이드, 흰 종이 텍스쳐 배경 (NoonOji 스타일)
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  Loop,
  OffthreadVideo,
  useCurrentFrame,
  spring,
  staticFile,
  Img,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import type { TransitionPresentation } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { FONT } from "../shared/tokens";
import { SLIDES, SCENE_FRAMES, BG_TEXTURE, CAPTIONS } from "./data";

// ─── 상수 ────────────────────────────────────────────────────
const T = 15; // 전환 오버랩 프레임

// TransitionSeries 총 프레임 = sum(scenes) - (count-1) * T
export const VACANCY_BM_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const sc = { config: { damping: 200 }, durationInFrames: T };

// ─── 전환 패턴: fade → wipe(from-left) → slide(from-right) → 반복
function getTransition(index: number): TransitionPresentation<Record<string, unknown>> {
  switch (index % 3) {
    case 0:
      return fade() as TransitionPresentation<Record<string, unknown>>;
    case 1:
      return wipe({ direction: "from-left" }) as TransitionPresentation<Record<string, unknown>>;
    default:
      return slide({ direction: "from-right" }) as TransitionPresentation<Record<string, unknown>>;
  }
}

// ─── 필름 그레인 오버레이 ─────────────────────────────────────
const FilmGrain: React.FC = () => (
  <AbsoluteFill
    style={{
      zIndex: 50,
      opacity: 0.04,
      mixBlendMode: "overlay",
      pointerEvents: "none",
    }}
  >
    <svg width="100%" height="100%">
      <filter id="grain-vacancybm">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-vacancybm)" />
    </svg>
  </AbsoluteFill>
);

// ─── 슬라이드 씬 컴포넌트 ─────────────────────────────────────
interface SlideSceneProps {
  slideIndex: number;
}

const CAPTION_HEIGHT = 160; // 하단 자막 영역 높이

const SlideScene: React.FC<SlideSceneProps> = ({ slideIndex }) => {
  const frame = useCurrentFrame();
  const slide_data = SLIDES[slideIndex];
  const caption = CAPTIONS[slideIndex] || "";

  // 등장 애니메이션
  const ANIM_FRAMES = 20;
  const scaleProgress = spring({
    frame,
    fps: 30,
    from: 0.95,
    to: 1.0,
    config: { damping: 200 },
    durationInFrames: ANIM_FRAMES,
  });

  const opacity = Math.min(1, frame / ANIM_FRAMES);

  // 자막 등장: 슬라이드보다 10프레임 늦게
  const captionOpacity = Math.min(1, Math.max(0, (frame - 10) / 15));
  const captionY = spring({
    frame: Math.max(0, frame - 10),
    fps: 30,
    from: 12,
    to: 0,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  const slideNumber = slideIndex + 1;
  const totalSlides = SLIDES.length;

  // 자막 줄 분리
  const captionLines = caption.split("\n");

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "32px 48px 24px 48px",
      }}
    >
      {/* 슬라이드 카드 (상단 영역) */}
      <div
        style={{
          flex: 1,
          opacity,
          transform: `scale(${scaleProgress})`,
          position: "relative",
          borderRadius: 12,
          boxShadow:
            "0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(slide_data.file)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />

        {/* 슬라이드 번호 (카드 내부 우하단) */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            right: 16,
            backgroundColor: "rgba(255, 255, 255, 0.85)",
            backdropFilter: "blur(4px)",
            borderRadius: 20,
            padding: "4px 12px",
            display: "flex",
            alignItems: "center",
            gap: 4,
            opacity: Math.min(1, (frame - 5) / 10),
            fontFamily: FONT.pretendard,
            fontSize: 20,
            fontWeight: 600,
            color: "rgba(40, 40, 40, 0.7)",
          }}
        >
          <span style={{ color: "rgba(40, 40, 40, 0.9)" }}>{slideNumber}</span>
          <span style={{ fontSize: 14, opacity: 0.5 }}>/</span>
          <span>{totalSlides}</span>
        </div>
      </div>

      {/* 하단 자막 영역 */}
      <div
        style={{
          height: CAPTION_HEIGHT,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          opacity: captionOpacity,
          transform: `translateY(${captionY}px)`,
          padding: "12px 60px 0 60px",
        }}
      >
        {captionLines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: FONT.pretendard,
              fontSize: i === 0 ? 30 : 26,
              fontWeight: i === 0 ? 700 : 500,
              color: i === 0 ? "#2C2F29" : "#5A5A4A",
              textAlign: "center",
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─── 메인 컴포지션 ─────────────────────────────────────────────
export const VacancyBM: React.FC = () => {
  const slideKeys = Object.keys(SCENE_FRAMES) as Array<keyof typeof SCENE_FRAMES>;

  return (
    <AbsoluteFill>
      {/* 배경: 흰색 베이스 */}
      <AbsoluteFill style={{ backgroundColor: "#F5F5F0", zIndex: 0 }} />

      {/* 종이 텍스쳐 오버레이 */}
      <AbsoluteFill
        style={{ zIndex: 1, mixBlendMode: "multiply", opacity: 0.3 }}
      >
        <Loop durationInFrames={315}>
          <OffthreadVideo
            src={staticFile(BG_TEXTURE)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            muted
          />
        </Loop>
      </AbsoluteFill>

      {/* 메인 콘텐츠: TransitionSeries */}
      <AbsoluteFill style={{ zIndex: 10 }}>
        <TransitionSeries>
          {slideKeys.map((key, i) => {
            const frames = SCENE_FRAMES[key];
            const isLast = i === slideKeys.length - 1;

            return (
              <React.Fragment key={key}>
                <TransitionSeries.Sequence durationInFrames={frames}>
                  <SlideScene slideIndex={i} />
                </TransitionSeries.Sequence>

                {!isLast && (
                  <TransitionSeries.Transition
                    presentation={getTransition(i)}
                    timing={springTiming(sc)}
                  />
                )}
              </React.Fragment>
            );
          })}
        </TransitionSeries>
      </AbsoluteFill>

      {/* 필름 그레인 */}
      <FilmGrain />
    </AbsoluteFill>
  );
};
