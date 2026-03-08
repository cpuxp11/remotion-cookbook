// ============================================================
// ChatGPT vs Claude — AI 대결 인포그래픽
// Platform: Reels (1080x1920), Theme: dark, FPS: 30
//
// 씬 타임라인 (30fps, transition T=15프레임)
//   씬1 HookScene         180f  — "GPT vs Claude, 누가 이길까?" SplitTextReveal
//   씬2 Chapter1Scene     90f   — ChapterCard "Round 1: 두뇌 싸움"
//   씬3 BenchmarkBarScene 180f  — 벤치마크 양방향 바 차트
//   씬4 Chapter2Scene     90f   — ChapterCard "Round 2: 가성비"
//   씬5 PricingScene      180f  — 가격/컨텍스트/속도 비교
//   씬6 VerdictScene      180f  — 총평 (상황별 승자)
//   씬7 OutroScene        150f  — 출처 + 구독 CTA
//
// 총 길이 = (180+90+180+90+180+180+150) - 6*15
//         = 1050 - 90 = 960프레임 (32초)
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { Chapter1Scene } from "./scenes/Chapter1Scene";
import { BenchmarkBarScene } from "./scenes/BenchmarkBarScene";
import { Chapter2Scene } from "./scenes/Chapter2Scene";
import { PricingScene } from "./scenes/PricingScene";
import { VerdictScene } from "./scenes/VerdictScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15; // 전환 프레임

const SCENE_FRAMES = {
  hook:       180,
  chapter1:    90,
  benchmark:  180,
  chapter2:    90,
  pricing:    180,
  verdict:    180,
  outro:      150,
};

export const CHATGPT_CLAUDE_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 1050 - 90 = 960

export const ChatGPTvsClaude: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Chapter1 (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 2: Chapter1 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter1}>
        <Chapter1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter1 → Benchmark (wipe: 새 정보 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 3: BenchmarkBarScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.benchmark}>
        <BenchmarkBarScene />
      </TransitionSeries.Sequence>

      {/* 전환: Benchmark → Chapter2 (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 4: Chapter2 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter2}>
        <Chapter2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter2 → Pricing (slide: 연속 정보) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 5: PricingScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.pricing}>
        <PricingScene />
      </TransitionSeries.Sequence>

      {/* 전환: Pricing → Verdict (wipe: 결론 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 6: VerdictScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.verdict}>
        <VerdictScene />
      </TransitionSeries.Sequence>

      {/* 전환: Verdict → Outro (fade: 마무리) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 7: OutroScene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
