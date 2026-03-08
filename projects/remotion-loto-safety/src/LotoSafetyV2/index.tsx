import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TransitionSeries,
  linearTiming,
} from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';

import { IntroScene }       from './scenes/IntroScene';
import { DefinitionScene }  from './scenes/DefinitionScene';
import { DangerCase1Scene } from './scenes/DangerCase1Scene';
import { DangerCase2Scene } from './scenes/DangerCase2Scene';
import { SolutionScene }    from './scenes/SolutionScene';
import { PIPOverlay }       from './components/PIPOverlay';
import { SCENE_FRAMES, TRANSITION_FRAMES } from './theme';

export { TOTAL_FRAMES } from './theme';

export const LotoSafetyV2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0F1623' }}>
      {/* 씬 전환 시리즈 */}
      <TransitionSeries>
        {/* 씬 1: 인트로 */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.intro}
          premountFor={30}
        >
          <IntroScene />
        </TransitionSeries.Sequence>

        {/* 씬1→2: slide from-right, 15f */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s1s2 })}
        />

        {/* 씬 2: LOTO 정의 */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.definition}
          premountFor={30}
        >
          <DefinitionScene />
        </TransitionSeries.Sequence>

        {/* 씬2→3: wipe from-right, 15f */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s2s3 })}
        />

        {/* 씬 3: 위험사례1 */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.danger1}
          premountFor={30}
        >
          <DangerCase1Scene />
        </TransitionSeries.Sequence>

        {/* 씬3→4: slide from-right, 15f */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s3s4 })}
        />

        {/* 씬 4: 위험사례2 */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.danger2}
          premountFor={30}
        >
          <DangerCase2Scene />
        </TransitionSeries.Sequence>

        {/* 씬4→5: wipe from-right, 18f */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s4s5 })}
        />

        {/* 씬 5: 올바른 절차 + CTA */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.solution}
          premountFor={30}
        >
          <SolutionScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* PIP 오버레이 — TransitionSeries 바깥 전역 레이어
          전체 컴포지션 프레임을 useCurrentFrame()으로 읽어
          씬 전환 중에도 잘리지 않고 항상 렌더됨 */}
      <PIPOverlay />
    </AbsoluteFill>
  );
};
