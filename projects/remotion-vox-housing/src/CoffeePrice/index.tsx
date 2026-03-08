// ============================================================
// CoffeePrice — 아메리카노 5,000원 시대
// TransitionSeries로 7씬 구성 (씬 간 전환 효과 포함)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1 HookScene         180f
//   씬2 Chapter1Scene     150f
//   씬3 CostBreakdownScene 240f
//   씬4 Chapter2Scene     150f
//   씬5 PriceHistoryScene 210f
//   씬6 ComparisonScene   180f
//   씬7 OutroScene        150f
//
// 총 길이 = (180+150+240+150+210+180+150) - 6*15 = 1260 - 90 = 1170프레임
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { Chapter1Scene } from "./scenes/Chapter1Scene";
import { CostBreakdownScene } from "./scenes/CostBreakdownScene";
import { Chapter2Scene } from "./scenes/Chapter2Scene";
import { PriceHistoryScene } from "./scenes/PriceHistoryScene";
import { ComparisonScene } from "./scenes/ComparisonScene";
import { OutroScene } from "./scenes/OutroScene";

// 전환 프레임 수
const T = 15;

// 각 씬 길이 (전환 오버랩 포함 전 raw 길이)
const SCENE_FRAMES = {
  hook:      180,
  chapter1:  150,
  costBreak: 240,
  chapter2:  150,
  priceHist: 210,
  comparison: 180,
  outro:     150,
};

// TOTAL_FRAMES = 합계 - (씬수-1) * T
export const COFFEE_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 1260 - 90 = 1170

export const CoffeePrice: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene — Trail + noise2D */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Chapter1 (fade: 감정 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 2: Chapter1Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter1}>
        <Chapter1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter1 → CostBreakdown (wipe: 새 정보 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 3: CostBreakdownScene — makePie + AnnotationCallout */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.costBreak}>
        <CostBreakdownScene />
      </TransitionSeries.Sequence>

      {/* 전환: CostBreakdown → Chapter2 (fade: 챕터 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 4: Chapter2Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter2}>
        <Chapter2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter2 → PriceHistory (wipe: 데이터 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 5: PriceHistoryScene — evolvePath + getPointAtLength + noise2D */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.priceHist}>
        <PriceHistoryScene />
      </TransitionSeries.Sequence>

      {/* 전환: PriceHistory → Comparison (slide: 연속 정보 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 6: ComparisonScene — WaffleChart + fitText */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.comparison}>
        <ComparisonScene />
      </TransitionSeries.Sequence>

      {/* 전환: Comparison → Outro (fade: 마무리 톤 다운) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 7: OutroScene — SplitTextReveal + FilmGrain */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
