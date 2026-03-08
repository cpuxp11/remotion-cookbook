import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TransitionSeries,
  linearTiming,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';

import { HookScene } from './scenes/HookScene';
import { ConcernsScene } from './scenes/ConcernsScene';
import { GeminiIntroScene } from './scenes/GeminiIntroScene';
import { TerminalPromptScene } from './scenes/TerminalPromptScene';
import { StepByStepScene } from './scenes/StepByStepScene';
import { ResultRevealScene } from './scenes/ResultRevealScene';
import { CourseContentScene } from './scenes/CourseContentScene';
import { HostIntroScene } from './scenes/HostIntroScene';
import { CTAScene } from './scenes/CTAScene';
import { SCENE_FRAMES, TRANSITION_FRAMES, COLOR } from './theme';

export { TOTAL_FRAMES } from './theme';

export const AiJobCheatKey: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <TransitionSeries>
        {/* Scene 1: Hook/Title (120f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.hook}
          premountFor={30}
        >
          <HookScene />
        </TransitionSeries.Sequence>

        {/* s1->s2: fade 9f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.fade9 })}
        />

        {/* Scene 2: Concerns (240f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.concerns}
          premountFor={30}
        >
          <ConcernsScene />
        </TransitionSeries.Sequence>

        {/* s2->s3: fade 9f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.fade9 })}
        />

        {/* Scene 3: Gemini Intro (120f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.geminiIntro}
          premountFor={30}
        >
          <GeminiIntroScene />
        </TransitionSeries.Sequence>

        {/* s3->s4: slide from-right 15f */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.slide15 })}
        />

        {/* Scene 4: Terminal Prompt [PEAK 1] (300f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.terminalPrompt}
          premountFor={30}
        >
          <TerminalPromptScene />
        </TransitionSeries.Sequence>

        {/* s4->s5: slide from-right 15f */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.slide15 })}
        />

        {/* Scene 5: Step-by-Step (360f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.stepByStep}
          premountFor={30}
        >
          <StepByStepScene />
        </TransitionSeries.Sequence>

        {/* s5->s6: fade 9f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.fade9 })}
        />

        {/* Scene 6: Result Reveal [PEAK 2] (150f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.resultReveal}
          premountFor={30}
        >
          <ResultRevealScene />
        </TransitionSeries.Sequence>

        {/* s6->s7: fade 9f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.fade9 })}
        />

        {/* Scene 7: Course Content (210f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.courseContent}
          premountFor={30}
        >
          <CourseContentScene />
        </TransitionSeries.Sequence>

        {/* s7->s8: fade 9f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.fade9 })}
        />

        {/* Scene 8: Host Intro (150f) */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_FRAMES.hostIntro}
          premountFor={30}
        >
          <HostIntroScene />
        </TransitionSeries.Sequence>

        {/* s8->s9: fade 9f */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.fade9 })}
        />

        {/* Scene 9: CTA (150f) */}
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
