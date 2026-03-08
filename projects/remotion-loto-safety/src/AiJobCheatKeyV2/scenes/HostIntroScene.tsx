import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT } from '../theme';
import { DATA } from '../data';
import { RobotIcon } from '../components/RobotIcon';

export const HostIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Name — big pop, scale 4→1
  const nameEnter = spring({ frame, fps, config: SPRING.bouncy });
  const nameOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const nameScale = 4 - 3 * nameEnter;

  // Label under name
  const labelOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: 'clamp' });
  const labelEnter = spring({ frame: Math.max(0, frame - 20), fps, config: SPRING.support });

  // 4 badges in 2×2 grid — fast stagger 6f
  const BADGE_DELAY_START = 30;
  const badges = DATA.host.badges;

  // Robot icon in corner
  const robotDelay = BADGE_DELAY_START + badges.length * 6 + 10;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: LAYOUT.safeTop,
        paddingBottom: LAYOUT.safeBottom,
        paddingLeft: LAYOUT.padding,
        paddingRight: LAYOUT.padding,
        gap: 40,
      }}
    >
      {/* Name — hero size */}
      <div
        style={{
          opacity: nameOpacity,
          transform: `scale(${nameScale})`,
          transformOrigin: 'center top',
          textAlign: 'center',
          width: '100%',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 160,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.03em',
            lineHeight: 1.0,
          }}
        >
          {DATA.host.name}
        </div>
      </div>

      {/* Label */}
      <div
        style={{
          opacity: labelOpacity,
          transform: `translateY(${(1 - labelEnter) * 20}px)`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: TYPE.body.fontSize,
            fontWeight: 600,
            color: COLOR.textSub,
            letterSpacing: '0.06em',
          }}
        >
          강사 소개
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          width: 80,
          height: 3,
          backgroundColor: COLOR.accent,
          borderRadius: 2,
          boxShadow: `0 0 12px ${COLOR.accentGlow}`,
        }}
      />

      {/* Badges — 2×2 grid, fast stagger 6f */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          width: '100%',
        }}
      >
        {badges.map((badge, i) => {
          const delay = BADGE_DELAY_START + i * 6;
          const f = Math.max(0, frame - delay);
          const enter = spring({ frame: f, fps, config: SPRING.bouncy });
          const opacity = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
          const scale = 0.6 + 0.4 * enter;

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              <div
                style={{
                  backgroundColor: COLOR.cardBg,
                  borderRadius: 16,
                  padding: '20px 24px',
                  textAlign: 'center',
                  boxShadow: `0 6px 24px ${COLOR.cardShadow}`,
                  border: `2px solid ${COLOR.accentDim}`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: TYPE.label.fontSize,
                    fontWeight: 700,
                    color: COLOR.text,
                    lineHeight: 1.3,
                  }}
                >
                  {badge}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Robot icon in corner */}
      <div
        style={{
          alignSelf: 'flex-end',
          marginTop: 8,
        }}
      >
        <RobotIcon size={90} delay={robotDelay} fromScale={2} />
      </div>
    </AbsoluteFill>
  );
};
