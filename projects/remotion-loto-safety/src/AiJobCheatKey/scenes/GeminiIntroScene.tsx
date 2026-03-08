import React from 'react';
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.geminiIntro;

const FourPointStar: React.FC<{ size: number; fill: string; opacity: number }> = ({
  size,
  fill,
  opacity,
}) => (
  <svg width={size} height={size} viewBox="0 0 60 60" style={{ opacity }}>
    <path
      d="M30 0 L36 24 L60 30 L36 36 L30 60 L24 36 L0 30 L24 24 Z"
      fill={fill}
    />
  </svg>
);

export const GeminiIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Impact text entry
  const textSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: SPRING.bouncy,
  });
  const textScale = 1.5 - 0.5 * textSpring;
  const textOpacity = Math.min(1, textSpring);

  // Star icon
  const starSpring = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: SPRING.bouncy,
  });

  // Gemini UI mockup
  const panelSpring = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: SPRING.card,
  });
  const panelOpacity = Math.min(1, panelSpring);
  const panelY = (1 - panelSpring) * 60;

  // URL caption
  const urlSpring = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: SPRING.smooth,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 48,
        }}
      >
        {/* Impact text + glow */}
        <div
          style={{
            transform: `scale(${textScale})`,
            opacity: textOpacity,
            textAlign: 'center',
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
            {d.impact}
          </span>
        </div>

        {/* 4-point star */}
        <div style={{ transform: `scale(${starSpring})` }}>
          <FourPointStar size={60} fill={COLOR.accent} opacity={Math.min(1, starSpring)} />
        </div>

        {/* Gemini UI mockup panel */}
        <div
          style={{
            opacity: panelOpacity,
            transform: `translateY(${panelY}px)`,
            width: 900,
            height: 200,
            borderRadius: 16,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            background: COLOR.accentDim,
            border: `1px solid rgba(37,99,235,0.25)`,
            boxShadow: `0 0 40px rgba(37,99,235,0.1)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 32,
            gap: 16,
          }}
        >
          {/* Fake content lines */}
          <div style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                width: 200,
                height: 12,
                borderRadius: 6,
                background: 'rgba(255,255,255,0.08)',
              }}
            />
            <div
              style={{
                width: 140,
                height: 12,
                borderRadius: 6,
                background: 'rgba(255,255,255,0.05)',
              }}
            />
          </div>
          {/* Input bar */}
          <div
            style={{
              width: '100%',
              height: 52,
              borderRadius: 26,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 24px',
            }}
          >
            <span
              style={{
                fontFamily: FONT.kr,
                fontSize: TYPE.caption.fontSize,
                fontWeight: TYPE.caption.fontWeight,
                color: COLOR.textMuted,
              }}
            >
              메시지를 입력하세요...
            </span>
          </div>
        </div>

        {/* URL caption */}
        <div style={{ opacity: Math.min(1, urlSpring) }}>
          <span
            style={{
              fontFamily: FONT.code,
              fontSize: TYPE.caption.fontSize,
              fontWeight: TYPE.caption.fontWeight,
              color: COLOR.textMuted,
            }}
          >
            {d.url}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
