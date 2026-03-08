import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { COLORS, SCENE_FRAMES } from './constants';
import { Scene1Terminal } from './scenes/Scene1Terminal';
import { Scene2Home } from './scenes/Scene2Home';
import { Scene3Chat } from './scenes/Scene3Chat';
import { Scene4Provider } from './scenes/Scene4Provider';
import { Scene5MCP } from './scenes/Scene5MCP';
import { Scene6Messaging } from './scenes/Scene6Messaging';
import { Scene7Logo } from './scenes/Scene7Logo';
import { Scene8GitHub } from './scenes/Scene8GitHub';

const TRANSITION_FRAMES = 20;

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
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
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
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const scale = Math.min(scaleIn, scaleOut);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        backgroundColor: COLORS.bg,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const scenes = [
  { key: 'scene1', Component: Scene1Terminal, ...SCENE_FRAMES.scene1 },
  { key: 'scene2', Component: Scene2Home, ...SCENE_FRAMES.scene2 },
  { key: 'scene3', Component: Scene3Chat, ...SCENE_FRAMES.scene3 },
  { key: 'scene4', Component: Scene4Provider, ...SCENE_FRAMES.scene4 },
  { key: 'scene5', Component: Scene5MCP, ...SCENE_FRAMES.scene5 },
  { key: 'scene6', Component: Scene6Messaging, ...SCENE_FRAMES.scene6 },
  { key: 'scene7', Component: Scene7Logo, ...SCENE_FRAMES.scene7 },
  { key: 'scene8', Component: Scene8GitHub, ...SCENE_FRAMES.scene8 },
];

export const OpenClawd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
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
