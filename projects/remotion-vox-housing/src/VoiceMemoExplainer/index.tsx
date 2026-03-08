// ============================================================
// VoiceMemoExplainer — Voice Memo Automation (VOX Style) with Audio
// TransitionSeries: 6 scenes, audio-synced
//
// Scene timeline (30fps, transition T=15 frames)
//   Scene 1  HookScene            455f (425 audio + 30 pad)
//   Scene 2  FlowOverviewScene    683f (653 audio + 30 pad)
//   Scene 3  AutoActionsScene     519f (489 audio + 30 pad)
//   Scene 4  TechChallengeScene   649f (619 audio + 30 pad)
//   Scene 5  CostSetupScene       506f (476 audio + 30 pad)
//   Scene 6  OutroScene           204f (174 audio + 30 pad)
//
// Total = 3016 - 5*15 = 2941 frames (~98s)
// ============================================================
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { FlowOverviewScene } from "./scenes/FlowOverviewScene";
import { AutoActionsScene } from "./scenes/AutoActionsScene";
import { TechChallengeScene } from "./scenes/TechChallengeScene";
import { CostSetupScene } from "./scenes/CostSetupScene";
import { OutroScene } from "./scenes/OutroScene";
import { SubtitleOverlay } from "./SubtitleOverlay";
import { SCENE_NARRATIONS } from "./data";

const T = 15; // transition frames (overlap between scenes)

const SCENE_FRAMES = {
  hook: 455,
  flow: 683,
  actions: 519,
  tech: 649,
  cost: 506,
  outro: 204,
} as const;

export const VOICEMEMO_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 3016 - 75 = 2941

// Wrapper: renders scene content + audio + subtitle
const SceneWithAudio: React.FC<{
  audioSrc: string;
  narration: string;
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ audioSrc, narration, durationInFrames, children }) => (
  <AbsoluteFill>
    {children}
    <SubtitleOverlay
      text={narration}
      durationInFrames={durationInFrames}
      wordsPerPage={4}
    />
    <Audio src={audioSrc} />
  </AbsoluteFill>
);

export const VoiceMemoExplainer: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: Hook */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <SceneWithAudio audioSrc={staticFile("audio/voice-memo/scene_01_hook.mp3")} narration={SCENE_NARRATIONS.hook} durationInFrames={SCENE_FRAMES.hook}>
          <HookScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: Hook -> FlowOverview (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 2: FlowOverview */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.flow}>
        <SceneWithAudio audioSrc={staticFile("audio/voice-memo/scene_02_flow.mp3")} narration={SCENE_NARRATIONS.flow} durationInFrames={SCENE_FRAMES.flow}>
          <FlowOverviewScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: FlowOverview -> AutoActions (wipe from-left) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 3: AutoActions */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.actions}>
        <SceneWithAudio audioSrc={staticFile("audio/voice-memo/scene_03_actions.mp3")} narration={SCENE_NARRATIONS.actions} durationInFrames={SCENE_FRAMES.actions}>
          <AutoActionsScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: AutoActions -> TechChallenge (slide from-right) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 4: TechChallenge */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tech}>
        <SceneWithAudio audioSrc={staticFile("audio/voice-memo/scene_04_tech.mp3")} narration={SCENE_NARRATIONS.tech} durationInFrames={SCENE_FRAMES.tech}>
          <TechChallengeScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: TechChallenge -> CostSetup (wipe from-right) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 5: CostSetup */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.cost}>
        <SceneWithAudio audioSrc={staticFile("audio/voice-memo/scene_05_cost.mp3")} narration={SCENE_NARRATIONS.cost} durationInFrames={SCENE_FRAMES.cost}>
          <CostSetupScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>

      {/* Transition: CostSetup -> Outro (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* Scene 6: Outro */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <SceneWithAudio audioSrc={staticFile("audio/voice-memo/scene_06_outro.mp3")} narration={SCENE_NARRATIONS.outro} durationInFrames={SCENE_FRAMES.outro}>
          <OutroScene />
        </SceneWithAudio>
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
