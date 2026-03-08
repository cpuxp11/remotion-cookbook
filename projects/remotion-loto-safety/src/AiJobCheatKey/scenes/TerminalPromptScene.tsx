import React from 'react';
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, SPRING } from '../theme';
import { SCENE_DATA } from '../data';
import { TerminalFrame } from '../components/TerminalFrame';

const d = SCENE_DATA.terminalPrompt;

export const TerminalPromptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Terminal frame entry — slide up with card spring
  const frameSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: SPRING.card,
  });
  const frameOpacity = Math.min(1, frameSpring);
  const frameY = (1 - frameSpring) * 80;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            opacity: frameOpacity,
            transform: `translateY(${frameY}px)`,
          }}
        >
          <TerminalFrame
            titleText={d.titleBar}
            lines={d.lines}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
