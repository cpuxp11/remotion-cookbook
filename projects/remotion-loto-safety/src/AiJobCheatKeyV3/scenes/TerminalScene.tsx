// TerminalScene.tsx — Scene 4 (240f)
// Terminal typing animation + "복사해서 바로 사용" CTA below

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';
import { Terminal } from '../components/Terminal';

// Calculate total typing frames for all lines to know when CTA appears
function lineTypingFrames(line: string): number {
  let frames = 0;
  for (const ch of line) {
    frames += ch.codePointAt(0)! < 128 ? 2 : 3;
  }
  return frames;
}

const PAUSE = 15;
const TYPING_START = 15;

function totalTypingDuration(lines: readonly string[]): number {
  let total = 0;
  for (const line of lines) {
    total += lineTypingFrames(line) + PAUSE;
  }
  return total;
}

export const TerminalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typingDuration = totalTypingDuration(DATA.terminal.lines);
  const ctaStartFrame = TYPING_START + typingDuration;

  const ctaProgress = spring({
    frame: Math.max(0, frame - ctaStartFrame),
    fps,
    config: SPRING.smooth,
  });
  const ctaOpacity = interpolate(ctaProgress, [0, 1], [0, 1]);
  const ctaY = interpolate(ctaProgress, [0, 1], [12, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.paper,
        paddingLeft: LAYOUT.marginX,
        paddingRight: LAYOUT.marginX,
        paddingTop: LAYOUT.safeTop,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
      }}
    >
      {/* Terminal block */}
      <Terminal
        lines={DATA.terminal.lines}
        highlightWords={DATA.terminal.highlightWords}
        startFrame={TYPING_START}
      />

      {/* CTA text below terminal on paper bg */}
      <div
        style={{
          marginTop: 32,
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px)`,
          fontFamily: FONT.primary,
          fontSize: TYPE.body.fontSize,
          lineHeight: TYPE.body.lineHeight,
          letterSpacing: TYPE.body.letterSpacing,
          fontWeight: 600,
          color: COLOR.accent,
        }}
      >
        {DATA.terminal.cta}
      </div>
    </AbsoluteFill>
  );
};
