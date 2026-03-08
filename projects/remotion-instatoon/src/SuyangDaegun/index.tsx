import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';
import { KineticOpenScene } from './scenes/KineticOpenScene';
import { CounterScene } from './scenes/CounterScene';
import { BarChartScene } from './scenes/BarChartScene';
import { TimelineScene } from './scenes/TimelineScene';
import { KineticCloseScene } from './scenes/KineticCloseScene';
import { SCENE_FRAMES, COLOR } from './theme';

const T = SCENE_FRAMES.transition;

export const SuyangDaegun: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <TransitionSeries>
        {/* Scene 1: Kinetic Opening - "피의 왕자, 수양대군" */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.kineticOpen}>
          <KineticOpenScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Counter - 1453 계유정난 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.counter}>
          <CounterScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: Bar Chart - 숙청 대상 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.barChart}>
          <BarChartScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: Timeline - 왕위 계승 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.timeline}>
          <TimelineScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: Kinetic Close - 사육신 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.kineticClose}>
          <KineticCloseScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
