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

const d = SCENE_DATA.resultReveal;

export const ResultRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 10f anticipation gap (dark, nothing happens)
  const ANTICIPATION = 10;

  // PPT mockup entry
  const mockupSpring = spring({
    frame: Math.max(0, frame - ANTICIPATION),
    fps,
    config: SPRING.card,
  });
  const mockupOpacity = Math.min(1, mockupSpring);
  const mockupScale = 0.85 + 0.15 * mockupSpring;

  // Badge pop — later
  const badgeSpring = spring({
    frame: Math.max(0, frame - ANTICIPATION - 30),
    fps,
    config: SPRING.bouncy,
  });
  const badgeScale = badgeSpring;
  const badgeOpacity = Math.min(1, badgeSpring);

  // Glow pulse breathing around badge
  const CYCLE = 60;
  const cycleFrame = Math.max(0, frame - ANTICIPATION - 50) % CYCLE;
  const breathe = spring({
    frame: cycleFrame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const breatheScale =
    cycleFrame < CYCLE / 2
      ? 1 + 0.03 * breathe
      : 1 + 0.03 * (1 - breathe);

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* PPT mockup */}
        <div
          style={{
            opacity: mockupOpacity,
            transform: `scale(${mockupScale})`,
            position: 'relative',
          }}
        >
          <div
            style={{
              width: 1200,
              height: 675,
              borderRadius: 12,
              background: COLOR.bgPanel,
              border: `1px solid rgba(255,255,255,0.08)`,
              boxShadow: `0 20px 80px rgba(0,0,0,0.5), 0 0 40px ${COLOR.accentGlow}`,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 32,
              padding: 60,
            }}
          >
            {/* Inner PPT elements — title */}
            <div
              style={{
                width: 600,
                height: 48,
                borderRadius: 8,
                background: 'rgba(255,255,255,0.08)',
              }}
            />
            {/* Accent bar */}
            <div
              style={{
                width: 200,
                height: 4,
                borderRadius: 2,
                background: COLOR.accent,
                boxShadow: `0 0 12px ${COLOR.accentGlow}`,
              }}
            />
            {/* Decorative content blocks */}
            <div style={{ display: 'flex', gap: 24 }}>
              <div
                style={{
                  width: 240,
                  height: 160,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              />
              <div
                style={{
                  width: 240,
                  height: 160,
                  borderRadius: 8,
                  background: COLOR.accentDim,
                  border: `1px solid rgba(37,99,235,0.15)`,
                }}
              />
              <div
                style={{
                  width: 240,
                  height: 160,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              />
            </div>
            {/* Bottom text lines */}
            <div style={{ display: 'flex', gap: 12 }}>
              <div
                style={{
                  width: 300,
                  height: 12,
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.06)',
                }}
              />
              <div
                style={{
                  width: 180,
                  height: 12,
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.04)',
                }}
              />
            </div>
          </div>

          {/* Badge — "10분 만에 완성" */}
          <div
            style={{
              position: 'absolute',
              top: -28,
              right: -40,
              opacity: badgeOpacity,
              transform: `scale(${badgeScale * breatheScale})`,
            }}
          >
            <div
              style={{
                background: COLOR.accent,
                borderRadius: 24,
                padding: '14px 36px',
                boxShadow: `0 0 24px ${COLOR.accentGlow}, 0 0 60px rgba(37,99,235,0.3)`,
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
                {d.badge}
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
