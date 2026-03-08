import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Profile } from './scenes/Scene2Profile';
import { Scene3Conflict } from './scenes/Scene3Conflict';
import { Scene4Tragedy } from './scenes/Scene4Tragedy';
import { Scene5Legacy } from './scenes/Scene5Legacy';
import { SCENE_FRAMES, COLOR } from './theme';

const T = SCENE_FRAMES.transition;

export const SadoSeja: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bgDark }}>
      <TransitionSeries>
        {/* Scene 1: Hook — "뒤주 속에서 죽은 왕세자" */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Profile — 사도세자 인물 소개 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.profile}>
          <Scene2Profile />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: Conflict — 갈등의 시작 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.conflict}>
          <Scene3Conflict />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: Tragedy — 임오화변 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tragedy}>
          <Scene4Tragedy />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: Legacy — 역사적 의미 */}
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.legacy}>
          <Scene5Legacy />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
