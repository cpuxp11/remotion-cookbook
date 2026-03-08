import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';
import { JIPHYEON_SCHOLARS } from '../data';

const STAGGER = 10;

export const KineticCloseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title: "집현전" — slam
  const titleEnter = spring({ frame: frame - 5, fps, config: SPR.slam });
  const titleScale = interpolate(titleEnter, [0, 1], [2.2, 1]);

  // Subtitle fade
  const subAlpha = interpolate(frame, [18, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Decorative gold line
  const lineWidth = interpolate(frame, [24, 46], [0, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hunminjeongeum quote
  const quoteEnter = spring({
    frame: frame - (48 + JIPHYEON_SCHOLARS.length * STAGGER + 12),
    fps,
    config: SPR.smooth,
  });
  const quoteY = interpolate(quoteEnter, [0, 1], [20, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bgDark }}>
      {/* Atmospheric blue/gold gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 38%, ${COLOR.accent}10 0%, transparent 55%),
                       radial-gradient(ellipse at 50% 80%, ${COLOR.gold}08 0%, transparent 50%)`,
        }}
      />

      {/* Top accent bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: `linear-gradient(90deg, ${COLOR.accent}, ${COLOR.gold}, ${COLOR.accent})`,
        }}
      />

      {/* Title: 집현전 */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: titleEnter,
          transform: `scale(${titleScale})`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.display,
            fontSize: 128,
            color: COLOR.accent,
            textShadow: `0 0 50px ${COLOR.accent}60, 0 0 100px ${COLOR.accent}20`,
            letterSpacing: '0.08em',
          }}
        >
          집현전
        </span>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: 'absolute',
          top: 468,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: subAlpha,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            color: COLOR.textSub,
            fontWeight: 500,
          }}
        >
          학문으로 세상을 바꾼 학자들
        </span>
      </div>

      {/* Decorative line */}
      <div
        style={{
          position: 'absolute',
          top: 538,
          left: (1080 - lineWidth) / 2,
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLOR.gold}70, transparent)`,
        }}
      />

      {/* Jiphyeon scholars — appearing one by one */}
      <div
        style={{
          position: 'absolute',
          top: 592,
          left: 80,
          right: 80,
        }}
      >
        {JIPHYEON_SCHOLARS.map((scholar, i) => {
          const nameEnter = spring({
            frame: frame - (38 + i * STAGGER),
            fps,
            config: SPR.snappy,
          });
          const nameX = interpolate(nameEnter, [0, 1], [28, 0]);

          return (
            <div
              key={scholar.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
                marginBottom: 30,
                opacity: nameEnter,
                transform: `translateX(${nameX}px)`,
              }}
            >
              {/* Diamond bullet */}
              <div
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: COLOR.gold,
                  transform: 'rotate(45deg)',
                  flexShrink: 0,
                  opacity: 0.85,
                }}
              />
              <span
                style={{
                  fontFamily: FONT.display,
                  fontSize: 48,
                  color: COLOR.text,
                  minWidth: 160,
                  textAlign: 'left',
                }}
              >
                {scholar.name}
              </span>
              <span
                style={{
                  fontFamily: FONT.body,
                  fontSize: 32,
                  color: COLOR.textMuted,
                  fontWeight: 500,
                }}
              >
                {scholar.role}
              </span>
            </div>
          );
        })}
      </div>

      {/* Hunminjeongeum quote */}
      <div
        style={{
          position: 'absolute',
          bottom: 300,
          left: 80,
          right: 80,
          textAlign: 'center',
          opacity: quoteEnter,
          transform: `translateY(${quoteY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            color: COLOR.gold,
            fontWeight: 700,
            lineHeight: 1.6,
          }}
        >
          "나랏말싸미 듕귁에 달아
          <br />
          <span style={{ fontSize: 36, color: COLOR.textSub, fontWeight: 500 }}>
            — 훈민정음 서문, 1446년
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
