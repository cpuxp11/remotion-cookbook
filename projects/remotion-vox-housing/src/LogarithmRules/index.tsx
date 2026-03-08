// ============================================================
// LogarithmRules — 로그함수의 성질 수학 인포그래픽
// TransitionSeries로 5씬 구성 (씬 간 fade 전환)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1 HookScene          150f
//   씬2 FormulaRevealScene  180f
//   씬3 PropertiesScene    360f
//   씬4 GraphScene         210f
//   씬5 OutroScene         120f
//
// 총 길이 = (150+180+360+210+120) - 4*15 = 1020 - 60 = 960프레임
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./scenes/HookScene";
import { FormulaRevealScene } from "./scenes/FormulaRevealScene";
import { PropertiesScene } from "./scenes/PropertiesScene";
import { GraphScene } from "./scenes/GraphScene";
import { OutroScene } from "./scenes/OutroScene";

// Transition frame count
const T = 15;

const SCENE_FRAMES = {
  hook: 150,
  formula: 180,
  properties: 360,
  graph: 210,
  outro: 120,
};

// TOTAL = 1020 - 4*15 = 960
export const LOGARITHM_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const fadeTransition = (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={springTiming({ config: { damping: 200 } })}
  />
);

export const LogarithmRules: React.FC = () => {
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

      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.properties}>
        <PropertiesScene />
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
