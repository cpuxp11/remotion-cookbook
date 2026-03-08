// ── AI Career VOX Style — Main Composition ───────────────────────────────────
// VOX 4색 팔레트: Yellow #FFEB00 / Light Gray #F1F3F2 / Dark Gray #4C4E4D / White #FFFFFF
// 시각적 앵커: 날아다니는 단어들 (AI 주제)
// 12fps 스터터 효과: 그래픽 요소에만 적용, 텍스트는 30fps 유지
import React, { useState, useEffect } from "react";
import { AbsoluteFill, delayRender, continueRender } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { TOTAL_FRAMES, FPS, TRANSITION_FRAMES, SCENE_DURATIONS } from "./theme";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Resume } from "./scenes/Scene2Resume";
import { Scene3Interview } from "./scenes/Scene3Interview";
import { Scene4Portfolio } from "./scenes/Scene4Portfolio";
import { Scene5Instructor } from "./scenes/Scene5Instructor";
import { Scene6CTA } from "./scenes/Scene6CTA";

// Re-export for Root.tsx
export { TOTAL_FRAMES, FPS };

// Pretendard 폰트 로더 — 반드시 npm/ CDN 경로 사용
const loadPretendard = async (): Promise<void> => {
  const weights = [
    { weight: "500", file: "Pretendard-Medium" },
    { weight: "600", file: "Pretendard-SemiBold" },
    { weight: "700", file: "Pretendard-Bold" },
    { weight: "800", file: "Pretendard-ExtraBold" },
    { weight: "900", file: "Pretendard-Black" },
  ];

  await Promise.all(
    weights.map(async ({ weight, file }) => {
      const face = new FontFace(
        "Pretendard",
        `url(https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/${file}.woff2)`,
        { weight }
      );
      await face.load();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (document.fonts as any).add(face);
    })
  );
};

export const AICareerVox: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading Pretendard fonts"));

  useEffect(() => {
    loadPretendard()
      .then(() => continueRender(handle))
      .catch((err) => {
        console.error("Font load failed:", err);
        continueRender(handle);
      });
  }, [handle]);

  const T = TRANSITION_FRAMES;
  const [S1, S2, S3, S4, S5, S6] = SCENE_DURATIONS;

  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1: Hook — "AI 시대, 판이 바뀌었다" */}
        <TransitionSeries.Sequence durationInFrames={S1} premountFor={30}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: 자소서 — AI로 3단계 완성 */}
        <TransitionSeries.Sequence durationInFrames={S2} premountFor={30}>
          <Scene2Resume />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: 면접 — AI가 완성하는 답변 */}
        <TransitionSeries.Sequence durationInFrames={S3} premountFor={30}>
          <Scene3Interview />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: 포트폴리오 — AI 자동화 전략 */}
        <TransitionSeries.Sequence durationInFrames={S4} premountFor={30}>
          <Scene4Portfolio />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: 강사 소개 — 최병찬 로워서드 */}
        <TransitionSeries.Sequence durationInFrames={S5} premountFor={30}>
          <Scene5Instructor />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 6: CTA — Kinetic Text + 파티클 */}
        <TransitionSeries.Sequence durationInFrames={S6} premountFor={30}>
          <Scene6CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
