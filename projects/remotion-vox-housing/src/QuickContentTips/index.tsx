// ============================================================
// QuickContentTips — 날먹 콘텐츠 추천
// Platform: Reels (1080x1920), Theme: dark, FPS: 30
//
// 씬 타임라인 (30fps, transition T=15프레임)
//   씬1 HookScene     150f  — "시간 없는데 콘텐츠 올려야 할 때?"
//   씬2 Tip1Scene     180f  — 뫼비우스의 계단 포맷
//   씬3 Tip2Scene     180f  — 인스타 리믹스 밈콘텐츠
//   씬4 Tip3Scene     150f  — 3초 타이틀 영상
//   씬5 OutroScene    120f  — 핵심 정리 + 출처
//
// 총 길이 = (150+180+180+150+120) - 4*15
//         = 780 - 60 = 720프레임 (24초)
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { Tip1Scene } from "./scenes/Tip1Scene";
import { Tip2Scene } from "./scenes/Tip2Scene";
import { Tip3Scene } from "./scenes/Tip3Scene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15;

const SCENE_FRAMES = {
  hook: 150,
  tip1: 180,
  tip2: 180,
  tip3: 150,
  outro: 120,
};

export const QUICK_CONTENT_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 780 - 60 = 720

export const QuickContentTips: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Tip1 (slide) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 2: Tip1Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tip1}>
        <Tip1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Tip1 → Tip2 (slide) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 3: Tip2Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tip2}>
        <Tip2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Tip2 → Tip3 (slide) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 4: Tip3Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tip3}>
        <Tip3Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Tip3 → Outro (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
      />

      {/* 씬 5: OutroScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
