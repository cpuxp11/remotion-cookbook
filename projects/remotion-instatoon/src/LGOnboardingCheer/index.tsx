// ── LG Onboarding Cheer — Main Composition ───────────────────────────────────
// VOX 다크 스타일 + LG 레드 팔레트
// 플랫폼: YouTube (1920x1080, 30fps)
// 총 540프레임 = 18초 (S1~S5 각 120f - 4×15 transition)
import React, { useState, useEffect } from "react";
import { AbsoluteFill, delayRender, continueRender } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { TOTAL_FRAMES, FPS, TRANSITION_FRAMES, SCENE_DURATIONS } from "./theme";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Welcome } from "./scenes/Scene2Welcome";
import { Scene3Together } from "./scenes/Scene3Together";
import { Scene4Cheer } from "./scenes/Scene4Cheer";
import { Scene5Outro } from "./scenes/Scene5Outro";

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

export const LGOnboardingCheer: React.FC = () => {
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
  const [S1, S2, S3, S4, S5] = SCENE_DURATIONS;

  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1: Hook — "LG 교육 온보딩" slam + 날짜 배지 */}
        <TransitionSeries.Sequence durationInFrames={S1} premountFor={30}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 2: Welcome — "새로운 시작을 축하합니다" stagger */}
        <TransitionSeries.Sequence durationInFrames={S2} premountFor={30}>
          <Scene2Welcome />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 3: Together — 키워드 pill stagger */}
        <TransitionSeries.Sequence durationInFrames={S3} premountFor={30}>
          <Scene3Together />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 4: Cheer — "여러분이 주인공!" kinetic + 원형 reveal + 파티클 */}
        <TransitionSeries.Sequence durationInFrames={S4} premountFor={30}>
          <Scene4Cheer />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Scene 5: Outro — "파이팅!" 마무리 */}
        <TransitionSeries.Sequence durationInFrames={S5} premountFor={30}>
          <Scene5Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
