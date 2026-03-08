// ============================================================
// UnsafeBehavior — 불안전한 행동 기준 12가지 모션그래픽 영상
// TransitionSeries로 8씬 구성
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1  UBIntroScene       900f  (30s) — 88% 충격 통계
//   씬2  UBTitleScene       150f  (5s)  — 타이틀 카드
//   씬3  UBOverviewScene    750f  (25s) — 4그룹 개요 + 상벌운영
//   씬4  GroupAScene        1800f (60s) — 작업절차 ①②③
//   씬5  GroupBScene        1800f (60s) — 보호장비 ④⑤⑥
//   씬6  GroupCScene        1800f (60s) — 위험작업 ⑦⑧⑨
//   씬7  GroupDScene        1800f (60s) — 특수작업 ⑩⑪⑫
//   씬8  UBOutroScene       600f  (20s) — Yellow Card + 마무리
//
// 총 길이 = 9600 - 7*15 = 9495프레임 ≈ 5분 16초
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { UB_SCENE_FRAMES, T, SPRING } from "./data";
import { UBIntroScene } from "./scenes/UBIntroScene";
import { UBTitleScene } from "./scenes/UBTitleScene";
import { UBOverviewScene } from "./scenes/UBOverviewScene";
import { GroupAScene } from "./scenes/GroupAScene";
import { GroupBScene } from "./scenes/GroupBScene";
import { GroupCScene } from "./scenes/GroupCScene";
import { GroupDScene } from "./scenes/GroupDScene";
import { UBOutroScene } from "./scenes/UBOutroScene";

const transitionTiming = springTiming({
  config: { damping: 200 },
  durationInFrames: T,
});

export const UnsafeBehavior: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: 인트로 — 88% 충격 통계 */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.intro}>
        <UBIntroScene />
      </TransitionSeries.Sequence>

      {/* 전환: 1→2 wipe */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={transitionTiming}
      />

      {/* Scene 2: 타이틀 카드 */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.titleCard}>
        <UBTitleScene />
      </TransitionSeries.Sequence>

      {/* 전환: 2→3 fade */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      {/* Scene 3: 4그룹 개요 + 상벌운영 */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.overview}>
        <UBOverviewScene />
      </TransitionSeries.Sequence>

      {/* 전환: 3→4 slide */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 4: 그룹 A — 작업절차 ①②③ */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.groupA}>
        <GroupAScene />
      </TransitionSeries.Sequence>

      {/* 전환: 4→5 slide */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 5: 그룹 B — 보호장비 ④⑤⑥ */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.groupB}>
        <GroupBScene />
      </TransitionSeries.Sequence>

      {/* 전환: 5→6 slide */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 6: 그룹 C — 위험작업 ⑦⑧⑨ */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.groupC}>
        <GroupCScene />
      </TransitionSeries.Sequence>

      {/* 전환: 6→7 slide */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 7: 그룹 D — 특수작업 ⑩⑪⑫ */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.groupD}>
        <GroupDScene />
      </TransitionSeries.Sequence>

      {/* 전환: 7→8 fade */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      {/* Scene 8: Yellow Card + 마무리 */}
      <TransitionSeries.Sequence durationInFrames={UB_SCENE_FRAMES.outro}>
        <UBOutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
