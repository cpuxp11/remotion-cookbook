import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { HOCTerminalScene2026 } from "./HOCTerminalScene2026";
import { HOCEnergyScene2026 } from "./HOCEnergyScene2026";
import { HOCIdentityScene2026 } from "./HOCIdentityScene2026";
import { HOCPixelOutro2026 } from "./HOCPixelOutro2026";

const fontStyle = `
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-ExtraBold.woff2') format('woff2');
    font-weight: 900;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
    font-weight: 700;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Regular.woff2') format('woff2');
    font-weight: 400;
  }
  * { box-sizing: border-box; }
`;

// Scene 1: Terminal   0  ~ 150f  (5.0s)
// Scene 2: Energy   150 ~ 300f  (5.0s)
// Scene 3: Identity 300 ~ 420f  (4.0s)
// Scene 4: Pixel    420 ~ 600f  (6.0s)
export const HOC_TERMINAL_2026_FRAMES = 600;

export const HOCHackathonTerminal2026: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1100F5" }}>
      <style>{fontStyle}</style>

      <Sequence from={0} durationInFrames={150} premountFor={30}>
        <HOCTerminalScene2026 />
      </Sequence>

      <Sequence from={150} durationInFrames={150} premountFor={30}>
        <HOCEnergyScene2026 />
      </Sequence>

      <Sequence from={300} durationInFrames={120} premountFor={30}>
        <HOCIdentityScene2026 />
      </Sequence>

      <Sequence from={420} durationInFrames={180} premountFor={30}>
        <HOCPixelOutro2026 />
      </Sequence>
    </AbsoluteFill>
  );
};
