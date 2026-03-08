import React from 'react';
import {
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, TYPE } from '../theme';

interface TerminalLine {
  text: string;
  color: 'default' | 'keyword' | 'keyValue' | 'keyValueHex';
}

interface TerminalFrameProps {
  titleText: string;
  lines: readonly TerminalLine[];
}

// Typing speed: 3f per Korean char, 2f per ASCII char, 15f pause between lines
const getCharDelay = (char: string): number => {
  // Korean characters: Unicode range AC00-D7AF
  if (/[\uAC00-\uD7AF]/.test(char)) return 3;
  return 2;
};

const computeLineTimings = (lines: readonly TerminalLine[]) => {
  let currentFrame = 15; // initial delay before typing starts
  const timings: Array<{ startFrame: number; charFrames: number[] }> = [];

  for (const line of lines) {
    const charFrames: number[] = [];
    let lineTotal = 0;
    for (const char of line.text) {
      charFrames.push(currentFrame + lineTotal);
      lineTotal += getCharDelay(char);
    }
    timings.push({ startFrame: currentFrame, charFrames });
    currentFrame += lineTotal + 15; // 15f pause between lines
  }

  return timings;
};

const renderColoredText = (
  text: string,
  visibleCount: number,
  colorType: TerminalLine['color'],
): React.ReactNode => {
  const visible = text.slice(0, visibleCount);
  if (!visible) return null;

  switch (colorType) {
    case 'keyword':
      return <span style={{ color: COLOR.terminal.keyword }}>{visible}</span>;
    case 'keyValue': {
      // "key: "value""
      const colonIdx = visible.indexOf(':');
      if (colonIdx === -1) {
        return <span style={{ color: COLOR.textSub }}>{visible}</span>;
      }
      const key = visible.slice(0, colonIdx + 1);
      const val = visible.slice(colonIdx + 1);
      return (
        <>
          <span style={{ color: COLOR.textSub }}>{key}</span>
          <span style={{ color: COLOR.terminal.string }}>{val}</span>
        </>
      );
    }
    case 'keyValueHex': {
      // "key: value (#hex)"
      const colonIdx = visible.indexOf(':');
      if (colonIdx === -1) {
        return <span style={{ color: COLOR.textSub }}>{visible}</span>;
      }
      const key = visible.slice(0, colonIdx + 1);
      const rest = visible.slice(colonIdx + 1);
      const parenIdx = rest.indexOf('(');
      if (parenIdx === -1) {
        return (
          <>
            <span style={{ color: COLOR.textSub }}>{key}</span>
            <span style={{ color: COLOR.terminal.string }}>{rest}</span>
          </>
        );
      }
      const val = rest.slice(0, parenIdx);
      const hex = rest.slice(parenIdx);
      return (
        <>
          <span style={{ color: COLOR.textSub }}>{key}</span>
          <span style={{ color: COLOR.terminal.string }}>{val}</span>
          <span style={{ color: COLOR.accent }}>{hex}</span>
        </>
      );
    }
    default:
      return <span style={{ color: COLOR.text }}>{visible}</span>;
  }
};

export const TerminalFrame: React.FC<TerminalFrameProps> = ({
  titleText,
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const timings = computeLineTimings(lines);

  // Blinking cursor: 500ms toggle = 15f at 30fps
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  // Frame glow entry
  const glowOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Find which line the cursor is on
  let cursorLineIdx = 0;
  for (let i = 0; i < timings.length; i++) {
    const lineChars = timings[i].charFrames;
    const lastCharFrame = lineChars[lineChars.length - 1];
    const lastCharDelay = getCharDelay(lines[i].text[lines[i].text.length - 1]);
    if (frame >= lastCharFrame + lastCharDelay) {
      cursorLineIdx = Math.min(i + 1, lines.length - 1);
    }
  }

  return (
    <div
      style={{
        width: 1600,
        height: 740,
        background: COLOR.terminal.bg,
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: `0 0 ${60 * glowOpacity}px ${COLOR.accentGlow}, 0 20px 60px rgba(0,0,0,0.5)`,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Title bar */}
      <div
        style={{
          height: 56,
          background: 'rgba(255,255,255,0.04)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          gap: 12,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Traffic light dots */}
        <div style={{ width: 12, height: 12, borderRadius: 6, background: '#FF5F57' }} />
        <div style={{ width: 12, height: 12, borderRadius: 6, background: '#FEBC2E' }} />
        <div style={{ width: 12, height: 12, borderRadius: 6, background: '#28C840' }} />
        <span
          style={{
            fontFamily: FONT.code,
            fontSize: TYPE.caption.fontSize,
            fontWeight: 500,
            color: COLOR.textMuted,
            marginLeft: 16,
          }}
        >
          {titleText}
        </span>
      </div>

      {/* Code area */}
      <div
        style={{
          flex: 1,
          padding: '40px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {lines.map((line, i) => {
          const timing = timings[i];
          // How many chars visible
          let visibleCount = 0;
          for (let c = 0; c < line.text.length; c++) {
            if (frame >= timing.charFrames[c]) {
              visibleCount = c + 1;
            }
          }

          const showCursor = cursorLineIdx === i && cursorVisible && visibleCount > 0;

          return (
            <div
              key={i}
              style={{
                fontFamily: FONT.code,
                fontSize: TYPE.code.fontSize,
                fontWeight: TYPE.code.fontWeight,
                lineHeight: TYPE.code.lineHeight,
                letterSpacing: TYPE.code.letterSpacing,
                display: 'flex',
                alignItems: 'center',
                minHeight: 48,
              }}
            >
              {renderColoredText(line.text, visibleCount, line.color)}
              {showCursor && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 2,
                    height: 38,
                    background: COLOR.accent,
                    marginLeft: 2,
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Show cursor on the last line after all typing done */}
        {cursorLineIdx === lines.length - 1 && (() => {
          const lastTiming = timings[lines.length - 1];
          const lastLine = lines[lines.length - 1];
          const lastCharFrame = lastTiming.charFrames[lastLine.text.length - 1];
          const lastCharDelay = getCharDelay(lastLine.text[lastLine.text.length - 1]);
          const allDone = frame >= lastCharFrame + lastCharDelay;
          if (allDone && cursorVisible) {
            return null; // cursor already shown inline
          }
          return null;
        })()}
      </div>
    </div>
  );
};
