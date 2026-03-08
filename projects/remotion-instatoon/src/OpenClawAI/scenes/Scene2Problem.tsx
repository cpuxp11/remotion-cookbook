import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 2: Problem — "매일 반복되는 질문들"
 * Duration: 120 frames (4s)
 * Layout: Title top, two problem cards with staggered entrance
 */
export const Scene2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title slide down from top
  const titleRel = Math.max(0, frame - 4);
  const titleSpring = spring({ frame: titleRel, fps, config: SPR.snappy });
  const titleY = interpolate(titleSpring, [0, 1], [-60, 0]);
  const titleOpacity = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Divider line expand
  const dividerW = interpolate(frame, [20, 42], [0, 920], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 1 — slide from left
  const card1Rel = Math.max(0, frame - 38);
  const card1Spring = spring({ frame: card1Rel, fps, config: SPR.bouncy });
  const card1X = interpolate(card1Spring, [0, 1], [-200, 0]);
  const card1Opacity = interpolate(frame, [38, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 2 — slide from left with delay
  const card2Rel = Math.max(0, frame - 58);
  const card2Spring = spring({ frame: card2Rel, fps, config: SPR.bouncy });
  const card2X = interpolate(card2Spring, [0, 1], [-200, 0]);
  const card2Opacity = interpolate(frame, [58, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bottom label
  const labelOpacity = interpolate(frame, [82, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const labelY = interpolate(
    spring({ frame: Math.max(0, frame - 82), fps, config: SPR.snappy }),
    [0, 1],
    [40, 0]
  );

  const problemCards = [
    {
      icon: '💬',
      question: '"이 기능 구현됐나요?"',
      detail: '개발팀에 매번 물어봐야 함',
      opacity: card1Opacity,
      x: card1X,
    },
    {
      icon: '📋',
      question: '"지금 어디까지 됐나요?"',
      detail: '회의 때마다 같은 질문 반복',
      opacity: card2Opacity,
      x: card2X,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Subtle orange glow — problem atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 700px 500px at 50% 55%, ${COLOR.orangeGlow} 0%, transparent 70%)`,
          opacity: 0.3,
        }}
      />

      {/* Noise texture */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise-s2">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s2)" />
      </svg>

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 56,
            fontWeight: 700,
            color: COLOR.textMuted,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }}
        >
          매일 반복되는
        </div>
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 80,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          질문들
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop + 180,
          left: LAYOUT.padding,
          width: dividerW,
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${COLOR.orange}90, transparent)`,
        }}
      />

      {/* Problem Cards */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop + 220,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: 48,
        }}
      >
        {problemCards.map((card, i) => (
          <div
            key={i}
            style={{
              opacity: card.opacity,
              transform: `translateX(${card.x}px)`,
              backgroundColor: COLOR.accentDim,
              border: `2px solid ${COLOR.cardBorder}`,
              borderRadius: 24,
              padding: '48px 56px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <span style={{ fontSize: 56 }}>{card.icon}</span>
              <div
                style={{
                  fontFamily: FONT.display,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLOR.text,
                  lineHeight: 1.3,
                  letterSpacing: '-0.01em',
                }}
              >
                {card.question}
              </div>
            </div>
            <div
              style={{
                fontFamily: FONT.body,
                fontSize: 36,
                fontWeight: 500,
                color: COLOR.textSub,
                lineHeight: 1.3,
                letterSpacing: '0.01em',
                paddingLeft: 76,
              }}
            >
              {card.detail}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: labelOpacity,
          transform: `translateY(${labelY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            fontWeight: 600,
            color: COLOR.orange,
            letterSpacing: '0.04em',
          }}
        >
          → 이 문제를 AI로 해결했습니다
        </div>
      </div>

    </AbsoluteFill>
  );
};
