import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { SceneWrapper } from '../components/SceneWrapper';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { COLOR, FONT, SPR } from '../theme';
import { KEY_STATS } from '../data';

export const CounterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "28자" badge — bouncy pop
  const badgeEnter = spring({ frame: frame - 68, fps, config: SPR.bouncy });
  const badgeScale = interpolate(badgeEnter, [0, 1], [0.4, 1]);

  // Reign vs Inventions comparison
  const compEnter = spring({ frame: frame - 92, fps, config: SPR.smooth });
  const compY = interpolate(compEnter, [0, 1], [30, 0]);

  // Bottom label fade
  const labelAlpha = interpolate(frame, [112, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneWrapper title="훈민정음 창제" subtitle="백성을 위한 문자, 1443년">
      {/* Big year counter: 1443 */}
      <div
        style={{
          position: 'absolute',
          top: 450,
          left: 0,
          right: 0,
        }}
      >
        <AnimatedNumber
          value={KEY_STATS.hangulYear}
          decimals={0}
          fontSize={220}
          color={COLOR.accent}
          startFrame={5}
          duration={52}
          suffix="년"
        />
      </div>

      {/* 28자 badge */}
      <div
        style={{
          position: 'absolute',
          top: 760,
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
            padding: '22px 56px',
            borderRadius: 60,
            backgroundColor: COLOR.gold + '20',
            border: `2px solid ${COLOR.gold}60`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 52,
              color: COLOR.gold,
            }}
          >
            초성
          </span>
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 72,
              color: COLOR.gold,
              letterSpacing: '-0.02em',
            }}
          >
            {KEY_STATS.hangulChars}
          </span>
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 52,
              color: COLOR.gold,
            }}
          >
            자 체계
          </span>
        </div>
      </div>

      {/* Reign years vs Inventions comparison */}
      <div
        style={{
          position: 'absolute',
          top: 940,
          left: 80,
          right: 80,
          opacity: compEnter,
          transform: `translateY(${compY}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 64,
          }}
        >
          {/* Reign years */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONT.body,
                fontSize: 36,
                color: COLOR.textMuted,
                marginBottom: 10,
                fontWeight: 500,
              }}
            >
              재위 기간
            </div>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 88,
                color: COLOR.accentLight,
              }}
            >
              {KEY_STATS.reignYears}
              <span style={{ fontSize: 40, color: COLOR.textSub }}>년</span>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 2,
                height: 100,
                background: `linear-gradient(180deg, transparent, ${COLOR.gold}60, transparent)`,
              }}
            />
          </div>

          {/* Inventions */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONT.body,
                fontSize: 36,
                color: COLOR.textMuted,
                marginBottom: 10,
                fontWeight: 500,
              }}
            >
              과학 발명
            </div>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 88,
                color: COLOR.gold,
              }}
            >
              {KEY_STATS.inventions}
              <span style={{ fontSize: 40, color: COLOR.textSub }}>종</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: 'absolute',
          top: 1170,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: labelAlpha,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            color: COLOR.textSub,
            fontWeight: 600,
          }}
        >
          즉위 나이{' '}
          <span style={{ fontFamily: FONT.display, fontSize: 52, color: COLOR.accentLight }}>
            {KEY_STATS.enthronementAge}
          </span>
          세, 집현전 학사{' '}
          <span style={{ fontFamily: FONT.display, fontSize: 52, color: COLOR.gold }}>
            {KEY_STATS.jiphyeonScholars}
          </span>
          명
        </span>
      </div>
    </SceneWrapper>
  );
};
