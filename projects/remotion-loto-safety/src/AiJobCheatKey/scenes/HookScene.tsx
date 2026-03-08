import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.hook;

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "취업 준비, 막막하신가요?" — hero text, bouncy spring scale 1.5->1
  const questionSpring = spring({
    frame,
    fps,
    config: SPRING.bouncy,
  });
  const questionScale = 1.5 - 0.5 * questionSpring;
  const questionOpacity = Math.min(1, questionSpring);

  // Accent underline scaleX 0->1
  const underlineProgress = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: SPRING.snappy,
  });

  // "AI 취업 치트키" — impact 88px, scale 3->1 at f=35
  const titleSpring = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: SPRING.bouncy,
  });
  const titleScale = 3 - 2 * titleSpring;
  const titleOpacity = Math.min(1, titleSpring);

  // "1일 만에 끝내는 합격 시스템" — subtitle at f=50
  const subSpring = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: SPRING.smooth,
  });
  const subOpacity = Math.min(1, subSpring);
  const subY = (1 - subSpring) * 40;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* Question text */}
        <div
          style={{
            transform: `scale(${questionScale})`,
            opacity: questionOpacity,
            marginBottom: 24,
          }}
        >
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.hero.fontSize,
              fontWeight: TYPE.hero.fontWeight,
              color: COLOR.text,
              letterSpacing: TYPE.hero.letterSpacing,
              textShadow: `0 0 40px ${COLOR.accentGlow}`,
            }}
          >
            {d.question}
          </span>
        </div>

        {/* Accent underline */}
        <div
          style={{
            width: 800,
            height: 4,
            background: COLOR.accent,
            borderRadius: 2,
            transform: `scaleX(${Math.min(1, underlineProgress)})`,
            transformOrigin: 'center',
            boxShadow: `0 0 16px ${COLOR.accentGlow}`,
            marginBottom: 48,
          }}
        />

        {/* Title — "AI 취업 치트키" */}
        <div
          style={{
            transform: `scale(${titleScale})`,
            opacity: titleOpacity,
            marginBottom: 24,
          }}
        >
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.impact.fontSize,
              fontWeight: TYPE.impact.fontWeight,
              color: COLOR.accent,
              letterSpacing: TYPE.impact.letterSpacing,
              textShadow: `0 0 30px ${COLOR.accentGlow}, 0 0 80px rgba(37,99,235,0.2)`,
            }}
          >
            {d.title}
          </span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.subtitle.fontSize,
              fontWeight: TYPE.subtitle.fontWeight,
              color: COLOR.textSub,
              letterSpacing: TYPE.subtitle.letterSpacing,
            }}
          >
            {d.subtitle}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
