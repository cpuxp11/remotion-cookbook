import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 5: Legacy — 역사적 의미
 * Duration: 120 frames (4s)
 * Layout: kinetic close with 4 legacy cards + final meaning reveal
 */

export const Scene5Legacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title slide up
  const titleEnter = spring({ frame: Math.max(0, frame - 6), fps, config: SPR.heavy });
  const titleY = interpolate(titleEnter, [0, 1], [60, 0]);
  const titleOpacity = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Divider
  const divW = interpolate(frame, [24, 44], [0, 640], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const LEGACY_ITEMS = [
    {
      icon: '👑',
      text: '아들 정조, 부친 복권 추진',
      sub: '즉위 후 최우선 과제로 삼음',
      delay: 40,
    },
    {
      icon: '📖',
      text: '장조(莊祖)로 추존',
      sub: '1899년 고종 때 황제로 추존',
      delay: 58,
    },
    {
      icon: '⚖️',
      text: '조선 당쟁의 비극',
      sub: '노론·소론 붕당정치의 희생양',
      delay: 76,
    },
    {
      icon: '📚',
      text: '한중록에 기록',
      sub: '혜경궁 홍씨의 회고록으로 전해짐',
      delay: 94,
    },
  ];

  // Final meaning — dramatic reveal
  const meaningEnter = spring({ frame: Math.max(0, frame - 104), fps, config: SPR.dramatic });
  const meaningScale = interpolate(meaningEnter, [0, 1], [0.75, 1]);
  const meaningOpacity = interpolate(frame, [104, 116], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 15%, ${COLOR.gold}12 0%, transparent 55%)`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 80,
            color: COLOR.gold,
            textShadow: `0 0 40px ${COLOR.gold}40`,
            lineHeight: 1.0,
          }}
        >
          역사적 의미
        </div>
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            fontWeight: 500,
            color: COLOR.textMuted,
            marginTop: 12,
            letterSpacing: '0.06em',
          }}
        >
          그 이후의 이야기
        </div>
      </div>

      {/* Gold divider */}
      <div
        style={{
          position: 'absolute',
          top: 426,
          left: '50%',
          transform: 'translateX(-50%)',
          width: divW,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLOR.gold}70, transparent)`,
        }}
      />

      {/* Legacy items */}
      <div
        style={{
          position: 'absolute',
          top: 462,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {LEGACY_ITEMS.map((item) => {
          const rel = Math.max(0, frame - item.delay);
          const enter = spring({ frame: rel, fps, config: SPR.snappy });
          const itemX = interpolate(enter, [0, 1], [-100, 0]);
          const itemOpacity = interpolate(rel, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

          if (frame < item.delay) return null;

          return (
            <div
              key={item.text}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 24,
                backgroundColor: COLOR.surface,
                borderRadius: 16,
                padding: '22px 36px',
                border: `1px solid rgba(255,255,255,0.04)`,
                borderLeft: `5px solid ${COLOR.gold}`,
                opacity: itemOpacity,
                transform: `translateX(${itemX}px)`,
                boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
              }}
            >
              <span style={{ fontSize: 44, lineHeight: 1, flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: 44,
                    fontWeight: 700,
                    color: COLOR.text,
                    lineHeight: 1.25,
                  }}
                >
                  {item.text}
                </span>
                <span
                  style={{
                    fontFamily: FONT.body,
                    fontSize: 34,
                    fontWeight: 500,
                    color: COLOR.textMuted,
                    lineHeight: 1.3,
                  }}
                >
                  {item.sub}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Final meaning — "사도(思悼)" */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 20,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: meaningOpacity,
          transform: `scale(${meaningScale})`,
        }}
      >
        <div
          style={{
            backgroundColor: `${COLOR.accent}18`,
            border: `2px solid ${COLOR.accent}60`,
            borderRadius: 20,
            padding: '28px 44px',
            textAlign: 'center',
            boxShadow: `0 8px 40px ${COLOR.accent}20`,
          }}
        >
          <div
            style={{
              fontFamily: FONT.display,
              fontSize: 72,
              color: COLOR.accent,
              textShadow: `0 0 40px ${COLOR.accent}50`,
              lineHeight: 1.0,
              marginBottom: 12,
            }}
          >
            思悼 (사도)
          </div>
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: 40,
              fontWeight: 600,
              color: COLOR.textSub,
              letterSpacing: '0.06em',
            }}
          >
            "슬픔을 생각한다"
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
