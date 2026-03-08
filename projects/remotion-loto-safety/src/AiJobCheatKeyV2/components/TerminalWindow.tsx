import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING } from '../theme';

interface TerminalWindowProps {
  title: string;
  lines: readonly string[];
  highlightWords: readonly string[];
  delay?: number;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title,
  lines,
  highlightWords,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f = Math.max(0, frame - delay);

  const windowEnter = spring({ frame: f, fps, config: SPRING.card });
  const opacity = interpolate(f, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Typing animation: each line reveals character by character
  // Each line gets 50 frames, starts 40f after previous
  const CHARS_PER_FRAME = 1.2;
  const LINE_DELAY = 50;

  const getLineContent = (lineIndex: number, fullText: string) => {
    const lineStart = lineIndex * LINE_DELAY;
    const localF = Math.max(0, f - lineStart);
    const charsToShow = Math.floor(localF * CHARS_PER_FRAME);
    return fullText.slice(0, charsToShow);
  };

  const renderWithHighlights = (text: string) => {
    // Split text and highlight keywords
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let keyIdx = 0;

    // Simple approach: find any highlight word in text and color it
    const words = text.split(' ');
    words.forEach((word, i) => {
      const isHighlight = highlightWords.some(hw => word.includes(hw));
      parts.push(
        <span
          key={i}
          style={{
            color: isHighlight ? COLOR.accent : COLOR.terminalText,
            fontWeight: isHighlight ? 700 : 500,
          }}
        >
          {word}{i < words.length - 1 ? ' ' : ''}
        </span>
      );
    });

    return parts;
  };

  // Cursor blink
  const cursorVisible = Math.floor(f / 15) % 2 === 0;

  return (
    <div
      style={{
        opacity,
        transform: `scale(${windowEnter}) perspective(800px) rotateY(5deg)`,
        transformOrigin: 'center center',
        width: 900,
      }}
    >
      <div
        style={{
          backgroundColor: COLOR.terminalBg,
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: `
            0 24px 64px rgba(0,0,0,0.5),
            0 0 0 1px rgba(255,255,255,0.08),
            0 0 40px rgba(107,175,141,0.12)
          `,
        }}
      >
        {/* Title bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '16px 24px',
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Traffic light dots */}
          {['#FF5F56', '#FFBD2E', '#27C93F'].map((c, i) => (
            <div
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: c,
              }}
            />
          ))}
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: TYPE.caption.fontSize,
              fontWeight: 600,
              color: 'rgba(255,255,255,0.5)',
              marginLeft: 12,
              letterSpacing: '0.08em',
            }}
          >
            {title}
          </span>
        </div>

        {/* Terminal content */}
        <div
          style={{
            padding: '32px 36px',
            minHeight: 320,
          }}
        >
          {lines.map((line, lineIndex) => {
            const visibleText = getLineContent(lineIndex, line);
            const lineF = Math.max(0, f - lineIndex * LINE_DELAY);
            const lineOpacity = interpolate(lineF, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
            const isLastLine = lineIndex === lines.length - 1;
            const isCurrentlyTyping = visibleText.length < line.length;

            return (
              <div
                key={lineIndex}
                style={{
                  opacity: lineOpacity,
                  fontFamily: FONT.code,
                  fontSize: TYPE.code.fontSize,
                  lineHeight: 1.8,
                  marginBottom: 8,
                  display: 'flex',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ color: COLOR.accent, marginRight: 8, fontWeight: 700 }}>
                  {'> '}
                </span>
                <span>
                  {renderWithHighlights(visibleText.replace(/^> /, ''))}
                </span>
                {isLastLine && isCurrentlyTyping && cursorVisible && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 3,
                      height: TYPE.code.fontSize,
                      backgroundColor: COLOR.accent,
                      marginLeft: 2,
                      verticalAlign: 'middle',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
