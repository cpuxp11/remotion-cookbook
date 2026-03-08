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
 * Scene 5: Result — Before vs After comparison
 * Duration: 120 frames (4s)
 * Layout: Title top, 3-row comparison table with staggered row entrance
 */

const ROWS = [
  { before: '직접 답변', after: 'AI 응대' },
  { before: '물어볼 때마다 설명', after: '자연어 질문' },
  { before: '내가 볼 때만', after: '24시간' },
];

export const Scene5Result: React.FC = () => {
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

  // Column headers
  const headerOpacity = interpolate(frame, [20, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Row springs — staggered by 16 frames each
  const rowDelays = [36, 52, 68];
  const rowSprings = rowDelays.map(delay => {
    const rel = Math.max(0, frame - delay);
    const s = spring({ frame: rel, fps, config: SPR.bouncy });
    return {
      y: interpolate(s, [0, 1], [60, 0]),
      opacity: interpolate(frame, [delay, delay + 14], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }),
    };
  });

  // Bottom badge
  const badgeOpacity = interpolate(frame, [88, 102], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeY = interpolate(
    spring({ frame: Math.max(0, frame - 88), fps, config: SPR.snappy }),
    [0, 1],
    [40, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Dual glow — orange left, teal right */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 600px 500px at 20% 55%, ${COLOR.orangeGlow} 0%, transparent 60%)`,
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 600px 500px at 80% 55%, ${COLOR.accentGlow} 0%, transparent 60%)`,
          opacity: 0.45,
        }}
      />

      {/* Noise texture */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise-s5">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-s5)" />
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
            fontSize: 80,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          도입 전 vs 후
        </div>
      </div>

      {/* Comparison Table */}
      <div
        style={{
          position: 'absolute',
          top: LAYOUT.titleTop + 150,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
        }}
      >
        {/* Column Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 56px 1fr',
            gap: 0,
            opacity: headerOpacity,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: 36,
              fontWeight: 700,
              color: COLOR.orange,
              letterSpacing: '0.04em',
              textAlign: 'center',
              padding: '12px 0',
              backgroundColor: 'rgba(255,77,148,0.1)',
              borderRadius: '12px 0 0 12px',
              border: '1.5px solid rgba(255,77,148,0.3)',
              borderRight: 'none',
            }}
          >
            BEFORE
          </div>
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1.5px solid rgba(255,255,255,0.08)',
              borderLeft: 'none',
              borderRight: 'none',
            }}
          >
            <div style={{ width: 2, height: '60%', backgroundColor: 'rgba(255,255,255,0.2)' }} />
          </div>
          <div
            style={{
              fontFamily: FONT.body,
              fontSize: 36,
              fontWeight: 700,
              color: COLOR.accent,
              letterSpacing: '0.04em',
              textAlign: 'center',
              padding: '12px 0',
              backgroundColor: COLOR.accentDim,
              borderRadius: '0 12px 12px 0',
              border: `1.5px solid ${COLOR.cardBorder}`,
              borderLeft: 'none',
            }}
          >
            AFTER
          </div>
        </div>

        {/* Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {ROWS.map((row, i) => (
            <div
              key={i}
              style={{
                opacity: rowSprings[i].opacity,
                transform: `translateY(${rowSprings[i].y}px)`,
                display: 'grid',
                gridTemplateColumns: '1fr 56px 1fr',
                gap: 0,
                minHeight: 96,
              }}
            >
              {/* Before cell */}
              <div
                style={{
                  backgroundColor: 'rgba(255,77,148,0.06)',
                  border: '1.5px solid rgba(255,77,148,0.2)',
                  borderRight: 'none',
                  borderRadius: '16px 0 0 16px',
                  padding: '24px 32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    fontWeight: 600,
                    color: COLOR.textMuted,
                    textAlign: 'center',
                    lineHeight: 1.3,
                    textDecoration: 'line-through',
                    textDecorationColor: 'rgba(255,77,148,0.5)',
                  }}
                >
                  {row.before}
                </div>
              </div>

              {/* Divider */}
              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1.5px solid rgba(255,255,255,0.06)',
                  borderLeft: 'none',
                  borderRight: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 28, color: COLOR.textMuted }}>→</span>
              </div>

              {/* After cell */}
              <div
                style={{
                  backgroundColor: COLOR.accentDim,
                  border: `1.5px solid ${COLOR.cardBorder}`,
                  borderLeft: 'none',
                  borderRadius: '0 16px 16px 0',
                  padding: '24px 32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 40,
                    fontWeight: 700,
                    color: COLOR.accent,
                    textAlign: 'center',
                    lineHeight: 1.3,
                    textShadow: `0 0 30px ${COLOR.accentGlow}`,
                  }}
                >
                  {row.after}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom badge */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: badgeOpacity,
          transform: `translateY(${badgeY}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: COLOR.accentDim,
            border: `2px solid ${COLOR.cardBorder}`,
            borderRadius: 999,
            padding: '16px 48px',
          }}
        >
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: 40,
              fontWeight: 700,
              color: COLOR.accent,
              letterSpacing: '0.02em',
            }}
          >
            팀 생산성 직접 체감
          </span>
        </div>
      </div>

    </AbsoluteFill>
  );
};
