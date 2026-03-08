import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { FONT, SPR } from '../theme';

type PillLabelProps = {
  text: string;
  bgColor: string;
  textColor?: string;
  appearFrame: number;
  fontSize?: number;
};

export const PillLabel: React.FC<PillLabelProps> = ({
  text,
  bgColor,
  textColor = '#FFFFFF',
  appearFrame,
  fontSize = 30,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - appearFrame);

  const s = spring({ frame: localFrame, fps, config: SPR.bouncy });
  const scale = interpolate(s, [0, 1], [0, 1]);
  const opacity = interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        paddingLeft: 24,
        paddingRight: 24,
        paddingTop: 12,
        paddingBottom: 12,
        borderRadius: 100,
        backgroundColor: bgColor,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      <span
        style={{
          fontFamily: FONT.body,
          fontSize,
          fontWeight: 700,
          color: textColor,
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
    </div>
  );
};
