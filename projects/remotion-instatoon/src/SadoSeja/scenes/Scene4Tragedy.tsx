import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 4: Tragedy — 임오화변 (壬午禍變)
 * Duration: 135 frames (4.5s)
 * Layout: dramatic center-focused timeline of events
 */

export const Scene4Tragedy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title: 임오화변 — slam effect
  const titleEnter = spring({ frame: Math.max(0, frame - 6), fps, config: SPR.slam });
  const titleScale = interpolate(titleEnter, [0, 1], [2.0, 1]);
  const titleOpacity = interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Red flash on title slam
  const flashOpacity = interpolate(frame, [6, 12, 22], [0, 0.35, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtitle: 壬午禍變
  const subOpacity = interpolate(frame, [24, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subY = interpolate(
    spring({ frame: Math.max(0, frame - 24), fps, config: SPR.snappy }),
    [0, 1], [30, 0]
  );

  // Divider
  const divW = interpolate(frame, [36, 54], [0, 700], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Event items staggered
  const EVENTS = [
    {
      date: '1762년 윤5월 13일',
      text: '영조, 세자를 뒤주에 가두다',
      sub: '창경궁 선인문 앞',
      delay: 52,
      isKey: true,
    },
    {
      date: '8일간의 사투',
      text: '뒤주 속 극한의 고통',
      sub: '여름 炎熱 속 굶주림과 갈증',
      delay: 72,
      isKey: false,
    },
    {
      date: '윤5월 21일',
      text: '사망 · 향년 28세',
      sub: '시호: 사도(思悼) — "슬픔을 생각한다"',
      delay: 92,
      isKey: true,
    },
  ];

  // Central "뒤주" visual — box that appears
  const boxEnter = spring({ frame: Math.max(0, frame - 46), fps, config: SPR.heavy });
  const boxScale = interpolate(boxEnter, [0, 1], [0.3, 1]);
  const boxOpacity = interpolate(frame, [46, 58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bgDark }}>
      {/* Red flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: COLOR.accent,
          opacity: flashOpacity,
        }}
      />

      {/* Dark vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 40%, transparent 20%, ${COLOR.bgDark}90 100%)`,
        }}
      />

      {/* Title: 임오화변 */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 96,
            color: COLOR.accent,
            textShadow: `0 0 80px ${COLOR.accent}80, 0 0 160px ${COLOR.accent}30`,
            lineHeight: 1.0,
          }}
        >
          임오화변
        </div>
      </div>

      {/* Chinese characters subtitle */}
      <div
        style={{
          position: 'absolute',
          top: 400,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            fontWeight: 500,
            color: COLOR.textMuted,
            letterSpacing: '0.2em',
          }}
        >
          壬午禍變
        </span>
      </div>

      {/* Gold divider */}
      <div
        style={{
          position: 'absolute',
          top: 462,
          left: '50%',
          transform: 'translateX(-50%)',
          width: divW,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLOR.accent}80, transparent)`,
        }}
      />

      {/* 뒤주 visual box */}
      <div
        style={{
          position: 'absolute',
          top: 490,
          left: '50%',
          transform: `translateX(-50%) scale(${boxScale})`,
          opacity: boxOpacity,
        }}
      >
        <div
          style={{
            width: 160,
            height: 120,
            border: `4px solid ${COLOR.gold}`,
            borderRadius: 8,
            backgroundColor: `${COLOR.surface}CC`,
            boxShadow: `0 0 40px ${COLOR.gold}30, inset 0 0 20px rgba(0,0,0,0.5)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Lid */}
          <div
            style={{
              position: 'absolute',
              top: -18,
              left: -8,
              right: -8,
              height: 18,
              backgroundColor: COLOR.surfaceLight,
              border: `3px solid ${COLOR.gold}`,
              borderRadius: '4px 4px 0 0',
            }}
          />
          <span
            style={{
              fontFamily: FONT.display,
              fontSize: 44,
              color: COLOR.gold,
              textShadow: `0 0 20px ${COLOR.gold}60`,
            }}
          >
            뒤주
          </span>
        </div>
      </div>

      {/* Event timeline */}
      <div
        style={{
          position: 'absolute',
          top: 650,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {EVENTS.map((ev, i) => {
          const rel = Math.max(0, frame - ev.delay);
          const enter = spring({ frame: rel, fps, config: SPR.snappy });
          const evY = interpolate(enter, [0, 1], [50, 0]);
          const evOpacity = interpolate(rel, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

          if (frame < ev.delay) return null;

          return (
            <div
              key={i}
              style={{
                opacity: evOpacity,
                transform: `translateY(${evY}px)`,
                backgroundColor: ev.isKey ? `${COLOR.accent}1A` : COLOR.surface,
                border: `1px solid ${ev.isKey ? COLOR.accent + '60' : 'rgba(255,255,255,0.04)'}`,
                borderRadius: 16,
                padding: '22px 36px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                boxShadow: ev.isKey ? `0 4px 32px ${COLOR.accent}25` : '0 4px 16px rgba(0,0,0,0.3)',
              }}
            >
              <span
                style={{
                  fontFamily: FONT.body,
                  fontSize: 36,
                  fontWeight: 700,
                  color: ev.isKey ? COLOR.accent : COLOR.gold,
                  letterSpacing: '0.04em',
                }}
              >
                {ev.date}
              </span>
              <span
                style={{
                  fontFamily: FONT.body,
                  fontSize: 48,
                  fontWeight: 700,
                  color: COLOR.text,
                  lineHeight: 1.2,
                }}
              >
                {ev.text}
              </span>
              <span
                style={{
                  fontFamily: FONT.body,
                  fontSize: 36,
                  fontWeight: 500,
                  color: COLOR.textMuted,
                  lineHeight: 1.3,
                }}
              >
                {ev.sub}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
