import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { Scene1Login } from './scenes/GPTers/Scene1Login';
import { Scene2Home } from './scenes/GPTers/Scene2Home';
import { Scene3Practice } from './scenes/GPTers/Scene3Practice';
import { Scene4Catalog } from './scenes/GPTers/Scene4Catalog';
import { Scene5Community } from './scenes/GPTers/Scene5Community';
import { Scene6Channels } from './scenes/GPTers/Scene6Channels';
import { Scene7Brand } from './scenes/GPTers/Scene7Brand';
import { Scene8CTA } from './scenes/GPTers/Scene8CTA';

const BG = '#0c0a09';
const TRANSITION_FRAMES = 20;

const SCENE_FRAMES = {
  scene1: { start: 0, duration: 120 },
  scene2: { start: 120, duration: 150 },
  scene3: { start: 270, duration: 160 },
  scene4: { start: 430, duration: 130 },
  scene5: { start: 560, duration: 140 },
  scene6: { start: 700, duration: 120 },
  scene7: { start: 820, duration: 180 },
  scene8: { start: 1000, duration: 110 },
} as const;

interface SceneWrapperProps {
  children: React.ReactNode;
  durationInFrames: number;
}

const SceneWrapper: React.FC<SceneWrapperProps> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Fade in at start
  const fadeIn = interpolate(frame, [0, TRANSITION_FRAMES], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fade out at end
  const fadeOut = interpolate(
    frame,
    [durationInFrames - TRANSITION_FRAMES, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const opacity = Math.min(fadeIn, fadeOut);
  const scaleIn = interpolate(frame, [0, TRANSITION_FRAMES], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scaleOut = interpolate(
    frame,
    [durationInFrames - TRANSITION_FRAMES, durationInFrames],
    [1, 0.95],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const scale = Math.min(scaleIn, scaleOut);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        backgroundColor: BG,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const scenes = [
  { key: 'scene1', Component: Scene1Login, ...SCENE_FRAMES.scene1 },
  { key: 'scene2', Component: Scene2Home, ...SCENE_FRAMES.scene2 },
  { key: 'scene3', Component: Scene3Practice, ...SCENE_FRAMES.scene3 },
  { key: 'scene4', Component: Scene4Catalog, ...SCENE_FRAMES.scene4 },
  { key: 'scene5', Component: Scene5Community, ...SCENE_FRAMES.scene5 },
  { key: 'scene6', Component: Scene6Channels, ...SCENE_FRAMES.scene6 },
  { key: 'scene7', Component: Scene7Brand, ...SCENE_FRAMES.scene7 },
  { key: 'scene8', Component: Scene8CTA, ...SCENE_FRAMES.scene8 },
];

export const GPTers: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      {scenes.map((scene) => (
        <Sequence
          key={scene.key}
          from={scene.start}
          durationInFrames={scene.duration}
          name={scene.key}
        >
          <SceneWrapper durationInFrames={scene.duration}>
            <scene.Component />
          </SceneWrapper>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
