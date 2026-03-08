import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 3: Conflict — 갈등의 시작
 * Duration: 135 frames (4.5s)
 * Layout: title + 4 conflict items staggered slide-in from right
 */

interface ConflictItemProps {
  icon: string;
  text: string;
  sub: string;
  startFrame: number;
  highlight?: boolean;
}

const ConflictItem: React.FC<ConflictItemProps> = ({ icon, text, sub, startFrame, highlight = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = Math.max(0, frame - startFrame);

  const enter = spring({ frame: rel, fps, config: SPR.snappy });
  const x = interpolate(enter, [0, 1], [120, 0]);
  const opacity = interpolate(rel, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

  if (frame < startFrame) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 24,
        backgroundColor: highlight ? `${COLOR.accent}18` : COLOR.surface,
        borderRadius: 16,
        padding: '24px 36px',
        border: `1px solid ${highlight ? COLOR.accent + '50' : 'rgba(255,255,255,0.04)'}`,
        opacity,
        transform: `translateX(${x}px)`,
        boxShadow: highlight
          ? `0 4px 32px ${COLOR.accent}20`
          : '0 4px 16px rgba(0,0,0,0.3)',
      }}
    >
      <span style={{ fontSize: 44, lineHeight: 1, flexShrink: 0, marginTop: 4 }}>{icon}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 48,
            fontWeight: 700,
            color: highlight ? COLOR.accent : COLOR.text,
            lineHeight: 1.2,
          }}
        >
          {text}
        </span>
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            fontWeight: 500,
            color: COLOR.textMuted,
            lineHeight: 1.3,
          }}
        >
          {sub}
        </span>
      </div>
    </div>
  );
};

export const Scene3Conflict: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleEnter = spring({ frame: Math.max(0, frame - 6), fps, config: SPR.heavy });
  const titleY = interpolate(titleEnter, [0, 1], [50, 0]);
  const titleOpacity = interpolate(frame, [6, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Year badge
  const yearOpacity = interpolate(frame, [22, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const yearEnter = spring({ frame: Math.max(0, frame - 22), fps, config: SPR.snappy });
  const yearY = interpolate(yearEnter, [0, 1], [30, 0]);

  // Divider
  const divW = interpolate(frame, [30, 48], [0, 600], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const ITEMS = [
    {
      icon: '⚔️',
      text: '영조와 극심한 갈등',
      sub: '왕세자 교육 방식 충돌',
      delay: 48,
      highlight: false,
    },
    {
      icon: '📜',
      text: '나경언의 고변',
      sub: '1762년, 세자 비행 10가지 고발',
      delay: 66,
      highlight: false,
    },
    {
      icon: '🗡️',
      text: '궁녀 살해 사건',
      sub: '정신질환으로 인한 잔혹 행위',
      delay: 84,
      highlight: true,
    },
    {
      icon: '🏯',
      text: '평양 무단 행차',
      sub: '왕명 없이 궁 이탈',
      delay: 102,
      highlight: false,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${COLOR.accentDark}18 0%, transparent 65%)`,
        }}
      />

      {/* Scene title */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 80,
            color: COLOR.text,
            lineHeight: 1.1,
          }}
        >
          갈등의 시작
        </div>
      </div>

      {/* Year badge */}
      <div
        style={{
          position: 'absolute',
          top: 398,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: yearOpacity,
          transform: `translateY(${yearY}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: `${COLOR.accent}22`,
            border: `1px solid ${COLOR.accent}60`,
            borderRadius: 999,
            padding: '10px 40px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: COLOR.accent,
              boxShadow: `0 0 14px ${COLOR.accent}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: 40,
              fontWeight: 700,
              color: COLOR.accent,
              letterSpacing: '0.06em',
            }}
          >
            1762년 이전
          </span>
        </div>
      </div>

      {/* Gold divider */}
      <div
        style={{
          position: 'absolute',
          top: 466,
          left: '50%',
          transform: 'translateX(-50%)',
          width: divW,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLOR.accent}60, transparent)`,
        }}
      />

      {/* Conflict items */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {ITEMS.map((item) => (
          <ConflictItem
            key={item.text}
            icon={item.icon}
            text={item.text}
            sub={item.sub}
            startFrame={item.delay}
            highlight={item.highlight}
          />
        ))}
      </div>

      {/* Bottom note */}
      {frame >= 118 && (
        <div
          style={{
            position: 'absolute',
            bottom: LAYOUT.sourceBottom + 20,
            left: LAYOUT.padding,
            right: LAYOUT.padding,
            textAlign: 'center',
            opacity: interpolate(frame, [118, 130], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: 36,
              fontWeight: 500,
              color: COLOR.textMuted,
              letterSpacing: '0.04em',
            }}
          >
            영조의 분노는 극에 달했다
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
