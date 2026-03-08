import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TransitionSeries,
  linearTiming,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';

import { TitleHookScene } from './scenes/TitleHookScene';
import { ConcernsScene } from './scenes/ConcernsScene';
import { StepProcessScene } from './scenes/StepProcessScene';
import { TerminalPromptScene } from './scenes/TerminalPromptScene';
import { CourseValueScene } from './scenes/CourseValueScene';
import { HostIntroScene } from './scenes/HostIntroScene';
import { CTAScene } from './scenes/CTAScene';
import { SCENE_FRAMES, TRANSITION_FRAMES, COLOR } from './theme';

export { TOTAL_FRAMES } from './theme';

// Custom blur transition uses fade — closest available built-in
// (Remotion built-ins: fade, slide, wipe, flip, clockWipe)
// Spec: blur 15f = fade with 15f timing for scenes 1→2, 2→3, 5→6

export const AiJobCheatKeyV2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <TransitionSeries>
        {/* Scene 1: 타이틀 훅 (150f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.title}
          premountFor={30}
        >
          <TitleHookScene />
        </TransitionSeries.Sequence>

        {/* s1→s2: blur/fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 2: 고민 3가지 (210f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.concerns}
          premountFor={30}
        >
          <ConcernsScene />
        </TransitionSeries.Sequence>

        {/* s2→s3: blur/fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 3: 스텝 프로세스 [피크1] (360f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.steps}
          premountFor={30}
        >
          <StepProcessScene />
        </TransitionSeries.Sequence>

        {/* s3→s4: slide from-bottom 15f */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 4: 프롬프트 터미널 [회복] (240f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.terminal}
          premountFor={30}
        >
          <TerminalPromptScene />
        </TransitionSeries.Sequence>

        {/* s4→s5: wipe from-right 15f */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 5: 강의 3가지 (240f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.courses}
          premountFor={30}
        >
          <CourseValueScene />
        </TransitionSeries.Sequence>

        {/* s5→s6: blur/fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 6: 호스트 눈오지 [피크2] (150f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.host}
          premountFor={30}
        >
          <HostIntroScene />
        </TransitionSeries.Sequence>

        {/* s6→s7: slide from-bottom 15f */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 7: CTA (150f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.cta}
          premountFor={30}
        >
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
