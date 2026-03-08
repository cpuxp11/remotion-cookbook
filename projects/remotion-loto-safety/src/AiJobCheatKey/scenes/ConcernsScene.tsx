import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';
import { GlassCard } from '../components/GlassCard';

const d = SCENE_DATA.concerns;

export const ConcernsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene title entry
  const titleSpring = spring({
    frame,
    fps,
    config: SPRING.smooth,
  });
  const titleOpacity = Math.min(1, titleSpring);
  const titleY = (1 - titleSpring) * 30;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 160px',
          gap: 56,
        }}
      >
        {/* Scene title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.title.fontSize,
              fontWeight: TYPE.title.fontWeight,
              color: COLOR.text,
              letterSpacing: TYPE.title.letterSpacing,
            }}
          >
            {d.sceneTitle}
          </span>
        </div>

        {/* 3 GlassCards staggered 30f */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            alignItems: 'center',
          }}
        >
          {d.cards.map((card, i) => (
            <GlassCard
              key={i}
              keyword={card.keyword}
              sub={card.sub}
              delay={30 + i * 30}
              index={i}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
