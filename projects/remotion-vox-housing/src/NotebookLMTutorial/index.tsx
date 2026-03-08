// ============================================================
// NotebookLMTutorial — NotebookLM 교육 영상 (VOX Style, No Audio)
// TransitionSeries: 10 scenes (7 content + 3 chapters)
//
// Scene timeline (30fps, transition T=15 frames)
//   Scene 1  HookScene       210f  (7s)   - 자료 난장판 문제 제기
//   Scene 2  Chapter1Scene   120f  (4s)   - CHAPTER 01: NotebookLM이란?
//   Scene 3  IntroScene      210f  (7s)   - NotebookLM 소개
//   Scene 4  CompareScene    240f  (8s)   - ChatGPT vs NotebookLM
//   Scene 5  Chapter2Scene   120f  (4s)   - CHAPTER 02: 시작하기
//   Scene 6  SetupScene      270f  (9s)   - 4단계 사용법
//   Scene 7  AskScene        210f  (7s)   - 질문하기 + 출처 확인
//   Scene 8  Chapter3Scene   120f  (4s)   - CHAPTER 03: 프로처럼 쓰기
//   Scene 9  PromptTipScene  240f  (8s)   - 전문가 프롬프트 팁
//   Scene 10 OutroScene      150f  (5s)   - 요약 + CTA
//
// Total = 1890 - 9*15 = 1755 frames (~58.5s)
// ============================================================

import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { Chapter1Scene } from "./scenes/Chapter1Scene";
import { IntroScene } from "./scenes/IntroScene";
import { CompareScene } from "./scenes/CompareScene";
import { Chapter2Scene } from "./scenes/Chapter2Scene";
import { SetupScene } from "./scenes/SetupScene";
import { AskScene } from "./scenes/AskScene";
import { Chapter3Scene } from "./scenes/Chapter3Scene";
import { PromptTipScene } from "./scenes/PromptTipScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15;

const SCENE_FRAMES = {
  hook: 210,
  chapter1: 120,
  intro: 210,
  compare: 240,
  chapter2: 120,
  setup: 270,
  ask: 210,
  chapter3: 120,
  promptTip: 240,
  outro: 150,
} as const;

export const NLM_TUTORIAL_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 1890 - 135 = 1755

const springConfig = { config: { damping: 200 }, durationInFrames: T };

export const NotebookLMTutorial: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: Hook - 자료 난장판 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Chapter1 (fade: 감정 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* Scene 2: Chapter 1 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter1}>
        <Chapter1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter1 → Intro (wipe: 새 정보 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming(springConfig)}
      />

      {/* Scene 3: NotebookLM 소개 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>

      {/* 전환: Intro → Compare (slide: 연속 정보 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming(springConfig)}
      />

      {/* Scene 4: ChatGPT vs NotebookLM */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.compare}>
        <CompareScene />
      </TransitionSeries.Sequence>

      {/* 전환: Compare → Chapter2 (fade: 챕터 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* Scene 5: Chapter 2 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter2}>
        <Chapter2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter2 → Setup (wipe: 새 정보 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming(springConfig)}
      />

      {/* Scene 6: 4단계 셋업 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.setup}>
        <SetupScene />
      </TransitionSeries.Sequence>

      {/* 전환: Setup → Ask (slide: 연속 정보 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming(springConfig)}
      />

      {/* Scene 7: 질문하기 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.ask}>
        <AskScene />
      </TransitionSeries.Sequence>

      {/* 전환: Ask → Chapter3 (fade: 챕터 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* Scene 8: Chapter 3 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter3}>
        <Chapter3Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter3 → PromptTip (wipe: 새 정보 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming(springConfig)}
      />

      {/* Scene 9: 프롬프트 팁 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.promptTip}>
        <PromptTipScene />
      </TransitionSeries.Sequence>

      {/* 전환: PromptTip → Outro (fade: 마무리 톤 다운) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* Scene 10: 아웃트로 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
