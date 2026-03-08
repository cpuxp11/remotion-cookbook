import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ChapterCard } from "../shared/components";
import { HookScene } from "./scenes/HookScene";
import { CostBreakdownScene } from "./scenes/CostBreakdownScene";
import { DeliveryFeeScene } from "./scenes/DeliveryFeeScene";
import { PriceHistoryScene } from "./scenes/PriceHistoryScene";
import { OutroScene } from "./scenes/OutroScene";

// ──────────────────────────────────────────────────────────────
// 씬 타임라인 (30fps 기준)
//   0  ~ 180  (6s)  HookScene      — 치킨 가격 카운터
// 180  ~ 270  (3s)  ChapterCard 01 — 치킨값의 해부학
// 270  ~ 540  (9s)  CostBreakdown  — 원가 구조 (WaffleChart)
// 540  ~ 630  (3s)  ChapterCard 02 — 진짜 범인은?
// 630  ~ 900  (9s)  DeliveryFee    — 수수료율 변화 (Bar + Callout)
// 900  ~ 1080 (6s)  PriceHistory   — 가격 타임라인
// 1080 ~ 1260 (6s)  OutroScene     — SplitTextReveal + 출처
// ──────────────────────────────────────────────────────────────
export const CHICKEN_TOTAL_FRAMES = 1260; // 42초

export const ChickenPrice: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Scene 1: Hook */}
      <Sequence from={0} durationInFrames={180} premountFor={30}>
        <HookScene />
      </Sequence>

      {/* Scene 2: Chapter 01 */}
      <Sequence from={180} durationInFrames={90} premountFor={30}>
        <ChapterCard
          number={1}
          title="치킨값의 해부학"
          subtitle="32,000원은 어디서 왔는가"
          theme="dark"
          platform="youtube"
        />
      </Sequence>

      {/* Scene 3: Cost Breakdown */}
      <Sequence from={270} durationInFrames={270} premountFor={30}>
        <CostBreakdownScene />
      </Sequence>

      {/* Scene 4: Chapter 02 */}
      <Sequence from={540} durationInFrames={90} premountFor={30}>
        <ChapterCard
          number={2}
          title="진짜 범인은?"
          subtitle="닭이 아니다, 플랫폼이다"
          theme="dark"
          platform="youtube"
        />
      </Sequence>

      {/* Scene 5: Delivery Fee History */}
      <Sequence from={630} durationInFrames={270} premountFor={30}>
        <DeliveryFeeScene />
      </Sequence>

      {/* Scene 6: Price History */}
      <Sequence from={900} durationInFrames={180} premountFor={30}>
        <PriceHistoryScene />
      </Sequence>

      {/* Scene 7: Outro */}
      <Sequence from={1080} durationInFrames={180} premountFor={30}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
