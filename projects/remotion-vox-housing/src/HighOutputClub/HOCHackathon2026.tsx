import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS } from "../constants";
import { ScanLines } from "../components/ScanLines";
import { Vignette } from "../components/Vignette";
import { HOCHackHookScene } from "./HOCHackHookScene";
import { HOCHackStatsScene } from "./HOCHackStatsScene";
import { HOCHackCelebScene2 } from "./HOCHackCelebScene2";
import { HOCHackOutroScene } from "./HOCHackOutroScene";

// Pretendard 폰트
const fontStyle = `
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-ExtraBold.woff2') format('woff2');
    font-weight: 900;
    font-style: normal;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Regular.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
  }
  * { box-sizing: border-box; }
`;

// ─── 타임라인 (20초 = 600f @ 30fps) ──────────────────────────────────────────
// Scene 1: Hook   0  ~ 180f (6.0s) — 코딩하다 머리 빠지겠다 → 해냈잖아 ⚡
// Scene 2: Stats  180 ~ 360f (6.0s) — 70명 / 5시간 / 70개 카운터
// Scene 3: Celeb  360 ~ 510f (5.0s) — 수고하셨습니다
// Scene 4: Outro  510 ~ 600f (3.0s) — HOC 로고 + HIGH OUTPUT IS NOW.

export const HOC_HACKATHON_2026_FRAMES = 600;

export const HOCHackathon2026: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <style>{fontStyle}</style>

      {/* Scene 1 — Hook: 코딩하다 머리 빠지겠다 → 해냈잖아 ⚡ */}
      <Sequence from={0} durationInFrames={180} premountFor={30}>
        <HOCHackHookScene />
      </Sequence>

      {/* Scene 2 — Stats: 70명 / 5시간 / 70개 */}
      <Sequence from={180} durationInFrames={180} premountFor={30}>
        <HOCHackStatsScene />
      </Sequence>

      {/* Scene 3 — Celeb: 수고하셨습니다 */}
      <Sequence from={360} durationInFrames={150} premountFor={30}>
        <HOCHackCelebScene2 />
      </Sequence>

      {/* Scene 4 — Outro: HOC 로고 + HIGH OUTPUT IS NOW. */}
      <Sequence from={510} durationInFrames={90} premountFor={30}>
        <HOCHackOutroScene />
      </Sequence>

      {/* VOX 질감 레이어 */}
      <ScanLines opacity={0.08} />
      <Vignette intensity={0.38} />
    </AbsoluteFill>
  );
};
