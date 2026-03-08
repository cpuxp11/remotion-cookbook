// ============================================================
// WhyClaudeCode — 8씬 TransitionSeries 구성
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1 HookScene        210f (7초)
//   씬2 LimitScene       270f (9초)
//   씬3 CompareScene     240f (8초)
//   씬4 FileActionScene  300f (10초)
//   씬5 GitHubScene      240f (8초)
//   씬6 AgentScene       270f (9초)
//   씬7 PricingScene     270f (9초)
//   씬8 OutroScene       210f (7초)
//
// 총 = (210+270+240+300+240+270+270+210) - 7*15 = 2010 - 105 = 1905f
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { LimitScene } from "./scenes/LimitScene";
import { CompareScene } from "./scenes/CompareScene";
import { FileActionScene } from "./scenes/FileActionScene";
import { GitHubScene } from "./scenes/GitHubScene";
import { AgentScene } from "./scenes/AgentScene";
import { PricingScene } from "./scenes/PricingScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15;

const SCENE_FRAMES = {
  hook: 210,
  limit: 270,
  compare: 240,
  fileAction: 300,
  github: 240,
  agent: 270,
  pricing: 270,
  outro: 210,
} as const;

export const WHY_CLAUDE_CODE_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 2010 - 105 = 1905

export const WhyClaudeCode: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Limit (fade — zoom-through 대체: 감정 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 2: LimitScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.limit}>
        <LimitScene />
      </TransitionSeries.Sequence>

      {/* 전환: Limit → Compare (wipe from-left) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 3: CompareScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.compare}>
        <CompareScene />
      </TransitionSeries.Sequence>

      {/* 전환: Compare → FileAction (slide from-right) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 4: FileActionScene (피크1) */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.fileAction}>
        <FileActionScene />
      </TransitionSeries.Sequence>

      {/* 전환: FileAction → GitHub (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 5: GitHubScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.github}>
        <GitHubScene />
      </TransitionSeries.Sequence>

      {/* 전환: GitHub → Agent (slide from-right) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 6: AgentScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.agent}>
        <AgentScene />
      </TransitionSeries.Sequence>

      {/* 전환: Agent → Pricing (fade — zoom-through 대체) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 7: PricingScene (피크2) */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.pricing}>
        <PricingScene />
      </TransitionSeries.Sequence>

      {/* 전환: Pricing → Outro (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 8: OutroScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
