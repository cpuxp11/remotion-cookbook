// ── Bread Price VOX Style — Main Composition ────────────────────────────────
// VOX 4색 팔레트: Yellow #FFEB00 / Light Gray #F1F3F2 / Dark Gray #4C4E4D / White #FFFFFF
// 플랫폼: Reels (1080x1920, 30fps)
// 총 300프레임 = 10초 (S1:120 + S2:105 + S3:105 - 2×15 transition)
import React, { useState, useEffect } from "react";
import { AbsoluteFill, delayRender, continueRender } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { TOTAL_FRAMES, FPS, TRANSITION_FRAMES, SCENE_DURATIONS } from "./theme";
import { Scene1Counter } from "./scenes/Scene1Counter";
import { Scene2BarChart } from "./scenes/Scene2BarChart";
import { Scene3KineticText } from "./scenes/Scene3KineticText";

// Re-export for Root.tsx
export { TOTAL_FRAMES, FPS };

// Pretendard 폰트 로더 — 반드시 npm/ CDN 경로 사용 (gh/ 경로는 404)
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

export const BreadPriceVox: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading Pretendard fonts"));

  useEffect(() => {
    loadPretendard()
      .then(() => continueRender(handle))
      .catch((err) => {
        console.error("Font load failed:", err);
        continueRender(handle); // 에러 경로에서도 반드시 continueRender 호출
      });
  }, [handle]);

  const T = TRANSITION_FRAMES;
  const [S1, S2, S3] = SCENE_DURATIONS;

  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1: Counter — 빵값 1,500원 → 3,500원 충격 숫자 (4초) */}
        <TransitionSeries.Sequence durationInFrames={S1} premountFor={30}>
          <Scene1Counter />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Bar Chart — 2020~2025 연도별 빵값 추이 (3.5초) */}
        <TransitionSeries.Sequence durationInFrames={S2} premountFor={30}>
          <Scene2BarChart />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: Kinetic Text — "물가는 계속 오르는데 월급은 그대로다" (3.5초) */}
        <TransitionSeries.Sequence durationInFrames={S3} premountFor={30}>
          <Scene3KineticText />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
