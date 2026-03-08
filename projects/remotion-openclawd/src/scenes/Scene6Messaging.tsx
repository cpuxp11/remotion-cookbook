import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';

const PLATFORMS = [
  {
    name: 'WhatsApp',
    color: '#22c55e',
    icon: '📱',
    tags: ['Memory', 'Tools'],
  },
  {
    name: 'Telegram',
    color: '#3b82f6',
    icon: '✈️',
    tags: ['Scheduling', 'Tools'],
  },
  {
    name: 'Signal',
    color: '#6366f1',
    icon: '🔒',
    tags: ['Memory', 'Privacy'],
  },
  {
    name: 'iMessage',
    color: '#0ea5e9',
    icon: '💬',
    tags: ['Memory', 'Scheduling'],
  },
];

export const Scene6Messaging: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleS = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const subtitleS = spring({
    frame: frame - 8,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
        padding: 60,
      }}
    >
      {/* Heading */}
      <div
        style={{
          textAlign: 'center',
          opacity: interpolate(titleS, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(titleS, [0, 1], [20, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 36,
            fontWeight: 700,
            color: COLORS.white,
            marginBottom: 8,
          }}
        >
          Your AI, everywhere you chat
        </div>
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 18,
            color: COLORS.muted,
            opacity: interpolate(subtitleS, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(subtitleS, [0, 1], [10, 0])}px)`,
          }}
        >
          Full tool access · Memory · Scheduling
        </div>
      </div>

      {/* Platform cards */}
      <div
        style={{
          display: 'flex',
          gap: 20,
        }}
      >
        {PLATFORMS.map((platform, i) => {
          const cardS = spring({
            frame: frame - 15 - i * 10,
            fps,
            config: { damping: 12, stiffness: 180 },
          });
          const scale = interpolate(cardS, [0, 1], [0.6, 1]);
          const opacity = interpolate(cardS, [0, 1], [0, 1]);

          return (
            <div
              key={i}
              style={{
                width: 220,
                height: 160,
                backgroundColor: COLORS.surface,
                borderRadius: 16,
                border: `1px solid ${COLORS.border}`,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: `${platform.color}20`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontSize: 24,
                }}
              >
                {platform.icon}
              </div>

              {/* Platform name */}
              <div
                style={{
                  fontFamily: FONTS.ui,
                  fontSize: 16,
                  fontWeight: 600,
                  color: COLORS.white,
                }}
              >
                {platform.name}
              </div>

              {/* Status */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: COLORS.green,
                    boxShadow: `0 0 6px ${COLORS.green}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONTS.ui,
                    fontSize: 12,
                    color: COLORS.green,
                  }}
                >
                  Connected
                </span>
              </div>

              {/* Tags */}
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                }}
              >
                {platform.tags.map((tag, j) => (
                  <span
                    key={j}
                    style={{
                      fontFamily: FONTS.ui,
                      fontSize: 10,
                      padding: '3px 8px',
                      borderRadius: 10,
                      backgroundColor: `${COLORS.amber}20`,
                      color: COLORS.amber,
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
