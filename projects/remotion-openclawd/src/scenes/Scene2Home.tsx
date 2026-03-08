import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { AppWindow } from '../AppWindow';

const CHIPS = [
  { label: 'Claude Code', dot: COLORS.amber },
  { label: 'Opus 4.6', dot: COLORS.blue },
  { label: '📎 Attach', dot: COLORS.dim },
];

export const Scene2Home: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const makeSpring = (delay: number) =>
    spring({
      frame: frame - delay,
      fps,
      config: { damping: 20, stiffness: 200 },
    });

  const titleS = makeSpring(0);
  const taglineS = makeSpring(8);
  const inputS = makeSpring(16);
  const chipsS = makeSpring(24);

  return (
    <AppWindow title="OpenClawd">
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: COLORS.bg,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
          padding: 40,
        }}
      >
        {/* Title */}
        <div
          style={{
            fontFamily: FONTS.brand,
            fontSize: 48,
            fontWeight: 'bold',
            color: COLORS.white,
            opacity: interpolate(titleS, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(titleS, [0, 1], [20, 0])}px)`,
          }}
        >
          OpenClawd
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 18,
            color: COLORS.muted,
            opacity: interpolate(taglineS, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(taglineS, [0, 1], [20, 0])}px)`,
            marginBottom: 20,
          }}
        >
          Open Source Alternative to Claude Cowork
        </div>

        {/* Chat input */}
        <div
          style={{
            opacity: interpolate(inputS, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(inputS, [0, 1], [20, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            width: 560,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 52,
              borderRadius: 26,
              backgroundColor: COLORS.border,
              border: `2px solid ${COLORS.amber}`,
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 24,
              paddingRight: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.ui,
                fontSize: 16,
                color: COLORS.dim,
                flex: 1,
              }}
            >
              Ask anything...
            </span>
            {/* Send button */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: COLORS.amber,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: 18,
                  color: COLORS.bg,
                  fontWeight: 'bold',
                  lineHeight: 1,
                  marginLeft: 2,
                }}
              >
                →
              </span>
            </div>
          </div>
        </div>

        {/* Chips */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 8,
            opacity: interpolate(chipsS, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(chipsS, [0, 1], [20, 0])}px)`,
          }}
        >
          {CHIPS.map((chip, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 20,
                backgroundColor: COLORS.border,
                fontFamily: FONTS.ui,
                fontSize: 14,
                color: COLORS.white,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: chip.dot,
                }}
              />
              {chip.label}
            </div>
          ))}
        </div>

        {/* Subtle decorative element */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            fontFamily: FONTS.mono,
            fontSize: 11,
            color: COLORS.dim,
            opacity: interpolate(frame, [40, 60], [0, 0.6], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          v2.1.0 · 80+ models · 20+ providers · 100% open source
        </div>
      </div>
    </AppWindow>
  );
};
