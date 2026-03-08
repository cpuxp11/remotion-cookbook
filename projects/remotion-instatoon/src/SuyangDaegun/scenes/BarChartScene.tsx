import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { SceneWrapper } from '../components/SceneWrapper';
import { COLOR, FONT, SPR } from '../theme';
import { PURGE_TARGETS } from '../data';

const BAR_AREA = {
  top: 480,
  left: 80,
  right: 80,
};

const BAR_HEIGHT = 80;
const BAR_GAP = 30;
const MAX_POWER = 100;
const STAGGER = 8;

export const BarChartScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chartWidth = 1080 - BAR_AREA.left - BAR_AREA.right;

  return (
    <SceneWrapper title="숙청된 핵심 인물" subtitle="계유정난의 주요 대상">
      <div style={{ position: 'absolute', inset: 0 }}>
        {PURGE_TARGETS.map((person, i) => {
          const barEnter = spring({
            frame: frame - (25 + i * STAGGER),
            fps,
            config: SPR.snappy,
          });

          const barW = (person.power / MAX_POWER) * chartWidth * 0.85 * barEnter;
          const y = BAR_AREA.top + i * (BAR_HEIGHT + BAR_GAP);

          // Label fade in
          const labelAlpha = interpolate(barEnter, [0.5, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          // Skull icon for killed targets
          const iconAlpha = interpolate(frame, [60 + i * 6, 70 + i * 6], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <React.Fragment key={person.name}>
              {/* Name + title label */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 32,
                  left: BAR_AREA.left,
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 12,
                  opacity: labelAlpha,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 36,
                    color: COLOR.text,
                  }}
                >
                  {person.name}
                </span>
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: 28,
                    color: COLOR.textMuted,
                    fontWeight: 500,
                  }}
                >
                  {person.title}
                </span>
              </div>

              {/* Bar background */}
              <div
                style={{
                  position: 'absolute',
                  top: y,
                  left: BAR_AREA.left,
                  width: chartWidth * 0.85,
                  height: BAR_HEIGHT,
                  borderRadius: 12,
                  backgroundColor: COLOR.surface,
                }}
              />

              {/* Bar fill */}
              <div
                style={{
                  position: 'absolute',
                  top: y,
                  left: BAR_AREA.left,
                  width: barW,
                  height: BAR_HEIGHT,
                  borderRadius: 12,
                  background: `linear-gradient(90deg, ${person.color}, ${person.color}CC)`,
                  boxShadow: `0 4px 20px ${person.color}30`,
                }}
              />

              {/* Power value */}
              <div
                style={{
                  position: 'absolute',
                  top: y,
                  left: BAR_AREA.left + barW + 16,
                  height: BAR_HEIGHT,
                  display: 'flex',
                  alignItems: 'center',
                  opacity: labelAlpha,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 36,
                    color: person.color,
                  }}
                >
                  {person.power}
                </span>
              </div>

              {/* Death mark */}
              <div
                style={{
                  position: 'absolute',
                  top: y + (BAR_HEIGHT - 40) / 2,
                  right: BAR_AREA.right + 10,
                  opacity: iconAlpha,
                }}
              >
                <svg width={40} height={40} viewBox="0 0 24 24" fill="none">
                  <line x1="4" y1="4" x2="20" y2="20" stroke={COLOR.accent} strokeWidth={3} strokeLinecap="round" />
                  <line x1="20" y1="4" x2="4" y2="20" stroke={COLOR.accent} strokeWidth={3} strokeLinecap="round" />
                </svg>
              </div>
            </React.Fragment>
          );
        })}

        {/* Bottom summary */}
        <div
          style={{
            position: 'absolute',
            top: BAR_AREA.top + PURGE_TARGETS.length * (BAR_HEIGHT + BAR_GAP) + 40,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: interpolate(frame, [90, 105], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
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
            모두{' '}
            <span style={{ color: COLOR.accent, fontWeight: 700 }}>처형</span>
            되었다
          </span>
        </div>
      </div>
    </SceneWrapper>
  );
};
