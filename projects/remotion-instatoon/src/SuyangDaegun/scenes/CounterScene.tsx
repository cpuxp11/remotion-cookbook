import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { SceneWrapper } from '../components/SceneWrapper';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { COLOR, FONT, SPR } from '../theme';
import { KEY_STATS } from '../data';

export const CounterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Year counter 0 → 1453 (frames 5-60)
  // Phase 2: Duration badge (frames 65-90)
  // Phase 3: Age comparison (frames 85-130)

  // "단 하루" badge
  const badgeEnter = spring({ frame: frame - 70, fps, config: SPR.bouncy });
  const badgeScale = interpolate(badgeEnter, [0, 1], [0.5, 1]);

  // Age comparison
  const ageEnter = spring({ frame: frame - 90, fps, config: SPR.smooth });
  const ageY = interpolate(ageEnter, [0, 1], [30, 0]);

  // Purge count
  const purgeAlpha = interpolate(frame, [110, 125], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneWrapper title="계유정난" subtitle="조선 역사를 뒤바꾼 쿠데타">
      {/* Big year counter */}
      <div
        style={{
          position: 'absolute',
          top: 450,
          left: 0,
          right: 0,
        }}
      >
        <AnimatedNumber
          value={KEY_STATS.coupYear}
          decimals={0}
          fontSize={220}
          color={COLOR.accent}
          startFrame={5}
          duration={50}
          suffix="년"
        />
      </div>

      {/* "단 하루" badge */}
      <div
        style={{
          position: 'absolute',
          top: 750,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeScale})`,
          opacity: badgeEnter,
        }}
      >
        <div
          style={{
            padding: '20px 50px',
            borderRadius: 50,
            backgroundColor: COLOR.accent + '20',
            border: `2px solid ${COLOR.accent}50`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 48,
              color: COLOR.accent,
            }}
          >
            단 하루 만에 권력 장악
          </span>
        </div>
      </div>

      {/* Age comparison */}
      <div
        style={{
          position: 'absolute',
          top: 900,
          left: 80,
          right: 80,
          opacity: ageEnter,
          transform: `translateY(${ageY}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 80,
          }}
        >
          {/* Suyang */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONT.body,
                fontSize: 32,
                color: COLOR.textMuted,
                marginBottom: 12,
                fontWeight: 500,
              }}
            >
              수양대군
            </div>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 72,
                color: COLOR.gold,
              }}
            >
              {KEY_STATS.suyangAge}
              <span style={{ fontSize: 36, color: COLOR.textSub }}>세</span>
            </div>
          </div>

          {/* VS */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontFamily: FONT.body,
              fontSize: 36,
              color: COLOR.textMuted,
              fontWeight: 700,
            }}
          >
            VS
          </div>

          {/* Danjong */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONT.body,
                fontSize: 32,
                color: COLOR.textMuted,
                marginBottom: 12,
                fontWeight: 500,
              }}
            >
              단종
            </div>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 72,
                color: COLOR.accent,
              }}
            >
              {KEY_STATS.danjongAge}
              <span style={{ fontSize: 36, color: COLOR.textSub }}>세</span>
            </div>
          </div>
        </div>
      </div>

      {/* Purge count */}
      <div
        style={{
          position: 'absolute',
          top: 1150,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: purgeAlpha,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            color: COLOR.textSub,
            fontWeight: 500,
          }}
        >
          숙청된 주요 관료{' '}
          <span style={{ fontFamily: FONT.display, fontSize: 48, color: COLOR.accent }}>
            {KEY_STATS.purgedOfficials}
          </span>
          여 명
        </span>
      </div>
    </SceneWrapper>
  );
};
