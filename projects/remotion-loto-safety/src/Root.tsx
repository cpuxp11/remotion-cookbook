import React from "react";
import { Composition } from "remotion";
import { LotoSafety } from "./LotoSafety";
import { LOTO_TOTAL_FRAMES } from "./LotoSafety/data";
import { UnsafeBehavior } from "./UnsafeBehavior";
import { UB_TOTAL_FRAMES } from "./UnsafeBehavior/data";
import { TextEffectsTest, EFFECTS_TOTAL_FRAMES } from "./TextEffectsTest";
import { TransitionEffectsTest, TRANSITION_TOTAL_FRAMES } from "./TransitionEffectsTest";
import { LotoSafetyV2, TOTAL_FRAMES as V2_TOTAL_FRAMES } from "./LotoSafetyV2";
import { AiJobCheatKey, TOTAL_FRAMES as AJ_TOTAL_FRAMES } from "./AiJobCheatKey";
import { AiJobCheatKeyV2, TOTAL_FRAMES as AJV2_TOTAL_FRAMES } from "./AiJobCheatKeyV2";
import { AiJobCheatKeyV3, TOTAL_FRAMES as AJV3_TOTAL_FRAMES } from "./AiJobCheatKeyV3";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LotoSafety"
        component={LotoSafety}
        durationInFrames={LOTO_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="UnsafeBehavior"
        component={UnsafeBehavior}
        durationInFrames={UB_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TextEffectsTest"
        component={TextEffectsTest}
        durationInFrames={EFFECTS_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TransitionEffectsTest"
        component={TransitionEffectsTest}
        durationInFrames={TRANSITION_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LotoSafetyV2"
        component={LotoSafetyV2}
        durationInFrames={V2_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AiJobCheatKey"
        component={AiJobCheatKey}
        durationInFrames={AJ_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AiJobCheatKeyV2"
        component={AiJobCheatKeyV2}
        durationInFrames={AJV2_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AiJobCheatKeyV3"
        component={AiJobCheatKeyV3}
        durationInFrames={AJV3_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
