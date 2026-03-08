import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';
import { KineticOpenScene } from './scenes/KineticOpenScene';
import { CounterScene } from './scenes/CounterScene';
import { AchievementScene } from './scenes/AchievementScene';
import { TimelineScene } from './scenes/TimelineScene';
import { KineticCloseScene } from './scenes/KineticCloseScene';
import { SCENE_FRAMES, COLOR } from './theme';

const T = SCENE_FRAMES.transition;

export const SejongDaeWang: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <TransitionSeries>
        {/* Scene 1: Kinetic Opening — "조선 500년의 빛, 세종대왕" */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.kineticOpen}>
          <KineticOpenScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Counter — 1443년 + 28자 배지 + 재위 32년 vs 발명 18종 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.counter}>
          <CounterScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: Achievement Bar Chart — 5대 업적 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.achievement}>
          <AchievementScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: Timeline — 1418~1446 재위 연표 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.timeline}>
          <TimelineScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: Kinetic Close — 집현전 + 학사 6인 + 훈민정음 서문 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.kineticClose}>
          <KineticCloseScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
