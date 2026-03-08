import React from 'react';
import { useCurrentFrame } from 'remotion';

interface TypingTextProps {
  text: string;
  startFrame?: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
  cursorColor?: string;
  showCursor?: boolean;
}

export const TypingText: React.FC<TypingTextProps> = ({
  text,
  startFrame = 0,
  charsPerFrame = 1,
  style,
  cursorColor = '#fbbf24',
  showCursor = true,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const visibleChars = Math.min(Math.floor(elapsed * charsPerFrame), text.length);
  const displayText = text.slice(0, visibleChars);
  const isComplete = visibleChars >= text.length;
  const cursorVisible = !isComplete && Math.floor(frame / 15) % 2 === 0;

  return (
    <span style={style}>
      {displayText}
      {showCursor && (
        <span
          style={{
            color: cursorColor,
            opacity: cursorVisible || !isComplete ? 1 : 0,
          }}
        >
          {isComplete ? '' : '█'}
        </span>
      )}
    </span>
  );
};
