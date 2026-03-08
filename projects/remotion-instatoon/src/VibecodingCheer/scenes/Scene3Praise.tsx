import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { COLOR, FONT, SPR, LAYOUT } from '../theme';

/**
 * Scene 3: Praise — "바이브코딩으로 / 세상을 바꿔"
 * Duration: 120 frames (4s)
 * Layout: Word-by-word slam reveal, gold + accent color switch
 */

interface WordProps {
  text: string;
  startFrame: number;
  fontSize: number;
  color: string;
  glow?: string;
}

const SlamWord: React.FC<WordProps> = ({ text, startFrame, fontSize, color, glow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = Math.max(0, frame - startFrame);

  const s = spring({ frame: rel, fps, config: SPR.slam });
  const scale = interpolate(s, [0, 1], [3.5, 1]);
  const opacity = interpolate(rel, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  if (frame < startFrame) return null;

  return (
    <div
      style={{
        fontFamily: FONT.display,
        fontSize,
        fontWeight: 900,
        color,
        lineHeight: 1.05,
        letterSpacing: '-0.02em',
        transform: `scale(${scale})`,
        transformOrigin: 'left center',
        opacity,
        textShadow: glow ? `0 0 60px ${glow}, 0 0 120px ${glow}` : undefined,
      }}
    >
      {text}
    </div>
  );
};

export const Scene3Praise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background warm orange radial
  const bgOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Decorative bracket lines
  const bracketH = interpolate(
    spring({ frame: Math.max(0, frame - 10), fps, config: SPR.smooth }),
    [0, 1],
    [0, 280]
  );

  // Bottom CTA
  const ctaOpacity = interpolate(frame, [82, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaY = interpolate(
    spring({ frame: Math.max(0, frame - 82), fps, config: SPR.snappy }),
    [0, 1],
    [50, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>

      {/* Orange ambient glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 900px 800px at 50% 50%, ${COLOR.accentGlow} 0%, transparent 68%)`,
          opacity: bgOpacity * 0.8,
        }}
      />

      {/* Noise */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise3">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise3)" />
      </svg>

      {/* Left accent bracket */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          top: '50%',
          marginTop: -140,
          width: 8,
          height: bracketH,
          background: `linear-gradient(180deg, transparent, ${COLOR.accent}, ${COLOR.highlight}, transparent)`,
          borderRadius: 4,
        }}
      />

      {/* Text block */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 20,
        }}
      >
        <SlamWord
          text="바이브코딩으로"
          startFrame={8}
          fontSize={84}
          color={COLOR.text}
        />

        <SlamWord
          text="세상을"
          startFrame={26}
          fontSize={120}
          color={COLOR.accent}
          glow={COLOR.accentGlow}
        />

        <SlamWord
          text="바꿔"
          startFrame={44}
          fontSize={180}
          color={COLOR.gold}
          glow="rgba(255,212,59,0.3)"
        />

        {/* Exclamation sparks */}
        {frame >= 52 && (
          <div
            style={{
              display: 'flex',
              gap: 16,
              opacity: interpolate(frame, [52, 64], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `scale(${interpolate(
                spring({ frame: Math.max(0, frame - 52), fps, config: SPR.bouncy }),
                [0, 1], [0.3, 1]
              )})`,
              transformOrigin: 'left center',
            }}
          >
            {['✦', '✦', '✦'].map((s, i) => (
              <span
                key={i}
                style={{
                  fontSize: 48,
                  color: i === 1 ? COLOR.highlight : COLOR.accent,
                  opacity: 0.8,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          position: 'absolute',
          bottom: LAYOUT.sourceBottom + 40,
          left: LAYOUT.padding,
          right: LAYOUT.padding,
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 40,
            fontWeight: 600,
            color: COLOR.textSub,
            letterSpacing: '0.02em',
          }}
        >
          코드 한 줄이 세상을 바꾼다
        </span>
      </div>

    </AbsoluteFill>
  );
};
