import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS } from "../constants";
import { ScanLines } from "../components/ScanLines";
import { Vignette } from "../components/Vignette";
import { HOCHookScene } from "./HOCHookScene";
import { HOCCelebScene } from "./HOCCelebScene";
import { HOCOutroScene } from "./HOCOutroScene";

// Pretendard 폰트 (woff2 직접 로드)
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

// 10초 = 300 frames @ 30fps
// Hook:  0~110f  (3.7s) — 48시간 카운터
// Celeb: 110~220f (3.7s) — 해커톤 참가자 응원
// Outro: 220~300f (2.6s) — HIGH OUTPUT IS NOW.
export const HOC_TOTAL_FRAMES = 300;

export const HighOutputClub: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <style>{fontStyle}</style>

      <Sequence from={0} durationInFrames={110} premountFor={30}>
        <HOCHookScene />
      </Sequence>

      <Sequence from={110} durationInFrames={110} premountFor={30}>
        <HOCCelebScene />
      </Sequence>

      <Sequence from={220} durationInFrames={80} premountFor={30}>
        <HOCOutroScene />
      </Sequence>

      {/* VOX 질감 레이어 */}
      <ScanLines opacity={0.10} />
      <Vignette intensity={0.50} />
    </AbsoluteFill>
  );
};
