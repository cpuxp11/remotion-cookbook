import { AbsoluteFill, Sequence } from "remotion";
import { HookScene } from "./scenes/HookScene";
import { ContextScene } from "./scenes/ContextScene";
import { ChartScene } from "./scenes/ChartScene";
import { CompareScene } from "./scenes/CompareScene";
import { OutroScene } from "./scenes/OutroScene";
import { ScanLines } from "./components/ScanLines";
import { Vignette } from "./components/Vignette";
import { SCENES, COLORS } from "./constants";

// Pretendard 폰트 로드 (CDN)
const fontStyle = `
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-ExtraBold.woff2') format('woff2');
    font-weight: 900;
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

export const VoxHousing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* 글로벌 폰트 */}
      <style>{fontStyle}</style>

      {/* Scene 1: Hook */}
      <Sequence
        from={SCENES.hook.from}
        durationInFrames={SCENES.hook.duration}
        premountFor={30}
      >
        <HookScene />
      </Sequence>

      {/* Scene 2: Context */}
      <Sequence
        from={SCENES.context.from}
        durationInFrames={SCENES.context.duration}
        premountFor={30}
      >
        <ContextScene />
      </Sequence>

      {/* Scene 3: Chart */}
      <Sequence
        from={SCENES.chart.from}
        durationInFrames={SCENES.chart.duration}
        premountFor={30}
      >
        <ChartScene />
      </Sequence>

      {/* Scene 4: Country Compare */}
      <Sequence
        from={SCENES.compare.from}
        durationInFrames={SCENES.compare.duration}
        premountFor={30}
      >
        <CompareScene />
      </Sequence>

      {/* Scene 5: Outro */}
      <Sequence
        from={SCENES.outro.from}
        durationInFrames={SCENES.outro.duration}
        premountFor={30}
      >
        <OutroScene />
      </Sequence>

      {/* Vox 3-레이어 (전체 영상에 적용) */}
      <ScanLines opacity={0.10} />
      <Vignette intensity={0.50} />
    </AbsoluteFill>
  );
};
