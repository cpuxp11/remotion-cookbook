// ============================================================
// LotoSafety — LOTO 안전교육 모션그래픽 영상
// TransitionSeries로 10씬 구성 (씬 간 전환 효과 포함)
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬1  IntroScene           900f  (30s)
//   씬2  TitleCardScene       150f  (5s)
//   씬3  TableOfContentsScene 300f  (10s)
//   씬4  LegalBasisScene      1200f (40s)
//   씬5  LotoDefinitionScene  900f  (30s)
//   씬6  LotoPurposeScene     450f  (15s)
//   씬7  AccidentCasesScene   1200f (40s)
//   씬8  ProcedureScene       1500f (50s)
//   씬9  ApplicationScene     600f  (20s)
//   씬10 OutroScene           450f  (15s)
//
// 총 길이 = 7650 - 9*15 = 7515프레임 ≈ 4분 10초
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { SCENE_FRAMES, T, SPRING } from "./data";
import { IntroScene } from "./scenes/IntroScene";
import { TitleCardScene } from "./scenes/TitleCardScene";
import { TableOfContentsScene } from "./scenes/TableOfContentsScene";
import { LegalBasisScene } from "./scenes/LegalBasisScene";
import { LotoDefinitionScene } from "./scenes/LotoDefinitionScene";
import { LotoPurposeScene } from "./scenes/LotoPurposeScene";
import { AccidentCasesScene } from "./scenes/AccidentCasesScene";
import { ProcedureScene } from "./scenes/ProcedureScene";
import { ApplicationScene } from "./scenes/ApplicationScene";
import { OutroScene } from "./scenes/OutroScene";

const transitionTiming = springTiming({
  config: { damping: 200 },
  durationInFrames: T,
});

export const LotoSafety: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: 인트로 — 충격 데이터 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 1→2 wipe (인트로→본편) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={transitionTiming}
      />

      {/* Scene 2: 타이틀 카드 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.titleCard}>
        <TitleCardScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 2→3 fade (타이틀→목차) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      {/* Scene 3: 목차 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.toc}>
        <TableOfContentsScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 3→4 slide (정보 흐름 시작) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 4: 법적 근거 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.legalBasis}>
        <LegalBasisScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 4→5 slide (연속 정보) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 5: LOTO 정의 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.definition}>
        <LotoDefinitionScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 5→6 fade (정의→목적 톤 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      {/* Scene 6: LOTO 목적 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.purpose}>
        <LotoPurposeScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 6→7 wipe (이론→사례 긴장감) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={transitionTiming}
      />

      {/* Scene 7: 사고 사례 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.accidents}>
        <AccidentCasesScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 7→8 wipe (사고→절차) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={transitionTiming}
      />

      {/* Scene 8: LOTO 작업 절차 8단계 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.procedure}>
        <ProcedureScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 8→9 slide (연속 정보) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transitionTiming}
      />

      {/* Scene 9: LOTO가 필요한 작업 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.application}>
        <ApplicationScene />
      </TransitionSeries.Sequence>

      {/* 전환: Scene 9→10 fade (마무리 톤 다운) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      {/* Scene 10: 마무리 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
