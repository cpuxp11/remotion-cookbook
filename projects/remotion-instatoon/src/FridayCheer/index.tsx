import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/BlackHanSans';
import { COLOR, SPR } from './theme';

const { fontFamily } = loadFont();

/* ── Line 1: "금요일 오후까지" ── */
const Line1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: SPR.slam, durationInFrames: 20 });
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        fontSize: 88,
        fontFamily,
        color: COLOR.highlight,
        textAlign: 'center',
        transform: `scale(${scale})`,
        opacity,
        textShadow: `0 0 40px ${COLOR.highlightGlow}, 0 0 80px ${COLOR.highlightGlow}`,
      }}
    >
      금요일 오후까지
    </div>
  );
};

/* ── Line 2: "남아계신 여러분!" ── */
const Line2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: SPR.bouncy, durationInFrames: 25 });
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        fontSize: 96,
        fontFamily,
        color: COLOR.text,
        textAlign: 'center',
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      남아계신 여러분!
    </div>
  );
};

/* ── Line 3: "정말 대단합니다" ── */
const Line3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: SPR.elastic, durationInFrames: 25 });
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        fontSize: 108,
        fontFamily,
        color: COLOR.accent,
        textAlign: 'center',
        transform: `scale(${scale})`,
        opacity,
        textShadow: `0 0 50px ${COLOR.accentGlow}, 0 0 100px ${COLOR.accentGlow}`,
      }}
    >
      정말 대단합니다
    </div>
  );
};

/* ── Line 4: "여러분이 최고예요! 🏆" ── */
const Line4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: SPR.bouncy, durationInFrames: 30 });
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const rotate = interpolate(
    spring({ frame, fps, config: { damping: 10, stiffness: 150 }, durationInFrames: 30 }),
    [0, 1],
    [-5, 0]
  );

  return (
    <div
      style={{
        fontSize: 120,
        fontFamily,
        color: COLOR.gold,
        textAlign: 'center',
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        opacity,
        textShadow: `0 0 60px ${COLOR.goldGlow}, 0 0 120px ${COLOR.goldGlow}`,
      }}
    >
      여러분이 최고예요!
    </div>
  );
};

/* ── Particle burst background ── */
const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const speed = 3 + (i % 5) * 1.5;
    const size = 6 + (i % 3) * 4;
    const delay = (i % 4) * 5;
    const f = Math.max(0, frame - 60 - delay);
    const dist = f * speed;
    const opacity = interpolate(f, [0, 5, 40], [0, 0.8, 0], { extrapolateRight: 'clamp' });
    const colors = [COLOR.accent, COLOR.highlight, COLOR.gold];
    const color = colors[i % 3];

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: 540 + Math.cos(angle) * dist,
          top: 960 + Math.sin(angle) * dist,
          width: size,
          height: size,
          borderRadius: '50%',
          backgroundColor: color,
          opacity,
          boxShadow: `0 0 ${size * 2}px ${color}`,
        }}
      />
    );
  });

  return <>{particles}</>;
};

/* ── Main Composition ── */
export const FridayCheer: React.FC = () => {
  const frame = useCurrentFrame();

  // Global fade out at the end
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Audio */}
      <Audio src={staticFile('audio/friday_cheer.mp3')} />

      {/* Particles burst at "정말 대단합니다" */}
      <Particles />

      {/* Text container */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: 30,
          opacity: fadeOut,
        }}
      >
        {/* Line 1: appears at frame 0 */}
        <Sequence from={0}>
          <Line1 />
        </Sequence>

        {/* Line 2: appears at frame 15 */}
        <Sequence from={15}>
          <Line2 />
        </Sequence>

        {/* Line 3: appears at frame 45 */}
        <Sequence from={45}>
          <Line3 />
        </Sequence>

        {/* Line 4: appears at frame 75 */}
        <Sequence from={75}>
          <Line4 />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
