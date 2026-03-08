// ============================================================
// QuadraticFormula — 이차방정식의 근의 공식
// TransitionSeries로 5씬 구성 (씬 간 전환 효과 포함)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1 HookScene           150f
//   씬2 FormulaRevealScene  180f
//   씬3 DerivationScene     420f
//   씬4 GraphScene          210f
//   씬5 OutroScene          120f
//
// 총 길이 = (150+180+420+210+120) - 4*15 = 1080 - 60 = 1020프레임
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./scenes/HookScene";
import { FormulaRevealScene } from "./scenes/FormulaRevealScene";
import { DerivationScene } from "./scenes/DerivationScene";
import { GraphScene } from "./scenes/GraphScene";
import { OutroScene } from "./scenes/OutroScene";

// 전환 프레임 수
const T = 15;

// 각 씬 길이
const SCENE_FRAMES = {
  hook:       150,
  formula:    180,
  derivation: 420,
  graph:      210,
  outro:      120,
};

// TOTAL = 합계 - (씬수-1) * T = 1080 - 4*15 = 1020
export const QUADRATIC_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const fadeTransition = (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={springTiming({ config: { damping: 200 } })}
  />
);

export const QuadraticFormula: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      {/* 씬 2: FormulaRevealScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.formula}>
        <FormulaRevealScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      {/* 씬 3: DerivationScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.derivation}>
        <DerivationScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      {/* 씬 4: GraphScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.graph}>
        <GraphScene />
      </TransitionSeries.Sequence>

      {fadeTransition}

      {/* 씬 5: OutroScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
