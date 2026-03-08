import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLORS, FONTS } from '../constants';
import { AppWindow } from '../AppWindow';

const SIDEBAR_ITEMS = [
  { label: 'MCP Integration', active: true },
  { label: 'Code Review', active: false },
  { label: 'Debug Session', active: false },
  { label: 'API Design', active: false },
  { label: 'New Feature', active: false },
];

const ASSISTANT_TEXT = `I've analyzed your API code and found several security concerns:

🔴 Critical: Missing rate limiting on /auth endpoint
🟡 Warning: Potential SQL injection in getUserById()
🟢 Fixed: Added input validation middleware

Creating PR with fixes...`;

const PROGRESS_STEPS = [
  { label: 'Reading files', done: true },
  { label: 'Security analysis', done: true },
  { label: 'Applying fixes', done: false, spinning: true },
  { label: 'Creating PR', done: false, spinning: false },
];

const TOOL_CALLS = [
  { name: 'filesystem.read', done: true },
  { name: 'bash.exec', done: true },
  { name: 'github.create_pr', done: false },
];

export const Scene3Chat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Streaming text character count
  const streamStart = 30;
  const charCount = Math.max(
    0,
    Math.floor((frame - streamStart) * 3)
  );
  const visibleText = ASSISTANT_TEXT.slice(
    0,
    Math.min(charCount, ASSISTANT_TEXT.length)
  );

  const sidebarSpring = (delay: number) =>
    spring({
      frame: frame - delay,
      fps,
      config: { damping: 20, stiffness: 200 },
    });

  return (
    <AppWindow title="OpenClawd — Chat">
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Left sidebar */}
        <div
          style={{
            width: '20%',
            backgroundColor: COLORS.surface,
            borderRight: `1px solid ${COLORS.border}`,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.ui,
              fontSize: 11,
              fontWeight: 700,
              color: COLORS.amber,
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              marginBottom: 12,
            }}
          >
            Chats
          </div>
          {SIDEBAR_ITEMS.map((item, i) => {
            const s = sidebarSpring(i * 5);
            return (
              <div
                key={i}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  backgroundColor: item.active
                    ? `${COLORS.amber}18`
                    : 'transparent',
                  fontFamily: FONTS.ui,
                  fontSize: 13,
                  color: item.active ? COLORS.amber : COLORS.muted,
                  fontWeight: item.active ? 600 : 400,
                  opacity: interpolate(s, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(s, [0, 1], [-20, 0])}px)`,
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Center chat */}
        <div
          style={{
            width: '55%',
            backgroundColor: COLORS.bg,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            overflow: 'hidden',
          }}
        >
          {/* User message */}
          <div
            style={{
              alignSelf: 'flex-end',
              maxWidth: '80%',
              opacity: interpolate(frame, [5, 15], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              transform: `translateY(${interpolate(frame, [5, 15], [10, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: COLORS.border,
                borderRadius: 16,
                borderBottomRightRadius: 4,
                padding: '12px 18px',
                fontFamily: FONTS.ui,
                fontSize: 14,
                color: COLORS.white,
                lineHeight: 1.5,
              }}
            >
              Review my API code for security issues
            </div>
          </div>

          {/* Assistant message */}
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '85%',
              display: 'flex',
              gap: 12,
              opacity: interpolate(frame, [streamStart - 5, streamStart], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                backgroundColor: COLORS.amber,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontFamily: FONTS.ui,
                fontSize: 12,
                fontWeight: 700,
                color: COLORS.bg,
                flexShrink: 0,
              }}
            >
              OC
            </div>
            <div
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 16,
                borderBottomLeftRadius: 4,
                padding: '12px 18px',
                fontFamily: FONTS.ui,
                fontSize: 13,
                color: COLORS.white,
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
              }}
            >
              {visibleText}
              {charCount < ASSISTANT_TEXT.length && (
                <span
                  style={{
                    color: COLORS.amber,
                    opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0.3,
                  }}
                >
                  ▊
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div
          style={{
            width: '25%',
            backgroundColor: COLORS.surface,
            borderLeft: `1px solid ${COLORS.border}`,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {/* Progress section */}
          <div>
            <div
              style={{
                fontFamily: FONTS.ui,
                fontSize: 11,
                fontWeight: 700,
                color: COLORS.amber,
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                marginBottom: 12,
              }}
            >
              Progress
            </div>
            {PROGRESS_STEPS.map((step, i) => {
              const stepFrame = 20 + i * 25;
              const visible = frame >= stepFrame;
              const stepOpacity = interpolate(
                frame,
                [stepFrame, stepFrame + 10],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              const icon = step.done
                ? '✅'
                : step.spinning
                  ? '⟳'
                  : '○';
              const iconColor = step.done
                ? COLORS.green
                : step.spinning
                  ? COLORS.amber
                  : COLORS.dim;

              return (
                visible && (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 8,
                      opacity: stepOpacity,
                      fontFamily: FONTS.ui,
                      fontSize: 12,
                    }}
                  >
                    <span
                      style={{
                        color: iconColor,
                        transform: step.spinning
                          ? `rotate(${frame * 8}deg)`
                          : undefined,
                        display: 'inline-block',
                        width: 18,
                        textAlign: 'center',
                      }}
                    >
                      {icon}
                    </span>
                    <span
                      style={{
                        color: step.done ? COLORS.white : COLORS.muted,
                      }}
                    >
                      {step.label}
                    </span>
                  </div>
                )
              );
            })}
          </div>

          {/* Tool Calls section */}
          <div>
            <div
              style={{
                fontFamily: FONTS.ui,
                fontSize: 11,
                fontWeight: 700,
                color: COLORS.amber,
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                marginBottom: 12,
              }}
            >
              Tool Calls
            </div>
            {TOOL_CALLS.map((tool, i) => {
              const toolFrame = 50 + i * 20;
              const toolOpacity = interpolate(
                frame,
                [toolFrame, toolFrame + 10],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              return (
                frame >= toolFrame && (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 6,
                      opacity: toolOpacity,
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      color: COLORS.muted,
                    }}
                  >
                    <span
                      style={{
                        color: tool.done ? COLORS.green : COLORS.amber,
                        transform:
                          !tool.done
                            ? `rotate(${frame * 8}deg)`
                            : undefined,
                        display: 'inline-block',
                        width: 14,
                        textAlign: 'center',
                      }}
                    >
                      {tool.done ? '✓' : '⟳'}
                    </span>
                    {tool.name}
                  </div>
                )
              );
            })}
          </div>
        </div>
      </div>
    </AppWindow>
  );
};
