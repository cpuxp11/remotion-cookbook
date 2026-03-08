import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT } from '../theme';
import { DATA } from '../data';
import { Card3D } from '../components/Card3D';

export const ConcernsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cards activate at frame 150
  const ACTIVATE_FRAME = 150;
  const cardsActivated = frame >= ACTIVATE_FRAME;

  // Heading entrance
  const headingEnter = spring({ frame, fps, config: SPRING.snappy });
  const headingOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Reveal text at frame 150
  const revealEnter = spring({ frame: Math.max(0, frame - ACTIVATE_FRAME), fps, config: SPRING.bouncy });
  const revealOpacity = interpolate(frame, [ACTIVATE_FRAME, ACTIVATE_FRAME + 15], [0, 1], { extrapolateRight: 'clamp' });
  const revealScale = 0.8 + 0.2 * revealEnter;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: LAYOUT.safeTop,
        paddingBottom: LAYOUT.safeBottom,
        paddingLeft: LAYOUT.padding,
        paddingRight: LAYOUT.padding,
      }}
    >
      {/* Heading */}
      <div
        style={{
          opacity: headingOpacity,
          transform: `translateY(${(1 - headingEnter) * -30}px)`,
          marginBottom: 56,
          alignSelf: 'flex-start',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: TYPE.impact.fontSize,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
          }}
        >
          {DATA.concerns.heading}
        </div>
        <div
          style={{
            marginTop: 12,
            width: 60,
            height: 4,
            backgroundColor: COLOR.accent,
            borderRadius: 2,
            boxShadow: `0 0 10px ${COLOR.accentGlow}`,
          }}
        />
      </div>

      {/* Cards — stagger 8f apart */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {DATA.concerns.cards.map((card, i) => (
          <Card3D
            key={i}
            icon={card.icon}
            title={card.title}
            desc={card.desc}
            delay={i * 8}
            tiltY={5 + i * 1.5}
            activated={cardsActivated}
          />
        ))}
      </div>

      {/* Reveal text */}
      <div
        style={{
          opacity: revealOpacity,
          transform: `scale(${revealScale})`,
          marginTop: 52,
          textAlign: 'center',
          width: '100%',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: TYPE.subtitle.fontSize,
            fontWeight: 900,
            color: COLOR.accent,
            letterSpacing: '0.02em',
            textShadow: `0 0 24px ${COLOR.accentGlow}`,
            lineHeight: 1.3,
          }}
        >
          {DATA.concerns.reveal}
        </div>
      </div>
    </AbsoluteFill>
  );
};
