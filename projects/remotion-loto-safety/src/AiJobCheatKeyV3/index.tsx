// index.tsx — AiJobCheatKeyV3 main composition
// Erik Spiekermann Typography-First redesign
// 1080×1920, 30fps, 7 scenes, all fade(15f) transitions

import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';

import { TitleScene } from './scenes/TitleScene';
import { ConcernsScene } from './scenes/ConcernsScene';
import { StepsScene } from './scenes/StepsScene';
import { TerminalScene } from './scenes/TerminalScene';
import { CourseScene } from './scenes/CourseScene';
import { HostScene } from './scenes/HostScene';
import { CTAScene } from './scenes/CTAScene';
import { COLOR, SCENE_FRAMES, TRANSITION_FRAMES } from './theme';

export { TOTAL_FRAMES } from './theme';

export const AiJobCheatKeyV3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.paper }}>
      <TransitionSeries>
        {/* Scene 1: TitleScene (120f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.title}
          premountFor={30}
        >
          <TitleScene />
        </TransitionSeries.Sequence>

        {/* s1→s2: fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 2: ConcernsScene (240f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.concerns}
          premountFor={30}
        >
          <ConcernsScene />
        </TransitionSeries.Sequence>

        {/* s2→s3: fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 3: StepsScene (300f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.steps}
          premountFor={30}
        >
          <StepsScene />
        </TransitionSeries.Sequence>

        {/* s3→s4: fade 15f (hard cut spec → minimum fade) */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 4: TerminalScene (240f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.terminal}
          premountFor={30}
        >
          <TerminalScene />
        </TransitionSeries.Sequence>

        {/* s4→s5: fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 5: CourseScene (210f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.courses}
          premountFor={30}
        >
          <CourseScene />
        </TransitionSeries.Sequence>

        {/* s5→s6: fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 6: HostScene (120f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.host}
          premountFor={30}
        >
          <HostScene />
        </TransitionSeries.Sequence>

        {/* s6→s7: fade 15f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 7: CTAScene (120f) */}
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
