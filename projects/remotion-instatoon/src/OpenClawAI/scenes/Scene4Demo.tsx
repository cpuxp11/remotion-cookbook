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
 * Scene 4: Demo — "자연어로 설정 끝"
 * Duration: 120 frames (4s)
 * Layout: Title top, Slack-style chat bubbles sliding in sequentially
 */
export const Scene4Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleRel = Math.max(0, frame - 4);
  const titleSpring = spring({ frame: titleRel, fps, config: SPR.snappy });
  const titleY = interpolate(titleSpring, [0, 1], [-50, 0]);
  const titleOpacity = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bubble 1: User message — slide from right
  const b1Rel = Math.max(0, frame - 30);
  const b1Spring = spring({ frame: b1Rel, fps, config: SPR.bouncy });
  const b1X = interpolate(b1Spring, [0, 1], [300, 0]);
  const b1Opacity = interpolate(frame, [30, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bubble 2: AI response — slide from left
  const b2Rel = Math.max(0, frame - 56);
  const b2Spring = spring({ frame: b2Rel, fps, config: SPR.bouncy });
  const b2X = interpolate(b2Spring, [0, 1], [-300, 0]);
  const b2Opacity = interpolate(frame, [56, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Check badge pop on AI bubble
  const checkRel = Math.max(0, frame - 74);
  const checkSpring = spring({ frame: checkRel, fps, config: SPR.elastic });
  const checkScale = interpolate(checkSpring, [0, 1], [0, 1]);
  const checkOpacity = interpolate(frame, [74, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bottom note
  const noteOpacity = interpolate(frame, [90, 104], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Teal glow — center */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 800px 600px at 50% 55%, ${COLOR.accentGlow} 0%, transparent 65%)`,
          opacity: 0.35,
        }}
      />

      {/* Noise texture */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise-s4">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s4)" />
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
          코드 한 줄 없이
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
          자연어로 설정 끝
        </div>
      </div>

      {/* Chat bubbles area */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop + 220,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: 40,
        }}
      >

        {/* Bubble 1: User message (right-aligned) */}
        <div
          style={{
            opacity: b1Opacity,
            transform: `translateX(${b1X}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
          }}
        >
          {/* Sender label */}
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: 28,
              fontWeight: 600,
              color: COLOR.textMuted,
              letterSpacing: '0.04em',
              marginBottom: 10,
            }}
          >
            나 (관리자)
          </div>
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.15)',
              borderRadius: '24px 24px 6px 24px',
              padding: '32px 44px',
              maxWidth: '85%',
            }}
          >
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 44,
                fontWeight: 600,
                color: COLOR.text,
                lineHeight: 1.35,
                letterSpacing: '-0.01em',
              }}
            >
              멘션 없어도 응답해줘
            </div>
          </div>
        </div>

        {/* Bubble 2: AI response (left-aligned) */}
        <div
          style={{
            opacity: b2Opacity,
            transform: `translateX(${b2X}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          {/* Sender label */}
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: 28,
              fontWeight: 600,
              color: COLOR.accent,
              letterSpacing: '0.04em',
              marginBottom: 10,
            }}
          >
            JARVIS (AI 비서)
          </div>
          <div
            style={{
              backgroundColor: COLOR.accentDim,
              border: `2px solid ${COLOR.cardBorder}`,
              borderRadius: '24px 24px 24px 6px',
              padding: '32px 44px',
              maxWidth: '85%',
              position: 'relative',
            }}
          >
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 44,
                fontWeight: 600,
                color: COLOR.accent,
                lineHeight: 1.35,
                letterSpacing: '-0.01em',
              }}
            >
              알겠습니다, Sir.{' '}
              <span
                style={{
                  display: 'inline-block',
                  opacity: checkOpacity,
                  transform: `scale(${checkScale})`,
                  transformOrigin: 'center',
                }}
              >
                ✅
              </span>
            </div>
            <div
              style={{
                fontFamily: FONT.body,
                fontSize: 36,
                fontWeight: 500,
                color: COLOR.textSub,
                lineHeight: 1.4,
                marginTop: 12,
              }}
            >
              채널 모니터링을 시작합니다.
            </div>
          </div>
        </div>

      </div>

      {/* Bottom note */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: noteOpacity,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: COLOR.accentDim,
            border: `1.5px solid ${COLOR.cardBorder}`,
            borderRadius: 999,
            padding: '14px 40px',
          }}
        >
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: 36,
              fontWeight: 600,
              color: COLOR.accent,
              letterSpacing: '0.02em',
            }}
          >
            GitHub 연동도 자연어 한 줄
          </span>
        </div>
      </div>

    </AbsoluteFill>
  );
};
