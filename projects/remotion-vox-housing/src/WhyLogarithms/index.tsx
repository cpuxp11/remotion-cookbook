// ============================================================
// WhyLogarithms — "왜 로그를 배워야 할까?" 수학 교육 영상
// TransitionSeries로 10씬 구성 (씬 간 fade 전환)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1  HookScene           150f  — 지진 32배
//   씬2  ProblemScene         210f  — 기하급수적 세상
//   씬3  KeyQuestionScene     150f  — 같은 간격 도구
//   씬4  FormulaRevealScene   150f  — log₁₀ x 공식
//   씬5  PaperFoldScene       240f  — 종이 접기 비유
//   씬6  WithWithoutScene     300f  — dB 비교
//   씬7  RealWorldScene       300f  — 3카드
//   씬8  GraphScene           240f  — log₁₀ 그래프
//   씬9  SummaryScene         180f  — 정리
//   씬10 OutroScene           120f  — 출처
//
// 총 길이 = 2040 - 9*15 = 2040 - 135 = 1905프레임 (≈63.5초)
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./scenes/HookScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { KeyQuestionScene } from "./scenes/KeyQuestionScene";
import { FormulaRevealScene } from "./scenes/FormulaRevealScene";
import { PaperFoldScene } from "./scenes/PaperFoldScene";
import { WithWithoutScene } from "./scenes/WithWithoutScene";
import { RealWorldScene } from "./scenes/RealWorldScene";
import { GraphScene } from "./scenes/GraphScene";
import { SummaryScene } from "./scenes/SummaryScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15;

const SCENE_FRAMES = {
  hook: 150,
  problem: 210,
  keyQuestion: 150,
  formulaReveal: 150,
  paperFold: 240,
  withWithout: 300,
  realWorld: 300,
  graph: 240,
  summary: 180,
  outro: 120,
};

export const WHY_LOG_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const fadeTransition = (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={springTiming({ config: { damping: 200 } })}
  />
);

export const WhyLogarithms: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.problem}>
        <ProblemScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.keyQuestion}>
        <KeyQuestionScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.formulaReveal}>
        <FormulaRevealScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.paperFold}>
        <PaperFoldScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.withWithout}>
        <WithWithoutScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.realWorld}>
        <RealWorldScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.graph}>
        <GraphScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.summary}>
        <SummaryScene />
      </TransitionSeries.Sequence>
      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
