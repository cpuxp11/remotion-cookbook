// ============================================================
// NotebookLMVox — NotebookLM Tutorial (VOX Style) with Audio
// TransitionSeries: 6 scenes, audio-synced
//
// Scene timeline (30fps, transition T=15 frames)
//   Scene 1  HookScene          316f (286 audio + 30 pad)
//   Scene 2  WhatIsNLMScene     607f (577 audio + 30 pad)
//   Scene 3  SetupStepsScene    481f (451 audio + 30 pad)
//   Scene 4  AskAIScene         448f (418 audio + 30 pad)
//   Scene 5  PromptTipScene     417f (387 audio + 30 pad)
//   Scene 6  OutroScene         217f (187 audio + 30 pad)
//
// Total = 2486 - 5*15 = 2411 frames (~80.4s)
// ============================================================
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { WhatIsNLMScene } from "./scenes/WhatIsNLMScene";
import { SetupStepsScene } from "./scenes/SetupStepsScene";
import { AskAIScene } from "./scenes/AskAIScene";
import { PromptTipScene } from "./scenes/PromptTipScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15; // transition frames

const SCENE_FRAMES = {
  hook: 316,
  whatIsNLM: 607,
  setupSteps: 481,
  askAI: 448,
  promptTip: 417,
  outro: 217,
} as const;

export const NOTEBOOKLM_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 2486 - 75 = 2411

// Wrapper: renders scene content + audio together
const SceneWithAudio: React.FC<{
  audioSrc: string;
  children: React.ReactNode;
}> = ({ audioSrc, children }) => (
  <AbsoluteFill>
    {children}
    <Audio src={audioSrc} />
  </AbsoluteFill>
);

export const NotebookLMVox: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: Hook */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <SceneWithAudio audioSrc={staticFile("audio/nlm-v2/scene_01_hook.mp3")}>
          <HookScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: Hook -> WhatIsNLM (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 2: WhatIsNLM */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.whatIsNLM}>
        <SceneWithAudio audioSrc={staticFile("audio/nlm-v2/scene_02_whatisnlm.mp3")}>
          <WhatIsNLMScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: WhatIsNLM -> SetupSteps (wipe from-left) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 3: SetupSteps */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.setupSteps}>
        <SceneWithAudio audioSrc={staticFile("audio/nlm-v2/scene_03_setup.mp3")}>
          <SetupStepsScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: SetupSteps -> AskAI (slide from-right) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 4: AskAI */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.askAI}>
        <SceneWithAudio audioSrc={staticFile("audio/nlm-v2/scene_04_askai.mp3")}>
          <AskAIScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: AskAI -> PromptTip (wipe from-right) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 5: PromptTip */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.promptTip}>
        <SceneWithAudio audioSrc={staticFile("audio/nlm-v2/scene_05_prompt.mp3")}>
          <PromptTipScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: PromptTip -> Outro (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 6: Outro */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <SceneWithAudio audioSrc={staticFile("audio/nlm-v2/scene_06_outro.mp3")}>
          <OutroScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
