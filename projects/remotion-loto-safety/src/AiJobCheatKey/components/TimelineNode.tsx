import React from 'react';
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';

interface TimelineNodeProps {
  num: number;
  text: string;
  delay: number;
  side: 'left' | 'right';
  isLast?: boolean;
}

export const TimelineNode: React.FC<TimelineNodeProps> = ({
  num,
  text,
  delay,
  side,
  isLast = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING.snappy,
  });

  const opacity = Math.min(1, enter);
  const scale = 0.6 + 0.4 * enter;

  const circleSize = isLast ? 44 : 32;
  const textOffset = 60;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
      }}
    >
      {/* Circle on timeline */}
      <div
        style={{
          width: circleSize,
          height: circleSize,
          borderRadius: circleSize / 2,
          background: COLOR.accent,
          transform: `scale(${scale})`,
          boxShadow: isLast
            ? `0 0 24px ${COLOR.accentGlow}, 0 0 48px ${COLOR.accentGlow}`
            : `0 0 12px ${COLOR.accentGlow}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: FONT.kr,
            fontSize: isLast ? 28 : 20,
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          {num}
        </span>
      </div>

      {/* Text label */}
      <div
        style={{
          position: 'absolute',
          [side === 'left' ? 'right' : 'left']: `calc(50% + ${textOffset}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            fontFamily: FONT.kr,
            fontSize: isLast ? TYPE.body.fontSize : TYPE.label.fontSize,
            fontWeight: isLast ? 700 : TYPE.label.fontWeight,
            color: isLast ? COLOR.text : COLOR.textSub,
            textShadow: isLast
              ? `0 0 20px ${COLOR.accentGlow}`
              : 'none',
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
