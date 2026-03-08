// ============================================================
// DiscordBotTutorial — 디스코드 인증 봇 튜토리얼
// TransitionSeries: 7씬 구성 (씬 간 전환 효과 포함)
//
// 씬 타임라인 (30fps, transition T=15프레임)
//   씬1 HookScene    150f  (5s)
//   씬2 DemoScene    180f  (6s)
//   씬3 Step1Scene   150f  (5s)
//   씬4 Step2Scene   150f  (5s)
//   씬5 Step3Scene   180f  (6s)
//   씬6 Step4Scene   150f  (5s)
//   씬7 OutroScene   120f  (4s)
//
// 총 길이 = (150+180+150+150+180+150+120) - 6*15 = 1080 - 90 = 990프레임 (~33s)
// ============================================================
import React from "react";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { DemoScene } from "./scenes/DemoScene";
import { Step1Scene } from "./scenes/Step1Scene";
import { Step2Scene } from "./scenes/Step2Scene";
import { Step3Scene } from "./scenes/Step3Scene";
import { Step4Scene } from "./scenes/Step4Scene";
import { OutroScene } from "./scenes/OutroScene";

// 전환 프레임 수
const T = 15;

// 각 씬 길이
const SCENE_FRAMES = {
  hook:   150,
  demo:   180,
  step1:  150,
  step2:  150,
  step3:  180,
  step4:  150,
  outro:  120,
} as const;

// TOTAL_FRAMES = 합계 - (씬수-1) * T
export const DISCORD_BOT_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 1080 - 90 = 990

export const DiscordBotTutorial: React.FC = () => {
  return (
    <TransitionSeries>
      {/* 씬 1: HookScene — 타이틀 + ❌→✅ 애니메이션 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
        <HookScene />
      </TransitionSeries.Sequence>

      {/* 전환: Hook → Demo (wipe: 새 장면 공개) */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 2: DemoScene — 디스코드 UI 데모 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.demo}>
        <DemoScene />
      </TransitionSeries.Sequence>

      {/* 전환: Demo → Step1 (fade: 챕터 전환) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 3: Step1Scene — 봇 만들기 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step1}>
        <Step1Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Step1 → Step2 (slide: 연속 스텝 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 4: Step2Scene — 서버에 초대 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step2}>
        <Step2Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Step2 → Step3 (slide: 연속 스텝 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 5: Step3Scene — 코드 설정 & 실행 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step3}>
        <Step3Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Step3 → Step4 (slide: 연속 스텝 흐름) */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 6: Step4Scene — 사용법 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step4}>
        <Step4Scene />
      </TransitionSeries.Sequence>

      {/* 전환: Step4 → Outro (fade: 마무리 톤 다운) */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 } })}
      />

      {/* 씬 7: OutroScene — 마무리 + 브랜딩 */}
      <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
