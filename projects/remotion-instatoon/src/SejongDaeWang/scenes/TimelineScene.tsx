import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { SceneWrapper } from '../components/SceneWrapper';
import { COLOR, FONT, SPR } from '../theme';
import { TIMELINE_DATA } from '../data';

const TIMELINE_AREA = {
  top: 530,
  centerX: 190,
};

const EVENT_GAP = 170;
const STAGGER = 20;

function getEventColor(type: string): string {
  if (type === 'key') return COLOR.gold;
  if (type === 'highlight') return COLOR.accentLight;
  return COLOR.textSub;
}

export const TimelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Vertical line draws downward
  const lineHeight = interpolate(
    frame,
    [10, 90],
    [0, TIMELINE_DATA.length * EVENT_GAP - EVENT_GAP / 2],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  return (
    <SceneWrapper title="세종 재위 연표" subtitle="1418 → 1450, 위대한 32년">
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* Vertical timeline line */}
        <div
          style={{
            position: 'absolute',
            top: TIMELINE_AREA.top,
            left: TIMELINE_AREA.centerX,
            width: 4,
            height: lineHeight,
            background: `linear-gradient(180deg, ${COLOR.accent}90, ${COLOR.gold}90)`,
            borderRadius: 2,
          }}
        />

        {TIMELINE_DATA.map((event, i) => {
          const eventEnter = spring({
            frame: frame - (14 + i * STAGGER),
            fps,
            config: SPR.snappy,
          });

          const y = TIMELINE_AREA.top + i * EVENT_GAP;
          const eventX = interpolate(eventEnter, [0, 1], [40, 0]);
          const dotColor = getEventColor(event.type);
          const isKey = event.type === 'key';
          const isHighlight = event.type === 'highlight';

          // Glow for key events
          const glowAlpha =
            isKey
              ? interpolate(frame, [20 + i * STAGGER, 32 + i * STAGGER], [0, 0.55], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 0;

          return (
            <React.Fragment key={event.year}>
              {/* Dot glow */}
              {(isKey || isHighlight) && (
                <div
                  style={{
                    position: 'absolute',
                    top: y - 14,
                    left: TIMELINE_AREA.centerX - 14,
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: dotColor,
                    opacity: glowAlpha,
                    filter: 'blur(12px)',
                  }}
                />
              )}

              {/* Dot */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 10,
                  left: TIMELINE_AREA.centerX - 10,
                  width: isKey ? 24 : 20,
                  height: isKey ? 24 : 20,
                  borderRadius: '50%',
                  backgroundColor: dotColor,
                  border: `3px solid ${COLOR.bg}`,
                  opacity: eventEnter,
                  transform: `scale(${eventEnter})`,
                }}
              />

              {/* Year label (left side) */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 18,
                  left: 56,
                  width: TIMELINE_AREA.centerX - 80,
                  textAlign: 'right',
                  opacity: eventEnter,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    color: dotColor,
                  }}
                >
                  {event.year}
                </span>
              </div>

              {/* Event name + description (right side) */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 22,
                  left: TIMELINE_AREA.centerX + 42,
                  right: 80,
                  opacity: eventEnter,
                  transform: `translateX(${eventX}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    color: isKey ? COLOR.gold : isHighlight ? COLOR.accentLight : COLOR.text,
                    marginBottom: 6,
                  }}
                >
                  {event.event}
                </div>
                <div
                  style={{
                    fontFamily: FONT.body,
                    fontSize: 30,
                    color: COLOR.textMuted,
                    fontWeight: 500,
                  }}
                >
                  {event.desc}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </SceneWrapper>
  );
};
