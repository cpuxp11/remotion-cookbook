import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { AppWindow } from '../AppWindow';

const PROVIDERS = [
  { label: 'Claude Code', color: COLORS.amber, selected: true },
  { label: 'OpenCode', color: COLORS.green, selected: false },
  { label: 'OpenAI', color: COLORS.blue, selected: false },
  { label: 'Gemini', color: COLORS.blue, selected: false },
  { label: 'DeepSeek', color: COLORS.purple, selected: false },
  { label: 'Llama 4', color: '#f97316', selected: false },
  { label: 'MiniMax', color: COLORS.white, selected: false },
  { label: 'Ollama', color: COLORS.green, selected: false },
];

const MODELS = [
  { name: 'Opus 4.6', desc: 'Most capable', color: COLORS.amber, selected: true },
  { name: 'Sonnet 4.5', desc: 'Balanced', color: COLORS.amber, selected: false },
  { name: 'Haiku 4.5', desc: 'Fast', color: COLORS.amber, selected: false },
  { name: 'GPT-5.3 Codex', desc: 'OpenAI', color: COLORS.blue, selected: false },
  { name: 'Gemini 3 Ultra', desc: 'Google', color: COLORS.blue, selected: false },
  { name: 'Llama 4 Scout', desc: 'Meta', color: '#f97316', selected: false },
  { name: 'DeepSeek R2', desc: 'Open', color: COLORS.purple, selected: false },
];

export const Scene4Provider: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const makeSpring = (delay: number) =>
    spring({
      frame: frame - delay,
      fps,
      config: { damping: 20, stiffness: 200 },
    });

  const taglineOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AppWindow title="OpenClawd — Settings">
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: COLORS.bg,
          display: 'flex',
          flexDirection: 'column',
          padding: 24,
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', gap: 20, flex: 1 }}>
          {/* Left panel: providers */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.surface,
              borderRadius: 12,
              border: `1px solid ${COLORS.border}`,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.ui,
                fontSize: 16,
                fontWeight: 600,
                color: COLORS.white,
                marginBottom: 12,
              }}
            >
              Select Provider
            </div>
            {PROVIDERS.map((p, i) => {
              const s = makeSpring(i * 8);
              const opacity = interpolate(s, [0, 1], [0, 1]);
              const x = interpolate(s, [0, 1], [-30, 0]);
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 12px',
                    borderRadius: 8,
                    backgroundColor: p.selected
                      ? `${COLORS.amber}18`
                      : 'transparent',
                    opacity,
                    transform: `translateX(${x}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: p.color,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONTS.ui,
                      fontSize: 14,
                      color: p.selected ? COLORS.amber : COLORS.white,
                      fontWeight: p.selected ? 600 : 400,
                      flex: 1,
                    }}
                  >
                    {p.label}
                  </span>
                  {p.selected && (
                    <span style={{ color: COLORS.amber, fontSize: 14 }}>
                      ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right panel: models */}
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.surface,
              borderRadius: 12,
              border: `1px solid ${COLORS.border}`,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.ui,
                fontSize: 16,
                fontWeight: 600,
                color: COLORS.white,
                marginBottom: 12,
              }}
            >
              Select Model
            </div>
            {MODELS.map((m, i) => {
              const s = makeSpring(i * 8 + 10);
              const opacity = interpolate(s, [0, 1], [0, 1]);
              const x = interpolate(s, [0, 1], [30, 0]);
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 12px',
                    borderRadius: 8,
                    backgroundColor: m.selected
                      ? `${COLORS.amber}18`
                      : 'transparent',
                    opacity,
                    transform: `translateX(${x}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: m.color,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <span
                      style={{
                        fontFamily: FONTS.ui,
                        fontSize: 14,
                        color: m.selected ? COLORS.amber : COLORS.white,
                        fontWeight: m.selected ? 600 : 400,
                      }}
                    >
                      {m.name}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.ui,
                        fontSize: 12,
                        color: COLORS.dim,
                        marginLeft: 8,
                      }}
                    >
                      — {m.desc}
                    </span>
                  </div>
                  {m.selected && (
                    <span style={{ color: COLORS.amber, fontSize: 14 }}>
                      ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          style={{
            textAlign: 'center',
            fontFamily: FONTS.ui,
            fontSize: 14,
            color: COLORS.muted,
            opacity: taglineOpacity,
            paddingBottom: 8,
          }}
        >
          Claude Code + OpenCode SDK — 20+ providers · Open Source models
        </div>
      </div>
    </AppWindow>
  );
};
