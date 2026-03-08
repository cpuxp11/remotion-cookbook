// Terminal.tsx — refined terminal display, no chrome dots
// Typing animation: 3f/Korean char, 2f/ASCII char, 15f pause between lines

import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLOR, FONT, TYPE } from '../theme';

interface TerminalProps {
  lines: readonly string[];
  highlightWords: readonly string[];
  startFrame?: number;
}

// Measure how many frames a line takes to type
function lineTypingFrames(line: string): number {
  let frames = 0;
  for (const ch of line) {
    // ASCII range = 2f, Korean/other = 3f
    frames += ch.codePointAt(0)! < 128 ? 2 : 3;
  }
  return frames;
}

// Render a line with highlighted words in accent color
function renderLine(
  line: string,
  highlightWords: readonly string[],
  visibleChars: number
): React.ReactNode {
  const visible = line.slice(0, visibleChars);

  // Build segments
  const segments: { text: string; highlight: boolean }[] = [];
  let remaining = visible;
  let cursor = 0;

  while (cursor < visible.length) {
    let matched = false;
    for (const word of highlightWords) {
      if (remaining.startsWith(word)) {
        segments.push({ text: word, highlight: true });
        cursor += word.length;
        remaining = remaining.slice(word.length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      // Find next highlight start
      let nextHL = remaining.length;
      for (const word of highlightWords) {
        const idx = remaining.indexOf(word);
        if (idx !== -1 && idx < nextHL) nextHL = idx;
      }
      const chunk = remaining.slice(0, nextHL || 1);
      segments.push({ text: chunk, highlight: false });
      cursor += chunk.length;
      remaining = remaining.slice(chunk.length);
    }
  }

  return segments.map((seg, i) => (
    <span
      key={i}
      style={{ color: seg.highlight ? COLOR.accent : '#D4D4D4' }}
    >
      {seg.text}
    </span>
  ));
}

export const Terminal: React.FC<TerminalProps> = ({
  lines,
  highlightWords,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  // Pre-compute per-line frame offsets
  const PAUSE = 15; // frames between lines
  const lineInfo: { startF: number; typingF: number }[] = [];
  let acc = 0;
  for (const line of lines) {
    lineInfo.push({ startF: acc, typingF: lineTypingFrames(line) });
    acc += lineTypingFrames(line) + PAUSE;
  }

  const containerOpacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity: containerOpacity,
        width: '100%',
        backgroundColor: COLOR.ink,
        border: `1px solid ${COLOR.quiet}`,
        borderRadius: 8,
        padding: 40,
        boxSizing: 'border-box',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      }}
    >
      {lines.map((line, i) => {
        const info = lineInfo[i];
        const lineLocalFrame = localFrame - info.startF;

        // Count visible chars based on timing
        let visibleChars = 0;
        if (lineLocalFrame > 0) {
          let charFrameCursor = 0;
          for (const ch of line) {
            const cost = ch.codePointAt(0)! < 128 ? 2 : 3;
            if (charFrameCursor + cost <= lineLocalFrame) {
              visibleChars++;
              charFrameCursor += cost;
            } else {
              break;
            }
          }
        }

        const lineOpacity = lineLocalFrame >= 0 ? 1 : 0;

        return (
          <div
            key={i}
            style={{
              fontFamily: FONT.code,
              fontSize: 34,
              lineHeight: 1.6,
              fontWeight: 400,
              opacity: lineOpacity,
              marginBottom: i < lines.length - 1 ? 8 : 0,
              minHeight: 54,
            }}
          >
            {renderLine(line, highlightWords, visibleChars)}
            {/* Blinking cursor on active line */}
            {lineLocalFrame >= 0 && visibleChars < line.length && (
              <span
                style={{
                  color: COLOR.accent,
                  opacity: Math.floor(localFrame / 8) % 2 === 0 ? 1 : 0,
                }}
              >
                |
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
