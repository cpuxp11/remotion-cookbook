// ============================================================
// NoonOjiTest — 눈오지 AI 취업 준비 유튜브 테스트 영상
// 종이 텍스쳐 배경 + 눈오지 캐릭터 + 슬라이드 + 자막
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬01 HookScene      210f  (7초)
//   씬02 SlideScene #1   420f  (14초) — 딥리서치
//   씬03 SlideScene #2   420f  (14초) — 노트북LM
//   씬04 SlideScene #3   420f  (14초) — 인재상 매칭
//   씬05 OutroScene      330f  (11초)
//
// 총 = (210+420+420+420+330) - 4*15 = 1800 - 60 = 1740
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  Loop,
  OffthreadVideo,
  useCurrentFrame,
  staticFile,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./scenes/HookScene";
import { SlideScene } from "./scenes/SlideScene";
import { OutroScene } from "./scenes/OutroScene";
import { ASSETS, SUBTITLES } from "./data";
import { FONT } from "../shared/tokens";

// 전환 프레임
const T = 15;

const SCENE_FRAMES = {
  hook: 210,
  slide1: 420,
  slide2: 420,
  slide3: 420,
  outro: 330,
};

export const NOONOJI_TEST_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 1800 - 60 = 1740

const springConfig = { config: { damping: 200 }, durationInFrames: T };

// 자막 오버레이
const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  const current = SUBTITLES.find(
    (s) => frame >= s.startFrame && frame <= s.endFrame,
  );
  if (!current) return null;

  // 등장/퇴장 페이드
  const fadeIn = Math.min(1, (frame - current.startFrame) / 8);
  const fadeOut = Math.min(1, (current.endFrame - frame) / 8);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          color: "#FFFFFF",
          fontSize: 40,
          fontWeight: 700,
          fontFamily: FONT.pretendard,
          padding: "16px 40px",
          borderRadius: 12,
          opacity,
          textShadow: "0 2px 8px rgba(0,0,0,0.5)",
        }}
      >
        {current.text}
      </div>
    </div>
  );
};

export const NoonOjiTest: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 배경: 흰색 베이스 + 종이 텍스쳐 (multiply 블렌드로 질감만 합성) */}
      <AbsoluteFill style={{ backgroundColor: "#F5F5F0", zIndex: 0 }} />
      <AbsoluteFill style={{ zIndex: 1, mixBlendMode: "multiply", opacity: 0.3 }}>
        <Loop durationInFrames={288}>
          <OffthreadVideo
            src={staticFile(ASSETS.bg)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            muted
          />
        </Loop>
      </AbsoluteFill>

      {/* 메인 콘텐츠: TransitionSeries */}
      <AbsoluteFill style={{ zIndex: 10 }}>
        <TransitionSeries>
          {/* 씬 01: Hook */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
            <HookScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(springConfig)}
          />

          {/* 씬 02: STEP 1 딥리서치 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.slide1}>
            <SlideScene
              step={1}
              title="딥리서치로 회사 분석"
              slideAsset={ASSETS.slideDeepResearch}
              noonojiSide="right"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(springConfig)}
          />

          {/* 씬 03: STEP 2 노트북LM */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.slide2}>
            <SlideScene
              step={2}
              title="노트북LM으로 보고서 요약"
              slideAsset={ASSETS.slideNotebookLM}
              noonojiSide="right"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(springConfig)}
          />

          {/* 씬 04: STEP 3 인재상 매칭 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.slide3}>
            <SlideScene
              step={3}
              title="AI로 인재상 매칭"
              slideAsset={ASSETS.slideMatching}
              noonojiSide="right"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(springConfig)}
          />

          {/* 씬 05: Outro */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
            <OutroScene />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>

      {/* 자막 오버레이 (항상 최상단) */}
      <SubtitleOverlay />
    </AbsoluteFill>
  );
};
