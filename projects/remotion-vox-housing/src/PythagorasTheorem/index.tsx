// ============================================================
// PythagorasTheorem — 피타고라스 정리 수학 인포그래픽
// TransitionSeries로 5씬 구성 (씬 간 fade 전환)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1 HookScene          150f
//   씬2 FormulaRevealScene  150f
//   씬3 ProofStepsScene    360f
//   씬4 GraphScene         210f
//   씬5 OutroScene         120f
//
// 총 길이 = (150+150+360+210+120) - 4*15 = 990 - 60 = 930프레임
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./scenes/HookScene";
import { FormulaRevealScene } from "./scenes/FormulaRevealScene";
import { ProofStepsScene } from "./scenes/ProofStepsScene";
import { GraphScene } from "./scenes/GraphScene";
import { OutroScene } from "./scenes/OutroScene";

// Transition frame count
const T = 15;

const SCENE_FRAMES = {
  hook: 150,
  formula: 150,
  proof: 360,
  graph: 210,
  outro: 120,
};

// TOTAL = 990 - 4*15 = 930
export const PYTHAGORAS_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const fadeTransition = (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={springTiming({ config: { damping: 200 } })}
  />
);

export const PythagorasTheorem: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.formula}>
        <FormulaRevealScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.proof}>
        <ProofStepsScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.graph}>
        <GraphScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
