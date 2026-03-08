// ============================================================
// SeoulVsTokyo — 서울 vs 도쿄, 직장인 하루
// TransitionSeries로 7씬 구성
//
// CoffeePrice와의 차이점:
//   - SplitScreen (좌우 분할 비교)
//   - BeforeAfter (와이퍼 전환)
//   - WaffleChart (격자 비율 시각화)
//   - 양방향 바 차트 (중앙 기준 좌우)
//   - SplitTextReveal (단어별 등장)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1 HookScene          180f  — SplitTextReveal + 카운터
//   씬2 Chapter1Scene      120f  — ChapterCard
//   씬3 DailyCompareScene  240f  — SplitScreen (좌우 일과)
//   씬4 Chapter2Scene      120f  — ChapterCard
//   씬5 CostBarScene       210f  — 양방향 바 차트
//   씬6 RentCompareScene   240f  — BeforeAfter + WaffleChart
//   씬7 OutroScene         180f  — 요약 카드 + 출처
//
// 총 길이 = 1290 - 6*15 = 1200프레임 (40초)
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { Chapter1Scene } from "./scenes/Chapter1Scene";
import { DailyCompareScene } from "./scenes/DailyCompareScene";
import { Chapter2Scene } from "./scenes/Chapter2Scene";
import { CostBarScene } from "./scenes/CostBarScene";
import { RentCompareScene } from "./scenes/RentCompareScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15; // 전환 프레임

const SCENE_FRAMES = {
  hook: 180,
  chapter1: 120,
  dailyCompare: 240,
  chapter2: 120,
  costBar: 210,
  rentCompare: 240,
  outro: 180,
};

export const SEOUL_TOKYO_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 1290 - 90 = 1200

export const SeoulVsTokyo: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene — 점심값 카운터 + SplitTextReveal */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Chapter1 (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 2: Chapter1Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter1}>
        <Chapter1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter1 → DailyCompare (wipe: 좌우 분할 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 3: DailyCompareScene — SplitScreen */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.dailyCompare}>
        <DailyCompareScene />
      </TransitionSeries.Sequence>

      {/* 전환: DailyCompare → Chapter2 (fade) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 4: Chapter2Scene */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter2}>
        <Chapter2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter2 → CostBar (slide: 데이터 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 5: CostBarScene — 양방향 바 차트 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.costBar}>
        <CostBarScene />
      </TransitionSeries.Sequence>

      {/* 전환: CostBar → RentCompare (wipe: 와이퍼 연출과 연결) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 6: RentCompareScene — BeforeAfter + WaffleChart */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.rentCompare}>
        <RentCompareScene />
      </TransitionSeries.Sequence>

      {/* 전환: RentCompare → Outro (fade: 마무리) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 7: OutroScene — 요약 + 출처 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
