import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, TYPE, SPRING, LAYOUT } from '../theme';
import { DATA } from '../data';
import { TerminalWindow } from '../components/TerminalWindow';
import { PillBadge } from '../components/PillBadge';

export const TerminalPromptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Heading entrance
  const headingEnter = spring({ frame, fps, config: SPRING.snappy });
  const headingOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Terminal enters slightly after heading
  const terminalDelay = 15;

  // CTA button appears near end
  const ctaDelay = 160;
  const ctaEnter = spring({ frame: Math.max(0, frame - ctaDelay), fps, config: SPRING.bouncy });
  const ctaOpacity = interpolate(frame, [ctaDelay, ctaDelay + 15], [0, 1], { extrapolateRight: 'clamp' });

  // Breathing glow on CTA
  const glowPulse = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.4, 1.0, 0.4],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: LAYOUT.safeTop,
        paddingBottom: LAYOUT.safeBottom,
        paddingLeft: LAYOUT.padding,
        paddingRight: LAYOUT.padding,
        gap: 48,
      }}
    >
      {/* Heading */}
      <div
        style={{
          opacity: headingOpacity,
          transform: `translateY(${(1 - headingEnter) * -24}px)`,
          alignSelf: 'flex-start',
          width: '100%',
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: TYPE.title.fontSize,
            fontWeight: 900,
            color: COLOR.text,
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
          }}
        >
          AI 프롬프트
          <span
            style={{
              color: COLOR.accent,
              fontStyle: 'italic',
              marginLeft: 16,
              textShadow: `0 0 20px ${COLOR.accentGlow}`,
            }}
          >
            공개
          </span>
        </div>
        <div
          style={{
            marginTop: 12,
            width: 60,
            height: 4,
            backgroundColor: COLOR.accent,
            borderRadius: 2,
            boxShadow: `0 0 10px ${COLOR.accentGlow}`,
          }}
        />
      </div>

      {/* Terminal window */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <TerminalWindow
          title={DATA.terminal.title}
          lines={DATA.terminal.promptLines}
          highlightWords={DATA.terminal.highlightWords}
          delay={terminalDelay}
        />
      </div>

      {/* CTA pill button */}
      <div
        style={{
          opacity: ctaOpacity,
          transform: `scale(${ctaEnter})`,
        }}
      >
        <div
          style={{
            backgroundColor: COLOR.accent,
            borderRadius: 999,
            paddingTop: 22,
            paddingBottom: 22,
            paddingLeft: 52,
            paddingRight: 52,
            boxShadow: `
              0 8px 32px ${COLOR.accentGlow},
              0 0 60px rgba(107,175,141,${0.25 * glowPulse})
            `,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONT.body,
              fontSize: TYPE.subtitle.fontSize,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            {DATA.terminal.ctaLabel}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
