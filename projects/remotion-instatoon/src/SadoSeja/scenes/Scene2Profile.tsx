import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 2: Profile — 사도세자 인물 소개
 * Duration: 135 frames (4.5s)
 * Layout: title top, 4 profile fact cards center-staggered
 */

interface FactCardProps {
  label: string;
  value: string;
  startFrame: number;
  accentColor?: string;
}

const FactCard: React.FC<FactCardProps> = ({ label, value, startFrame, accentColor = COLOR.gold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = Math.max(0, frame - startFrame);

  const enter = spring({ frame: rel, fps, config: SPR.snappy });
  const x = interpolate(enter, [0, 1], [-80, 0]);
  const opacity = interpolate(rel, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  if (frame < startFrame) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        backgroundColor: COLOR.surface,
        borderRadius: 16,
        padding: '28px 40px',
        borderLeft: `6px solid ${accentColor}`,
        opacity,
        transform: `translateX(${x}px)`,
        boxShadow: `0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)`,
      }}
    >
      <div
        style={{
          minWidth: 8,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: accentColor,
          boxShadow: `0 0 12px ${accentColor}80`,
          flexShrink: 0,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            fontWeight: 500,
            color: COLOR.textMuted,
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 48,
            fontWeight: 700,
            color: COLOR.text,
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
          }}
        >
          {value}
        </span>
      </div>
    </div>
  );
};

export const Scene2Profile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title enters
  const titleEnter = spring({ frame: Math.max(0, frame - 8), fps, config: SPR.heavy });
  const titleY = interpolate(titleEnter, [0, 1], [60, 0]);
  const titleOpacity = interpolate(frame, [8, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Decorative name reveal — use translateY instead of scale to avoid overflow
  const nameEnter = spring({ frame: Math.max(0, frame - 28), fps, config: SPR.dramatic });
  const nameY = interpolate(nameEnter, [0, 1], [50, 0]);
  const nameOpacity = interpolate(frame, [28, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Divider
  const divW = interpolate(frame, [44, 62], [0, 560], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const FACTS = [
    { label: '출생', value: '1735년 1월 21일', color: COLOR.gold, delay: 58 },
    { label: '신분', value: '영조의 둘째 아들', color: COLOR.gold, delay: 74 },
    { label: '책봉', value: '10세에 왕세자 책봉', color: COLOR.accent, delay: 90 },
    { label: '재능', value: '영민 · 무예 · 예술', color: COLOR.goldLight, delay: 106 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Subtle background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 20%, ${COLOR.surface}80 0%, transparent 60%)`,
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
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 44,
            fontWeight: 500,
            color: COLOR.textMuted,
            letterSpacing: '0.1em',
          }}
        >
          인물 소개
        </span>
      </div>

      {/* Large name display */}
      <div
        style={{
          position: 'absolute',
          top: 370,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: nameOpacity,
          transform: `translateY(${nameY}px)`,
          padding: '0 80px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 108,
            color: COLOR.gold,
            textShadow: `0 0 60px ${COLOR.gold}40`,
            lineHeight: 1.0,
            letterSpacing: '0.02em',
          }}
        >
          사도세자
        </div>
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            fontWeight: 500,
            color: COLOR.textSub,
            marginTop: 12,
            letterSpacing: '0.02em',
          }}
        >
          思悼世子 · 이선 (李愃)
        </div>
      </div>

      {/* Gold divider */}
      <div
        style={{
          position: 'absolute',
          top: 598,
          left: '50%',
          transform: 'translateX(-50%)',
          width: divW,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLOR.gold}80, transparent)`,
        }}
      />

      {/* Fact cards */}
      <div
        style={{
          position: 'absolute',
          top: 640,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {FACTS.map((f) => (
          <FactCard
            key={f.label}
            label={f.label}
            value={f.value}
            startFrame={f.delay}
            accentColor={f.color}
          />
        ))}
      </div>

      {/* 정조의 아버지 badge at bottom */}
      {frame >= 118 && (
        <div
          style={{
            position: 'absolute',
            bottom: LAYOUT.sourceBottom + 40,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: interpolate(frame, [118, 130], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(
              spring({ frame: Math.max(0, frame - 118), fps, config: SPR.snappy }),
              [0, 1], [30, 0]
            )}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: `${COLOR.accent}20`,
              border: `2px solid ${COLOR.accent}60`,
              borderRadius: 999,
              padding: '16px 44px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              maxWidth: 900,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: COLOR.accent,
                boxShadow: `0 0 16px ${COLOR.accent}`,
              }}
            />
            <span
              style={{
                fontFamily: FONT.body,
                fontSize: 44,
                fontWeight: 700,
                color: COLOR.accent,
              }}
            >
              정조(正祖)의 아버지
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
