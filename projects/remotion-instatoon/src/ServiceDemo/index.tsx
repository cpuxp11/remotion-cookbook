import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { HookScene } from './scenes/HookScene';
import { ProblemScene } from './scenes/ProblemScene';
import { DashboardScene } from './scenes/DashboardScene';
import { SolutionScene } from './scenes/SolutionScene';
import { OutroScene } from './scenes/OutroScene';
import { COLOR, TRANSITION_FRAMES } from './theme';

export { TOTAL_FRAMES } from './theme';

const T = TRANSITION_FRAMES; // 15 frames = 0.5s

// Per spec scene durations (raw):
// Scene 1 Hook:       90f
// Scene 2 Problem:    90f
// Scene 3 Dashboard: 120f
// Scene 4 Solution:  150f
// Scene 5 Outro:      90f
// With 4 transitions of 15f each:
// Total = 90+90+120+150+90 - 4*15 = 540 - 60 = 480 → spec says 540
// So we add the transitions INSIDE sequence durations:
// Hook: 90+15=105, Problem: 90+15=105, Dashboard: 120+15=135, Solution: 150+15=165, Outro: 90

export const ServiceDemoComp: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <TransitionSeries>
        {/* Scene 1: Hook — 3s dark */}
        <TransitionSeries.Sequence durationInFrames={105}>
          <HookScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Problem — 3s light */}
        <TransitionSeries.Sequence durationInFrames={105}>
          <ProblemScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: Dashboard — 4s */}
        <TransitionSeries.Sequence durationInFrames={135}>
          <DashboardScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: Solution — 5s */}
        <TransitionSeries.Sequence durationInFrames={165}>
          <SolutionScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: Outro — 3s */}
        <TransitionSeries.Sequence durationInFrames={90}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
