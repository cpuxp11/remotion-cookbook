import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 3: Solution — "OpenClaw + Claude Opus"
 * Duration: 120 frames (4s)
 * Layout: Title, 3 tech-tag pills with staggered entrance, connection lines
 */
export const Scene3Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleRel = Math.max(0, frame - 4);
  const titleSpring = spring({ frame: titleRel, fps, config: SPR.snappy });
  const titleY = interpolate(titleSpring, [0, 1], [-60, 0]);
  const titleOpacity = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Tech pills — staggered bouncy entrance
  const pills = [
    { label: 'OpenClaw', sub: '오픈소스 AI 에이전트', color: COLOR.accent, glow: COLOR.accentGlow, delay: 30 },
    { label: 'Claude 4.5', sub: 'Anthropic LLM', color: COLOR.gold, glow: COLOR.goldGlow, delay: 50 },
    { label: 'Slack', sub: 'Socket Mode', color: COLOR.orange, glow: COLOR.orangeGlow, delay: 70 },
  ];

  const pillSprings = pills.map(p => {
    const rel = Math.max(0, frame - p.delay);
    const s = spring({ frame: rel, fps, config: SPR.bouncy });
    return {
      scale: interpolate(s, [0, 1], [0.0, 1]),
      opacity: interpolate(frame, [p.delay, p.delay + 14], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }),
    };
  });

  // Connection lines between pills
  const line1W = interpolate(frame, [44, 62], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2W = interpolate(frame, [64, 82], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bottom message
  const msgRel = Math.max(0, frame - 86);
  const msgSpring = spring({ frame: msgRel, fps, config: SPR.snappy });
  const msgY = interpolate(msgSpring, [0, 1], [50, 0]);
  const msgOpacity = interpolate(frame, [86, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Teal glow center */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 800px 700px at 50% 50%, ${COLOR.accentGlow} 0%, transparent 65%)`,
          opacity: 0.5,
        }}
      />

      {/* Noise texture */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise-s3">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s3)" />
      </svg>

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 52,
            fontWeight: 600,
            color: COLOR.textSub,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }}
        >
          해결책은 단 3가지
        </div>
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 80,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          도구 조합
        </div>
      </div>

      {/* Pills container — centered vertically */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 0,
        }}
      >
        {pills.map((pill, i) => (
          <React.Fragment key={i}>
            <div
              style={{
                opacity: pillSprings[i].opacity,
                transform: `scale(${pillSprings[i].scale})`,
                transformOrigin: 'left center',
                width: '100%',
              }}
            >
              <div
                style={{
                  backgroundColor: `${pill.color}10`,
                  border: `2.5px solid ${pill.color}45`,
                  borderRadius: 20,
                  padding: '40px 52px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 32,
                }}
              >
                {/* Color dot */}
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    backgroundColor: pill.color,
                    boxShadow: `0 0 20px ${pill.glow}`,
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div
                    style={{
                      fontFamily: FONT.display,
                      fontSize: 56,
                      fontWeight: 800,
                      color: pill.color,
                      letterSpacing: '-0.01em',
                      lineHeight: 1.1,
                      textShadow: `0 0 40px ${pill.glow}`,
                    }}
                  >
                    {pill.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.body,
                      fontSize: 36,
                      fontWeight: 500,
                      color: COLOR.textSub,
                      letterSpacing: '0.01em',
                    }}
                  >
                    {pill.sub}
                  </div>
                </div>
              </div>
            </div>

            {/* Connection line between pills */}
            {i < pills.length - 1 && (
              <div style={{ paddingLeft: 72, paddingTop: 12, paddingBottom: 12 }}>
                <div
                  style={{
                    width: 4,
                    height: i === 0 ? line1W : line2W,
                    backgroundColor: COLOR.accent,
                    borderRadius: 2,
                    opacity: 0.4,
                  }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Bottom message */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: msgOpacity,
          transform: `translateY(${msgY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            fontWeight: 600,
            color: COLOR.accent,
            letterSpacing: '0em',
            lineHeight: 1.4,
          }}
        >
          모두 오픈소스 · 무료
        </div>
      </div>

    </AbsoluteFill>
  );
};
