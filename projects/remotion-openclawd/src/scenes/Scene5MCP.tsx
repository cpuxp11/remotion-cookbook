import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';

const FILTER_PILLS = [
  { label: 'All', active: true },
  { label: 'Core', active: false },
  { label: 'Database', active: false },
  { label: 'Developer', active: false },
  { label: 'Communication', active: false },
];

const SERVERS = [
  { icon: '📁', name: 'Filesystem', installed: false, auth: 'No Auth', authColor: COLORS.green },
  { icon: '🌿', name: 'Git', installed: false, auth: 'No Auth', authColor: COLORS.green },
  { icon: '🐙', name: 'GitHub', installed: true, auth: 'Requires Auth', authColor: COLORS.amber },
  { icon: '🐘', name: 'PostgreSQL', installed: false, auth: 'Requires Auth', authColor: COLORS.amber },
  { icon: '💬', name: 'Slack', installed: false, auth: 'Requires Auth', authColor: COLORS.amber },
  { icon: '🎭', name: 'Puppeteer', installed: false, auth: 'No Auth', authColor: COLORS.green },
];

export const Scene5MCP: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modalSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const modalScale = interpolate(modalSpring, [0, 1], [0.9, 1]);
  const modalOpacity = interpolate(modalSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          opacity: modalOpacity,
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'relative',
          width: 880,
          backgroundColor: COLORS.surface,
          borderRadius: 16,
          border: `1px solid ${COLORS.border}`,
          padding: 32,
          opacity: modalOpacity,
          transform: `scale(${modalScale})`,
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.ui,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.white,
            }}
          >
            MCP Server Catalog
          </span>
          <span
            style={{
              fontFamily: FONTS.ui,
              fontSize: 12,
              fontWeight: 600,
              color: COLORS.amber,
              backgroundColor: `${COLORS.amber}20`,
              padding: '4px 10px',
              borderRadius: 12,
            }}
          >
            20+ servers available
          </span>
        </div>

        {/* Filter pills */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 24,
          }}
        >
          {FILTER_PILLS.map((pill, i) => {
            const pillS = spring({
              frame: frame - 10 - i * 4,
              fps,
              config: { damping: 20, stiffness: 200 },
            });
            return (
              <div
                key={i}
                style={{
                  padding: '6px 16px',
                  borderRadius: 20,
                  backgroundColor: pill.active ? COLORS.amber : COLORS.border,
                  fontFamily: FONTS.ui,
                  fontSize: 13,
                  fontWeight: 500,
                  color: pill.active ? COLORS.bg : COLORS.muted,
                  opacity: interpolate(pillS, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(pillS, [0, 1], [10, 0])}px)`,
                }}
              >
                {pill.label}
              </div>
            );
          })}
        </div>

        {/* Server grid 2x3 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 12,
          }}
        >
          {SERVERS.map((server, i) => {
            const cardS = spring({
              frame: frame - 20 - i * 8,
              fps,
              config: { damping: 15, stiffness: 180 },
            });
            const scale = interpolate(cardS, [0, 1], [0.8, 1]);
            const opacity = interpolate(cardS, [0, 1], [0, 1]);

            return (
              <div
                key={i}
                style={{
                  backgroundColor: COLORS.bg,
                  borderRadius: 12,
                  border: `1px solid ${COLORS.border}`,
                  padding: 16,
                  opacity,
                  transform: `scale(${scale})`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {/* Icon + Name */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: 24 }}>{server.icon}</span>
                  <span
                    style={{
                      fontFamily: FONTS.ui,
                      fontSize: 15,
                      fontWeight: 600,
                      color: COLORS.white,
                    }}
                  >
                    {server.name}
                  </span>
                </div>

                {/* Auth badge */}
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
                      backgroundColor: server.authColor,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONTS.ui,
                      fontSize: 11,
                      color: COLORS.dim,
                    }}
                  >
                    {server.auth}
                  </span>
                </div>

                {/* Install button */}
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    backgroundColor: server.installed
                      ? `${COLORS.green}20`
                      : COLORS.border,
                    fontFamily: FONTS.ui,
                    fontSize: 12,
                    fontWeight: 600,
                    color: server.installed ? COLORS.green : COLORS.white,
                    textAlign: 'center',
                    marginTop: 'auto',
                  }}
                >
                  {server.installed ? '✓ Installed' : 'Install'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
