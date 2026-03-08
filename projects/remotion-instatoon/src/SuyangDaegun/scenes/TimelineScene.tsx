import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { SceneWrapper } from '../components/SceneWrapper';
import { COLOR, FONT, SPR } from '../theme';
import { TIMELINE_DATA } from '../data';

const TIMELINE_AREA = {
  top: 440,
  centerX: 200,
};

const EVENT_GAP = 180;
const STAGGER = 18;

function getEventColor(type: string): string {
  if (type === 'danger') return COLOR.accent;
  if (type === 'warning') return COLOR.gold;
  return COLOR.textSub;
}

export const TimelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Vertical line draw
  const lineHeight = interpolate(
    frame,
    [10, 80],
    [0, TIMELINE_DATA.length * EVENT_GAP - EVENT_GAP / 2],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  return (
    <SceneWrapper title="왕위의 흐름" subtitle="세종에서 세조까지">
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* Vertical timeline line */}
        <div
          style={{
            position: 'absolute',
            top: TIMELINE_AREA.top,
            left: TIMELINE_AREA.centerX,
            width: 4,
            height: lineHeight,
            background: `linear-gradient(180deg, ${COLOR.gold}80, ${COLOR.accent}80)`,
            borderRadius: 2,
          }}
        />

        {/* Events */}
        {TIMELINE_DATA.map((event, i) => {
          const eventEnter = spring({
            frame: frame - (15 + i * STAGGER),
            fps,
            config: SPR.snappy,
          });

          const y = TIMELINE_AREA.top + i * EVENT_GAP;
          const eventX = interpolate(eventEnter, [0, 1], [40, 0]);
          const dotColor = getEventColor(event.type);
          const isDanger = event.type === 'danger';

          // Glow for danger events
          const glowAlpha = isDanger
            ? interpolate(frame, [20 + i * STAGGER, 30 + i * STAGGER], [0, 0.5], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 0;

          return (
            <React.Fragment key={event.year}>
              {/* Dot glow */}
              {isDanger && (
                <div
                  style={{
                    position: 'absolute',
                    top: y - 12,
                    left: TIMELINE_AREA.centerX - 12,
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    backgroundColor: COLOR.accent,
                    opacity: glowAlpha,
                    filter: 'blur(10px)',
                  }}
                />
              )}

              {/* Dot */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 8,
                  left: TIMELINE_AREA.centerX - 8,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: dotColor,
                  border: `3px solid ${COLOR.bg}`,
                  opacity: eventEnter,
                  transform: `scale(${eventEnter})`,
                }}
              />

              {/* Year */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 16,
                  left: 60,
                  width: TIMELINE_AREA.centerX - 90,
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

              {/* Event name + description */}
              <div
                style={{
                  position: 'absolute',
                  top: y - 20,
                  left: TIMELINE_AREA.centerX + 40,
                  right: 80,
                  opacity: eventEnter,
                  transform: `translateX(${eventX}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    color: isDanger ? COLOR.accent : COLOR.text,
                    marginBottom: 6,
                  }}
                >
                  {event.event}
                </div>
                <div
                  style={{
                    fontFamily: FONT.body,
                    fontSize: 28,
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
