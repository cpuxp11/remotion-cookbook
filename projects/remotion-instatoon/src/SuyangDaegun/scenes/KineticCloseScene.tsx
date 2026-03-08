import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';
import { SIX_MARTYRS } from '../data';

const STAGGER = 10;

export const KineticCloseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title: "사육신" - slam
  const titleEnter = spring({ frame: frame - 5, fps, config: SPR.slam });
  const titleScale = interpolate(titleEnter, [0, 1], [2, 1]);

  // Subtitle
  const subAlpha = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Decorative line
  const lineWidth = interpolate(frame, [25, 45], [0, 500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Final message
  const finalEnter = spring({
    frame: frame - (45 + SIX_MARTYRS.length * STAGGER + 10),
    fps,
    config: SPR.smooth,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bgDark }}>
      {/* Atmospheric gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 40%, ${COLOR.gold}0A 0%, transparent 60%)`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 320,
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
            fontSize: 120,
            color: COLOR.gold,
            textShadow: `0 0 40px ${COLOR.gold}30`,
            letterSpacing: '0.1em',
          }}
        >
          사육신
        </span>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: subAlpha,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            color: COLOR.textSub,
            fontWeight: 500,
          }}
        >
          죽어서도 충절을 지킨 여섯 신하
        </span>
      </div>

      {/* Decorative line */}
      <div
        style={{
          position: 'absolute',
          top: 530,
          left: (1080 - lineWidth) / 2,
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLOR.gold}60, transparent)`,
        }}
      />

      {/* Six martyrs - names appearing one by one */}
      <div
        style={{
          position: 'absolute',
          top: 580,
          left: 80,
          right: 80,
        }}
      >
        {SIX_MARTYRS.map((martyr, i) => {
          const nameEnter = spring({
            frame: frame - (40 + i * STAGGER),
            fps,
            config: SPR.snappy,
          });
          const nameX = interpolate(nameEnter, [0, 1], [30, 0]);

          return (
            <div
              key={martyr.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
                marginBottom: 28,
                opacity: nameEnter,
                transform: `translateX(${nameX}px)`,
              }}
            >
              {/* Diamond bullet */}
              <div
                style={{
                  width: 12,
                  height: 12,
                  backgroundColor: COLOR.gold,
                  transform: 'rotate(45deg)',
                  opacity: 0.8,
                }}
              />
              <span
                style={{
                  fontFamily: FONT.display,
                  fontSize: 48,
                  color: COLOR.text,
                  minWidth: 180,
                }}
              >
                {martyr.name}
              </span>
              <span
                style={{
                  fontFamily: FONT.body,
                  fontSize: 32,
                  color: COLOR.textMuted,
                  fontWeight: 500,
                }}
              >
                {martyr.role}
              </span>
            </div>
          );
        })}
      </div>

      {/* Final message */}
      <div
        style={{
          position: 'absolute',
          bottom: 350,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: finalEnter,
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            color: COLOR.gold,
            fontWeight: 700,
            lineHeight: 1.5,
          }}
        >
          "나라가 없으면 신하도 없고
          <br />
          충절이 없으면 역사도 없다"
        </div>
      </div>
    </AbsoluteFill>
  );
};
