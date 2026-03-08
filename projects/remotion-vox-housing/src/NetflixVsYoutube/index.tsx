// ============================================================
// NetflixVsYoutube — 넷플릭스 vs 유튜브 프리미엄
// TransitionSeries로 11씬 구성 (씬 간 전환 효과 포함)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬01 HookScene         180f
//   씬02 Chapter1Scene     120f
//   씬03 PriceCompareScene 240f
//   씬04 Chapter2Scene     120f
//   씬05 SubscriberScene   210f
//   씬06 WatchTimeScene    180f
//   씬07 Chapter3Scene     120f
//   씬08 FeatureTableScene 240f
//   씬09 PriceHistoryScene 240f
//   씬10 VerdictScene      210f
//   씬11 OutroScene        150f
//
// 총 = (180+120+240+120+210+180+120+240+240+210+150) - 10*15
//    = 2010 - 150 = 1860프레임
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { Chapter1Scene } from "./scenes/Chapter1Scene";
import { PriceCompareScene } from "./scenes/PriceCompareScene";
import { Chapter2Scene } from "./scenes/Chapter2Scene";
import { SubscriberScene } from "./scenes/SubscriberScene";
import { WatchTimeScene } from "./scenes/WatchTimeScene";
import { Chapter3Scene } from "./scenes/Chapter3Scene";
import { FeatureTableScene } from "./scenes/FeatureTableScene";
import { PriceHistoryScene } from "./scenes/PriceHistoryScene";
import { VerdictScene } from "./scenes/VerdictScene";
import { OutroScene } from "./scenes/OutroScene";

// 전환 프레임 수
const T = 15;

// 각 씬 길이 (전환 오버랩 포함 전 raw 길이)
const SCENE_FRAMES = {
  hook:          180,
  chapter1:      120,
  priceCompare:  240,
  chapter2:      120,
  subscriber:    210,
  watchTime:     180,
  chapter3:      120,
  featureTable:  240,
  priceHistory:  240,
  verdict:       210,
  outro:         150,
};

// TOTAL_FRAMES = 합계 - (씬수-1) * T
export const NETFLIX_YOUTUBE_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 2010 - 150 = 1860

const springConfig = { config: { damping: 200 }, durationInFrames: T };

export const NetflixVsYoutube: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 01: HookScene — 28,400원 카운터 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Chapter1 (fade: 감정 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* 씬 02: Chapter1Scene — "가격 전쟁" */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter1}>
        <Chapter1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter → Data (wipe from-left: 새 정보 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming(springConfig)}
      />

      {/* 씬 03: PriceCompareScene — 요금제 카드 비교 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.priceCompare}>
        <PriceCompareScene />
      </TransitionSeries.Sequence>

      {/* 전환: Data → Chapter (fade: 챕터 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* 씬 04: Chapter2Scene — "숫자로 보는 격차" */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter2}>
        <Chapter2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter → Data (wipe: 데이터 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming(springConfig)}
      />

      {/* 씬 05: SubscriberScene — 듀얼 가입자 카운터 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.subscriber}>
        <SubscriberScene />
      </TransitionSeries.Sequence>

      {/* 전환: Data → Data (slide: 연속 정보 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming(springConfig)}
      />

      {/* 씬 06: WatchTimeScene — 가로 바 차트 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.watchTime}>
        <WatchTimeScene />
      </TransitionSeries.Sequence>

      {/* 전환: Data → Chapter (fade: 챕터 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* 씬 07: Chapter3Scene — "기능 대결" */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter3}>
        <Chapter3Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Chapter → Data (wipe: 테이블 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={springTiming(springConfig)}
      />

      {/* 씬 08: FeatureTableScene — 기능 비교 테이블 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.featureTable}>
        <FeatureTableScene />
      </TransitionSeries.Sequence>

      {/* 전환: Data → Data (slide: 연속 정보) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming(springConfig)}
      />

      {/* 씬 09: PriceHistoryScene — 가격 인상 타임라인 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.priceHistory}>
        <PriceHistoryScene />
      </TransitionSeries.Sequence>

      {/* 전환: Data → Verdict (fade: 판정 분위기 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* 씬 10: VerdictScene — 최종 판정 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.verdict}>
        <VerdictScene />
      </TransitionSeries.Sequence>

      {/* 전환: Verdict → Outro (fade: 마무리 톤 다운) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming(springConfig)}
      />

      {/* 씬 11: OutroScene — 클로징 + 출처 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
