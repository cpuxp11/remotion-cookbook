import React from 'react';
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.cta;

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Headline — "지금 바로 시작하세요" hero 120px
  const headlineSpring = spring({
    frame,
    fps,
    config: SPRING.bouncy,
  });
  const headlineScale = 1.3 - 0.3 * headlineSpring;
  const headlineOpacity = Math.min(1, headlineSpring);

  // Subtitle — "26년 1월 말 오픈 예정"
  const subSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: SPRING.smooth,
  });
  const subOpacity = Math.min(1, subSpring);
  const subY = (1 - subSpring) * 30;

  // Button mockup — bouncy pop
  const btnSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: SPRING.bouncy,
  });
  const btnScale = btnSpring;
  const btnOpacity = Math.min(1, btnSpring);

  // Button glow pulse
  const CYCLE = 60;
  const cycleFrame = Math.max(0, frame - 50) % CYCLE;
  const breathe = spring({
    frame: cycleFrame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const glowIntensity =
    cycleFrame < CYCLE / 2
      ? 30 + 20 * breathe
      : 30 + 20 * (1 - breathe);

  // Caption
  const captionSpring = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: SPRING.smooth,
  });
  const captionOpacity = Math.min(1, captionSpring);

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
        }}
      >
        {/* Headline */}
        <div
          style={{
            transform: `scale(${headlineScale})`,
            opacity: headlineOpacity,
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
            {d.headline}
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

        {/* Button mockup */}
        <div
          style={{
            opacity: btnOpacity,
            transform: `scale(${btnScale})`,
            marginTop: 16,
          }}
        >
          <div
            style={{
              width: 420,
              height: 72,
              borderRadius: 36,
              background: COLOR.accent,
              boxShadow: `0 0 ${glowIntensity}px ${COLOR.accentGlow}, 0 0 ${glowIntensity * 2}px rgba(37,99,235,0.2)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONT.kr,
                fontSize: TYPE.body.fontSize,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: TYPE.body.letterSpacing,
              }}
            >
              {d.button}
            </span>
          </div>
        </div>

        {/* Caption */}
        <div style={{ opacity: captionOpacity, marginTop: 8 }}>
          <span
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.caption.fontSize,
              fontWeight: TYPE.caption.fontWeight,
              color: COLOR.textMuted,
              letterSpacing: TYPE.caption.letterSpacing,
            }}
          >
            {d.caption}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
