import React from 'react';
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.hostIntro;

export const HostIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Name — "눈오지" impact, bouncy scale 2->1
  const nameSpring = spring({
    frame,
    fps,
    config: SPRING.bouncy,
  });
  const nameScale = 2 - 1 * nameSpring;
  const nameOpacity = Math.min(1, nameSpring);

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 64,
        }}
      >
        {/* Name */}
        <div
          style={{
            transform: `scale(${nameScale})`,
            opacity: nameOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.impact.fontSize,
              fontWeight: TYPE.impact.fontWeight,
              color: COLOR.text,
              letterSpacing: TYPE.impact.letterSpacing,
              textShadow: `0 0 40px ${COLOR.accentGlow}, 0 0 80px rgba(37,99,235,0.2)`,
            }}
          >
            {d.name}
          </span>
        </div>

        {/* Credential rows with blue dots */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {d.credentials.map((cred, i) => {
            const credSpring = spring({
              frame: Math.max(0, frame - 25 - i * 8),
              fps,
              config: SPRING.snappy,
            });
            const credOpacity = Math.min(1, credSpring);
            const credY = (1 - credSpring) * 20;

            return (
              <div
                key={i}
                style={{
                  opacity: credOpacity,
                  transform: `translateY(${credY}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                {/* Blue dot */}
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    background: COLOR.accent,
                    boxShadow: `0 0 8px ${COLOR.accentGlow}`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT.kr,
                    fontSize: TYPE.subtitle.fontSize,
                    fontWeight: TYPE.subtitle.fontWeight,
                    color: COLOR.textSub,
                    letterSpacing: TYPE.subtitle.letterSpacing,
                  }}
                >
                  {cred}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
