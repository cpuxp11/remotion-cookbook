import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ChapterCard } from "../shared/components";
import { HookScene } from "./scenes/HookScene";
import { CostBreakdownScene } from "./scenes/CostBreakdownScene";
import { WheatPriceScene } from "./scenes/WheatPriceScene";
import { PriceHistoryScene } from "./scenes/PriceHistoryScene";
import { OutroScene } from "./scenes/OutroScene";

// ──────────────────────────────────────────────────────────────
// 씬 타임라인 (30fps 기준)
//    0 ~  180  (6s)  HookScene       — 빵값 카운터 3,500원
//  180 ~  270  (3s)  ChapterCard 01  — 빵값의 해부학
//  270 ~  540  (9s)  CostBreakdown   — 원가 구조 (WaffleChart)
//  540 ~  630  (3s)  ChapterCard 02  — 진짜 범인은?
//  630 ~  900  (9s)  WheatPrice      — 수입밀 가격 변화 (Bar + Callout)
//  900 ~ 1080  (6s)  PriceHistory    — 빵값 타임라인 (2015→2025)
// 1080 ~ 1260  (6s)  OutroScene      — SplitTextReveal + 출처
// ──────────────────────────────────────────────────────────────
export const BREAD_TOTAL_FRAMES = 1260; // 42초

export const BreadPrice: React.FC = () => {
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
          title="빵값의 해부학"
          subtitle="3,500원은 어디서 왔는가"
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
          subtitle="밀이 아니다, 환율이다"
          theme="dark"
          platform="youtube"
        />
      </Sequence>

      {/* Scene 5: Wheat Price History */}
      <Sequence from={630} durationInFrames={270} premountFor={30}>
        <WheatPriceScene />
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
