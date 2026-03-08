import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Scene1Intro } from './Scene1Intro';
import { Scene2Letterbox } from './Scene2Letterbox';
import { Scene3Infographic } from './Scene3Infographic';
import { Scene4Screencast } from './Scene4Screencast';
import { Scene5Outro } from './Scene5Outro';

// Absolute frame boundaries
// Each sequence extends +12 frames beyond content for crossfade overlap with next scene
const SCENES = {
  intro:       { from: 0,   durationInFrames: 60  }, // content 0–47,  fade-out 48–59
  letterbox:   { from: 48,  durationInFrames: 60  }, // content 12–47, fade-in 0–11, fade-out 48–59
  infographic: { from: 96,  durationInFrames: 204 }, // content 12–191, fade-in 0–11, fade-out 192–203
  screencast:  { from: 288, durationInFrames: 156 }, // content 12–143, fade-in 0–11, fade-out 144–155
  outro:       { from: 432, durationInFrames: 48  }, // fade-in 0–11, fade-to-black 36–47
} as const;

export const VoxCuts: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0A' }}>
      <Sequence
        from={SCENES.intro.from}
        durationInFrames={SCENES.intro.durationInFrames}
        premountFor={30}
      >
        <Scene1Intro />
      </Sequence>

      <Sequence
        from={SCENES.letterbox.from}
        durationInFrames={SCENES.letterbox.durationInFrames}
        premountFor={30}
      >
        <Scene2Letterbox />
      </Sequence>

      <Sequence
        from={SCENES.infographic.from}
        durationInFrames={SCENES.infographic.durationInFrames}
        premountFor={30}
      >
        <Scene3Infographic />
      </Sequence>

      <Sequence
        from={SCENES.screencast.from}
        durationInFrames={SCENES.screencast.durationInFrames}
        premountFor={30}
      >
        <Scene4Screencast />
      </Sequence>

      <Sequence
        from={SCENES.outro.from}
        durationInFrames={SCENES.outro.durationInFrames}
        premountFor={30}
      >
        <Scene5Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
