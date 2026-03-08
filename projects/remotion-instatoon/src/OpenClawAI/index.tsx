import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import {
  TransitionSeries,
  linearTiming,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Problem } from './scenes/Scene2Problem';
import { Scene3Solution } from './scenes/Scene3Solution';
import { Scene4Demo } from './scenes/Scene4Demo';
import { Scene5Result } from './scenes/Scene5Result';
import { Scene6CTA } from './scenes/Scene6CTA';
import { SCENE_FRAMES, COLOR } from './theme';

const FONT_CSS = `
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
    font-weight: 700 900;
    font-display: swap;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-SemiBold.woff2') format('woff2');
    font-weight: 600;
    font-display: swap;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Medium.woff2') format('woff2');
    font-weight: 500;
    font-display: swap;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Regular.woff2') format('woff2');
    font-weight: 400;
    font-display: swap;
  }
`;

/**
 * OpenClawAI — OpenClaw AI 비서 활용법 인포그래픽
 * 6 scenes × 120 frames − 5 transitions × 15 frames = 645 frames (21.5s)
 *
 * Scene 1: Hook        — 24시간 일하는 AI 팀원
 * Scene 2: Problem     — 매일 반복되는 질문들
 * Scene 3: Solution    — OpenClaw + Claude Opus + Slack
 * Scene 4: Demo        — 자연어로 설정 끝 (채팅 UI)
 * Scene 5: Result      — Before vs After 비교표
 * Scene 6: CTA         — 나만의 AI 팀원, OpenClaw로 시작하기
 */
// Audio file paths
const AUDIO = {
  scene1: staticFile('audio/openclaw/scene1_hook.mp3'),
  scene2: staticFile('audio/openclaw/scene2_problem.mp3'),
  scene3: staticFile('audio/openclaw/scene3_solution.mp3'),
  scene4: staticFile('audio/openclaw/scene4_demo.mp3'),
  scene5: staticFile('audio/openclaw/scene5_result.mp3'),
  scene6: staticFile('audio/openclaw/scene6_cta.mp3'),
};

// Calculate scene start frames (accounting for transitions)
const sceneStarts = {
  scene1: 0,
  scene2: SCENE_FRAMES.hook - SCENE_FRAMES.transition,
  scene3: SCENE_FRAMES.hook + SCENE_FRAMES.problem - 2 * SCENE_FRAMES.transition,
  scene4: SCENE_FRAMES.hook + SCENE_FRAMES.problem + SCENE_FRAMES.solution - 3 * SCENE_FRAMES.transition,
  scene5: SCENE_FRAMES.hook + SCENE_FRAMES.problem + SCENE_FRAMES.solution + SCENE_FRAMES.demo - 4 * SCENE_FRAMES.transition,
  scene6: SCENE_FRAMES.hook + SCENE_FRAMES.problem + SCENE_FRAMES.solution + SCENE_FRAMES.demo + SCENE_FRAMES.result - 5 * SCENE_FRAMES.transition,
};

export const OpenClawAI: React.FC = () => {
  const tf = SCENE_FRAMES.transition;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <style>{FONT_CSS}</style>

      {/* Audio tracks — one per scene, offset to match TransitionSeries timing */}
      <Sequence from={sceneStarts.scene1} name="Audio-Scene1">
        <Audio src={AUDIO.scene1} volume={0.9} />
      </Sequence>
      <Sequence from={sceneStarts.scene2} name="Audio-Scene2">
        <Audio src={AUDIO.scene2} volume={0.9} />
      </Sequence>
      <Sequence from={sceneStarts.scene3} name="Audio-Scene3">
        <Audio src={AUDIO.scene3} volume={0.9} />
      </Sequence>
      <Sequence from={sceneStarts.scene4} name="Audio-Scene4">
        <Audio src={AUDIO.scene4} volume={0.9} />
      </Sequence>
      <Sequence from={sceneStarts.scene5} name="Audio-Scene5">
        <Audio src={AUDIO.scene5} volume={0.9} />
      </Sequence>
      <Sequence from={sceneStarts.scene6} name="Audio-Scene6">
        <Audio src={AUDIO.scene6} volume={0.9} />
      </Sequence>

      <TransitionSeries>

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook} premountFor={30}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.problem} premountFor={30}>
          <Scene2Problem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.solution} premountFor={30}>
          <Scene3Solution />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.demo} premountFor={30}>
          <Scene4Demo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.result} premountFor={30}>
          <Scene5Result />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({ durationInFrames: tf })}
          presentation={fade()}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.cta} premountFor={30}>
          <Scene6CTA />
        </TransitionSeries.Sequence>

      </TransitionSeries>
    </AbsoluteFill>
  );
};
