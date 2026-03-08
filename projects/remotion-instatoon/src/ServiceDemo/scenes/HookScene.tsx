import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Icon entrance [0-20f]
  const iconEnter = spring({ frame, fps, config: SPR.bouncy });
  const iconScale = interpolate(iconEnter, [0, 1], [0.3, 1.0]);
  const iconBaseY = interpolate(iconEnter, [0, 1], [830, 780]);
  const iconFloat = Math.sin(frame * 0.3) * 4;
  const iconY = iconBaseY + iconFloat;

  // Text slide-ins: x from -200 → 0, each with stagger
  const line1Enter = spring({ frame: Math.max(0, frame - 20), fps, config: SPR.snappy });
  const line2Enter = spring({ frame: Math.max(0, frame - 30), fps, config: SPR.snappy });
  const line3Enter = spring({ frame: Math.max(0, frame - 40), fps, config: SPR.snappy });

  const line1X = interpolate(line1Enter, [0, 1], [-200, 0]);
  const line2X = interpolate(line2Enter, [0, 1], [-200, 0]);
  const line3X = interpolate(line3Enter, [0, 1], [-200, 0]);

  const line1Opacity = interpolate(line1Enter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
  const line2Opacity = interpolate(line2Enter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
  const line3Opacity = interpolate(line3Enter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });

  // Sub text fade [65-90f]
  const subOpacity = interpolate(frame, [65, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.darkBg,
        overflow: 'hidden',
      }}
    >
      {/* Icon */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: iconY,
          transform: `translateX(-50%) scale(${iconScale})`,
          fontSize: 120,
          lineHeight: 1,
          textAlign: 'center',
        }}
      >
        💻🌙
      </div>

      {/* Line 1: 사장님, */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 940,
          textAlign: 'center',
          opacity: line1Opacity,
          transform: `translateX(${line1X}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.display,
            fontSize: 72,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
          }}
        >
          사장님,
        </span>
      </div>

      {/* Line 2: 오늘도 엑셀 붙잡고 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1030,
          textAlign: 'center',
          opacity: line2Opacity,
          transform: `translateX(${line2X}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.display,
            fontSize: 72,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
          }}
        >
          오늘도 엑셀 붙잡고
        </span>
      </div>

      {/* Line 3: 야근하셨나요? — yellow glow */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1120,
          textAlign: 'center',
          opacity: line3Opacity,
          transform: `translateX(${line3X}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.display,
            fontSize: 72,
            fontWeight: 800,
            color: COLOR.yellow,
            letterSpacing: '-0.01em',
            textShadow: `0 0 20px ${COLOR.yellow}88, 0 0 40px ${COLOR.yellow}44`,
          }}
        >
          야근하셨나요?
        </span>
      </div>

      {/* Sub text [65-90f] */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1380,
          textAlign: 'center',
          opacity: subOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 32,
            fontWeight: 500,
            color: COLOR.textSub,
            lineHeight: 1.5,
          }}
        >
          지금 이 시간에도 데이터와 싸우고 계신 사장님께
        </span>
      </div>
    </AbsoluteFill>
  );
};
