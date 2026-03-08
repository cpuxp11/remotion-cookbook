import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { AppWindow } from '../AppWindow';

const ASCII_ART = `  ██████╗ ██████╗ ███████╗███╗   ██╗ ██████╗██╗      █████╗ ██╗    ██╗██████╗
 ██╔═══██╗██╔══██╗██╔════╝████╗  ██║██╔════╝██║     ██╔══██╗██║    ██║██╔══██╗
 ██║   ██║██████╔╝█████╗  ██╔██╗ ██║██║     ██║     ███████║██║ █╗ ██║██║  ██║
 ██║   ██║██╔═══╝ ██╔══╝  ██║╚██╗██║██║     ██║     ██╔══██║██║███╗██║██║  ██║
 ╚██████╔╝██║     ███████╗██║ ╚████║╚██████╗███████╗██║  ██║╚███╔███╔╝██████╔╝
  ╚═════╝ ╚═╝     ╚══════╝╚═╝  ╚═══╝ ╚═════╝╚══════╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═════╝ `;

const SERVER_LINES = [
  { text: 'OpenClawd v2.1.0 — Open Source AI Desktop', color: COLORS.white },
  { text: '✓ Claude Code SDK: connected', color: COLORS.green },
  { text: '✓ OpenCode SDK: connected', color: COLORS.green },
  { text: '✓ 20+ providers loaded · 80+ models available', color: COLORS.green },
  {
    text: '  Models: Opus 4.6, Sonnet 4.5, GPT-5.3 Codex, Gemini 3 Ultra...',
    color: COLORS.muted,
  },
  { text: '✓ MCP servers: 12 connected', color: COLORS.green },
  { text: '→ Opening desktop app on :3001', color: COLORS.amber },
];

const COMMAND = 'npx openclawd-cli';

export const Scene1Terminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Window entrance: slide up with 3D perspective
  const entranceSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 120 },
  });
  const rotateX = interpolate(entranceSpring, [0, 1], [20, 0]);
  const rotateY = Math.sin(frame * 0.05) * 1.5;
  const translateY = interpolate(entranceSpring, [0, 1], [100, 0]);

  // Typing the command
  const typingChars = Math.min(Math.floor(frame * 1), COMMAND.length);
  const commandText = COMMAND.slice(0, typingChars);
  const commandDone = typingChars >= COMMAND.length;

  // ASCII art appears after command is done
  const asciiStart = COMMAND.length + 5;
  const asciiOpacity = interpolate(
    frame,
    [asciiStart, asciiStart + 10],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Server lines appear progressively
  const serverStart = asciiStart + 15;
  const cursorBlink = Math.floor(frame / 15) % 2 === 0;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        perspective: 1200,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformOrigin: 'center bottom',
        }}
      >
        <AppWindow title="Terminal" bg="#0c0a09">
          <div
            style={{
              padding: 20,
              fontFamily: FONTS.mono,
              fontSize: 13,
              lineHeight: 1.6,
              color: COLORS.white,
              height: '100%',
              overflow: 'hidden',
            }}
          >
            {/* Command line */}
            <div>
              <span style={{ color: COLORS.green }}>$ </span>
              <span style={{ color: COLORS.white }}>{commandText}</span>
              {!commandDone && (
                <span
                  style={{
                    color: COLORS.amber,
                    opacity: cursorBlink ? 1 : 0,
                  }}
                >
                  █
                </span>
              )}
            </div>

            {/* ASCII Art */}
            {commandDone && (
              <pre
                style={{
                  color: COLORS.amber,
                  fontSize: 7.5,
                  lineHeight: 1.1,
                  margin: '8px 0',
                  opacity: asciiOpacity,
                  fontFamily: FONTS.mono,
                  whiteSpace: 'pre',
                }}
              >
                {ASCII_ART}
              </pre>
            )}

            {/* Server output lines */}
            {commandDone &&
              SERVER_LINES.map((line, i) => {
                const lineFrame = serverStart + i * 4;
                const lineOpacity = interpolate(
                  frame,
                  [lineFrame, lineFrame + 3],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                );
                return (
                  <div
                    key={i}
                    style={{
                      opacity: lineOpacity,
                      color: line.color,
                      fontSize: 13,
                      marginTop: i === 0 ? 8 : 2,
                    }}
                  >
                    {line.text}
                  </div>
                );
              })}
          </div>
        </AppWindow>
      </div>
    </div>
  );
};
