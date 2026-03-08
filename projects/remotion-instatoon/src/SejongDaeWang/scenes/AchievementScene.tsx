import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { SceneWrapper } from '../components/SceneWrapper';
import { COLOR, FONT, SPR } from '../theme';
import { ACHIEVEMENTS } from '../data';

const BAR_AREA = {
  top: 470,
  left: 80,
  right: 80,
};

const BAR_HEIGHT = 84;
const BAR_GAP = 36;
const MAX_POWER = 100;
const STAGGER = 10;

export const AchievementScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chartWidth = 1080 - BAR_AREA.left - BAR_AREA.right;

  return (
    <SceneWrapper title="세종대왕 5대 업적" subtitle="조선을 바꾼 위대한 성취">
      <div style={{ position: 'absolute', inset: 0 }}>
        {ACHIEVEMENTS.map((item, i) => {
          const barEnter = spring({
            frame: frame - (22 + i * STAGGER),
            fps,
            config: SPR.snappy,
          });

          const barW = (item.power / MAX_POWER) * chartWidth * 0.88 * barEnter;
          const y = BAR_AREA.top + i * (BAR_HEIGHT + BAR_GAP);

          const labelAlpha = interpolate(barEnter, [0.4, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const starAlpha = interpolate(
            frame,
            [55 + i * STAGGER, 65 + i * STAGGER],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );

          // Top item gets gold glow
          const isTop = i === 0;

          return (
            <React.Fragment key={item.name}>
              {/* Name + subtitle label */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 36,
                  left: BAR_AREA.left,
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 14,
                  opacity: labelAlpha,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    color: isTop ? COLOR.gold : COLOR.text,
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: 30,
                    color: COLOR.textMuted,
                    fontWeight: 500,
                  }}
                >
                  {item.title}
                </span>
              </div>

              {/* Bar background track */}
              <div
                style={{
                  position: 'absolute',
                  top: y,
                  left: BAR_AREA.left,
                  width: chartWidth * 0.88,
                  height: BAR_HEIGHT,
                  borderRadius: 14,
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
                  borderRadius: 14,
                  background: isTop
                    ? `linear-gradient(90deg, ${COLOR.accent}, ${COLOR.gold})`
                    : `linear-gradient(90deg, ${item.color}, ${item.color}CC)`,
                  boxShadow: isTop
                    ? `0 4px 24px ${COLOR.gold}40`
                    : `0 4px 16px ${item.color}25`,
                }}
              />

              {/* Power value label */}
              <div
                style={{
                  position: 'absolute',
                  top: y,
                  left: BAR_AREA.left + barW + 14,
                  height: BAR_HEIGHT,
                  display: 'flex',
                  alignItems: 'center',
                  opacity: labelAlpha,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    color: isTop ? COLOR.gold : item.color,
                  }}
                >
                  {item.power}
                </span>
              </div>

              {/* Star mark for top achievement */}
              {isTop && (
                <div
                  style={{
                    position: 'absolute',
                    top: y + (BAR_HEIGHT - 44) / 2,
                    right: BAR_AREA.right + 8,
                    opacity: starAlpha,
                  }}
                >
                  <svg width={44} height={44} viewBox="0 0 24 24">
                    <polygon
                      points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                      fill={COLOR.gold}
                      opacity={0.9}
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Bottom summary */}
        <div
          style={{
            position: 'absolute',
            top:
              BAR_AREA.top +
              ACHIEVEMENTS.length * (BAR_HEIGHT + BAR_GAP) +
              44,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: interpolate(frame, [95, 112], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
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
            모두{' '}
            <span style={{ color: COLOR.gold, fontFamily: FONT.display, fontSize: 52 }}>
              백성
            </span>
            을 위한 업적이었다
          </span>
        </div>
      </div>
    </SceneWrapper>
  );
};
