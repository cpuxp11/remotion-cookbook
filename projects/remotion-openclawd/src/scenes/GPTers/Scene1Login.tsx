import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  staticFile,
} from 'remotion';
import { AppWindow } from '../../AppWindow';

const C = {
  bg: '#0c0a09',
  surface: '#1c1917',
  border: '#292524',
  orange: '#e84e0f',
  white: '#fafaf9',
  muted: '#a8a29e',
  dim: '#78716c',
  green: '#4ade80',
  blue: '#60a5fa',
};

const F = {
  ui: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"SF Mono", "Fira Code", Consolas, monospace',
  brand: 'Georgia, "Times New Roman", serif',
};

const ASCII_ART = `██████╗ ██████╗ ████████╗███████╗██████╗ ███████╗
██╔════╝ ██╔══██╗╚══██╔══╝██╔════╝██╔══██╗██╔════╝
██║  ███╗██████╔╝   ██║   █████╗  ██████╔╝███████╗
██║   ██║██╔═══╝    ██║   ██╔══╝  ██╔══██╗╚════██║
╚██████╔╝██║        ██║   ███████╗██║  ██║███████║
 ╚═════╝ ╚═╝        ╚═╝   ╚══════╝╚═╝  ╚═╝╚══════╝`;

const COMMAND = 'gpters.org';

const SERVER_LINES = [
  { text: '✓ 회원 수: 12,000+ 명 로드 완료', color: C.green },
  { text: '✓ 강의 수: 80+ 개 로드 완료', color: C.green },
  { text: '✓ AI 도구 실습 환경 연결됨', color: C.green },
  { text: '✓ 커뮤니티 게시글 24,000+ 개', color: C.green },
  { text: '→ 대한민국 1위 AI 실전 커뮤니티 입장 중', color: C.orange },
];

export const Scene1Login: React.FC = () => {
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
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Server lines appear progressively
  const serverStart = asciiStart + 15;
  const cursorBlink = Math.floor(frame / 15) % 2 === 0;

  // Logo appears at the end
  const logoDelay = serverStart + SERVER_LINES.length * 4 + 5;
  const logoScale = spring({
    frame: Math.max(0, frame - logoDelay),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: C.bg,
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
              fontFamily: F.mono,
              fontSize: 13,
              lineHeight: 1.6,
              color: C.white,
              height: '100%',
              overflow: 'hidden',
            }}
          >
            {/* Command line */}
            <div>
              <span style={{ color: C.green }}>$ </span>
              <span style={{ color: C.white }}>{commandText}</span>
              {!commandDone && (
                <span
                  style={{
                    color: C.orange,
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
                  color: C.orange,
                  fontSize: 8,
                  lineHeight: 1.1,
                  margin: '8px 0',
                  opacity: asciiOpacity,
                  fontFamily: F.mono,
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
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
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

            {/* GP Logo at the end */}
            {frame >= logoDelay && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginTop: 16,
                }}
              >
                <img
                  src={staticFile('지피터스.png')}
                  alt="GPTers"
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    transform: `scale(${logoScale})`,
                    objectFit: 'cover',
                  }}
                />
              </div>
            )}
          </div>
        </AppWindow>
      </div>
    </div>
  );
};
