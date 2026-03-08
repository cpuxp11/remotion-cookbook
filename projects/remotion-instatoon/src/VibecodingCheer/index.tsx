import React from 'react';
import { AbsoluteFill } from 'remotion';

const FONT_CSS = `
  @font-face {
    font-family: 'OngleipParkDahyeon';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/2411-3@1.0/Ownglyph_ParkDaHyun.woff2') format('woff2');
    font-weight: normal;
    font-display: swap;
  }
`;
import {
  TransitionSeries,
  linearTiming,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Contrast } from './scenes/Scene2Contrast';
import { Scene3Praise } from './scenes/Scene3Praise';
import { Scene4Badge } from './scenes/Scene4Badge';
import { Scene5Outro } from './scenes/Scene5Outro';
import { SCENE_FRAMES, COLOR } from './theme';

/**
 * VibecodingCheer — 금요일 바이브코딩 수강생 칭찬 영상
 * 5 scenes × 120 frames − 4 transitions × 15 frames = 540 frames (18s)
 */
export const VibecodingCheer: React.FC = () => {
  const tf = SCENE_FRAMES.transition;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <style>{FONT_CSS}</style>
      <TransitionSeries>

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook} premountFor={30}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.contrast} premountFor={30}>
          <Scene2Contrast />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.praise} premountFor={30}>
          <Scene3Praise />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.badge} premountFor={30}>
          <Scene4Badge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro} premountFor={30}>
          <Scene5Outro />
        </TransitionSeries.Sequence>

      </TransitionSeries>
    </AbsoluteFill>
  );
};
