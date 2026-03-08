import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT, TYPE } from '../theme';

type BadgeVariant = 'warning' | 'danger' | 'safe' | 'info';

interface BadgeProps {
  text: string;
  variant: BadgeVariant;
  delay?: number;
}

const VARIANT_STYLES: Record<BadgeVariant, {
  bg: string;
  border: string;
  color: string;
  shadow: string;
}> = {
  info: {
    bg: 'rgba(58,123,213,0.15)',
    border: '2px solid rgba(58,123,213,0.5)',
    color: '#7EB3F5',
    shadow: '0 0 20px rgba(58,123,213,0.3)',
  },
  warning: {
    bg: 'rgba(232,134,42,0.15)',
    border: '2px solid rgba(232,134,42,0.5)',
    color: '#E8862A',
    shadow: '0 0 20px rgba(232,134,42,0.4)',
  },
  danger: {
    bg: 'rgba(232,64,64,0.15)',
    border: '2px solid rgba(232,64,64,0.5)',
    color: '#E84040',
    shadow: '0 0 24px rgba(232,64,64,0.5)',
  },
  safe: {
    bg: 'rgba(46,204,113,0.15)',
    border: '2px solid rgba(46,204,113,0.5)',
    color: '#2ECC71',
    shadow: '0 0 20px rgba(46,204,113,0.35)',
  },
};

export const Badge: React.FC<BadgeProps> = ({ text, variant, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);

  const scale = spring({
    frame: localFrame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  const opacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const styles = VARIANT_STYLES[variant];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        paddingLeft: 28,
        paddingRight: 28,
        paddingTop: 12,
        paddingBottom: 12,
        borderRadius: 50,
        background: styles.bg,
        border: styles.border,
        boxShadow: styles.shadow,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'left center',
      }}
    >
      <span
        style={{
          fontFamily: FONT.kr,
          fontSize: TYPE.label.fontSize,
          fontWeight: 700,
          color: styles.color,
          letterSpacing: '0.04em',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
    </div>
  );
};
