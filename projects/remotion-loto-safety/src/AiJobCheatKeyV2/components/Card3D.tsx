import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING } from '../theme';

interface Card3DProps {
  icon: string;
  title: string;
  desc: string;
  delay?: number;
  tiltY?: number;
  activated?: boolean;
}

export const Card3D: React.FC<Card3DProps> = ({
  icon,
  title,
  desc,
  delay = 0,
  tiltY = 6,
  activated = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f = Math.max(0, frame - delay);

  const enter = spring({ frame: f, fps, config: SPRING.card });
  const colorEnter = spring({ frame: Math.max(0, f - 10), fps, config: SPRING.smooth });

  const translateY = (1 - enter) * 60;
  const opacity = interpolate(f, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Desaturated when not activated, colored when activated
  const saturation = activated ? 1 : 0.15;
  const cardOpacity = activated ? 1 : 0.65;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px) perspective(800px) rotateY(${tiltY}deg)`,
        width: '100%',
      }}
    >
      <div
        style={{
          backgroundColor: COLOR.cardBg,
          borderRadius: 20,
          padding: '36px 40px',
          boxShadow: activated
            ? `0 8px 32px ${COLOR.cardShadow}, 0 0 0 2px ${COLOR.accent}40`
            : `0 8px 32px ${COLOR.cardShadow}`,
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          filter: `saturate(${saturation})`,
          opacity: cardOpacity,
          transition: 'none',
          borderLeft: activated ? `4px solid ${COLOR.accent}` : '4px solid transparent',
        }}
      >
        {/* Icon circle */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: activated ? COLOR.accentDim : 'rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 30,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>

        {/* Text content */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: TYPE.subtitle.fontSize,
              fontWeight: 700,
              color: COLOR.text,
              lineHeight: 1.2,
              marginBottom: 8,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: TYPE.caption.fontSize,
              fontWeight: 500,
              color: COLOR.textSub,
              lineHeight: 1.4,
            }}
          >
            {desc}
          </div>
        </div>

        {/* Accent dot when activated */}
        {activated && (
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: COLOR.accent,
              flexShrink: 0,
              boxShadow: `0 0 12px ${COLOR.accentGlow}`,
            }}
          />
        )}
      </div>
    </div>
  );
};
