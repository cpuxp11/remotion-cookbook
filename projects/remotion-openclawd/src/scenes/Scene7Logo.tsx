import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { Particle } from '../components/Particle';

const PROVIDER_ICONS = [
  { label: 'Claude Code', color: COLORS.amber },
  { label: 'OpenAI', color: COLORS.blue },
  { label: 'Gemini', color: COLORS.blue },
  { label: 'DeepSeek', color: COLORS.purple },
  { label: 'Llama', color: '#f97316' },
  { label: 'MiniMax', color: COLORS.white },
  { label: 'Ollama', color: COLORS.green },
  { label: 'OpenCode', color: COLORS.green },
];

const TITLE_WORDS = [
  { text: 'Open', color: COLORS.white },
  { text: 'Source', color: COLORS.amber },
  { text: 'AI', color: COLORS.white },
  { text: 'Desktop', color: COLORS.white },
];

export const Scene7Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sub-scene phases: 0-59 burst, 60-119 text, 120-179 grid
  const phase1 = frame < 60;
  const phase2 = frame >= 60 && frame < 120;
  const phase3 = frame >= 120;

  const cx = 540;
  const cy = 350;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle grid background */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.08 }}>
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={`v${i}`}
            style={{
              position: 'absolute',
              left: i * 60,
              top: 0,
              width: 1,
              height: '100%',
              backgroundColor: COLORS.amber,
            }}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`h${i}`}
            style={{
              position: 'absolute',
              top: i * 60,
              left: 0,
              height: 1,
              width: '100%',
              backgroundColor: COLORS.amber,
            }}
          />
        ))}
      </div>

      {/* Phase 1: Intro burst */}
      {phase1 && (
        <div style={{ position: 'absolute', inset: 0 }}>
          {/* Converging lines from corners */}
          {[
            { x1: 0, y1: 0 },
            { x1: 1080, y1: 0 },
            { x1: 0, y1: 700 },
            { x1: 1080, y1: 700 },
          ].map((corner, i) => {
            const progress = interpolate(frame, [0, 40], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const lineX = interpolate(progress, [0, 1], [corner.x1, cx]);
            const lineY = interpolate(progress, [0, 1], [corner.y1, cy]);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: lineX - 1,
                  top: lineY - 1,
                  width: 3,
                  height: 3,
                  borderRadius: '50%',
                  backgroundColor: COLORS.amber,
                  boxShadow: `0 0 20px ${COLORS.amber}, 0 0 40px ${COLORS.amber}40`,
                  opacity: interpolate(frame, [0, 30, 50], [0.8, 1, 0], {
                    extrapolateRight: 'clamp',
                  }),
                }}
              />
            );
          })}

          {/* Center burst ring */}
          {frame > 30 && (
            <div
              style={{
                position: 'absolute',
                left: cx,
                top: cy,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {(() => {
                const burstS = spring({
                  frame: frame - 30,
                  fps,
                  config: { damping: 8, stiffness: 100 },
                });
                const ringSize = interpolate(burstS, [0, 1], [0, 200]);
                return (
                  <div
                    style={{
                      width: ringSize,
                      height: ringSize,
                      borderRadius: '50%',
                      border: `2px solid ${COLORS.amber}`,
                      opacity: interpolate(burstS, [0, 0.5, 1], [0, 0.8, 0.2]),
                      boxShadow: `0 0 30px ${COLORS.amber}60`,
                    }}
                  />
                );
              })()}
            </div>
          )}

          {/* Floating particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <Particle
              key={i}
              index={i}
              cx={cx}
              cy={cy}
              radius={80 + (i % 3) * 40}
              size={3 + (i % 3)}
              speed={0.04}
            />
          ))}
        </div>
      )}

      {/* Phase 2: Text reveal */}
      {phase2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 20,
          }}
        >
          {/* Introducing */}
          <div
            style={{
              fontFamily: FONTS.ui,
              fontSize: 14,
              color: COLORS.amber,
              letterSpacing: 4,
              textTransform: 'uppercase',
              fontWeight: 600,
              opacity: interpolate(frame - 60, [0, 15], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            ✦ Introducing ✦
          </div>

          {/* Title words */}
          <div style={{ display: 'flex', gap: 14 }}>
            {TITLE_WORDS.map((word, i) => {
              const wordDelay = 10 + i * 8;
              const wordOpacity = interpolate(
                frame - 60,
                [wordDelay, wordDelay + 8],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              const wordY = interpolate(
                frame - 60,
                [wordDelay, wordDelay + 8],
                [15, 0],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              return (
                <span
                  key={i}
                  style={{
                    fontFamily: FONTS.ui,
                    fontSize: 44,
                    fontWeight: 700,
                    color: word.color,
                    opacity: wordOpacity,
                    transform: `translateY(${wordY}px)`,
                    display: 'inline-block',
                  }}
                >
                  {word.text}
                </span>
              );
            })}
          </div>

          {/* Model list */}
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              color: COLORS.dim,
              opacity: interpolate(frame - 60, [40, 55], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            Opus 4.6 · GPT-5.3 · Gemini 3 · Llama 4 · DeepSeek R2
          </div>
        </div>
      )}

      {/* Phase 3: Provider grid */}
      {phase3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 24,
          }}
        >
          {/* 2 rows of 4 icons */}
          {[0, 1].map((row) => (
            <div key={row} style={{ display: 'flex', gap: 32 }}>
              {PROVIDER_ICONS.slice(row * 4, row * 4 + 4).map(
                (provider, i) => {
                  const idx = row * 4 + i;
                  const iconS = spring({
                    frame: frame - 120 - idx * 6,
                    fps,
                    config: { damping: 12, stiffness: 180 },
                  });
                  const scale = interpolate(iconS, [0, 1], [0, 1]);
                  return (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 8,
                        transform: `scale(${scale})`,
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          backgroundColor: `${provider.color}25`,
                          border: `2px solid ${provider.color}50`,
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            backgroundColor: provider.color,
                            boxShadow: `0 0 8px ${provider.color}`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: FONTS.ui,
                          fontSize: 12,
                          color: COLORS.white,
                          fontWeight: 500,
                        }}
                      >
                        {provider.label}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          ))}

          {/* Bottom tagline */}
          <div
            style={{
              fontFamily: FONTS.ui,
              fontSize: 13,
              color: COLORS.muted,
              marginTop: 16,
              opacity: interpolate(frame - 120, [30, 50], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            Claude Code + OpenCode SDK · 80+ models | Desktop · Messaging · API
          </div>
        </div>
      )}
    </div>
  );
};
