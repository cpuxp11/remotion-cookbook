import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';
import { PillLabel } from '../components/PillLabel';

type CardData = {
  emoji: string;
  title: string;
  desc: string;
  x: number;
  y: number;
  rotation: number;
  appearFrame: number;
};

const CARDS: CardData[] = [
  { emoji: '🛵', title: '배달앱', desc: '주문 342건 → 직접 계산', x: 80,  y: 480, rotation: -8, appearFrame: 15 },
  { emoji: '📊', title: '엑셀',  desc: '47개 시트, 수작업 집계',  x: 390, y: 640, rotation: 5,  appearFrame: 25 },
  { emoji: '🏛️', title: '홈택스', desc: '세금계산서 수동 대사',   x: 700, y: 480, rotation: -3, appearFrame: 35 },
];

const ScatterCard: React.FC<CardData & { frame: number; fps: number }> = ({
  emoji, title, desc, x, y, rotation, appearFrame, frame, fps,
}) => {
  const localFrame = Math.max(0, frame - appearFrame);
  const enter = spring({ frame: localFrame, fps, config: SPR.bouncy });
  const opacity = interpolate(enter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(enter, [0, 1], [0.5, 1]);
  // Continuous micro-wobble
  const wobble = Math.sin(frame * 0.08 + x) * 1.2;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 260,
        height: 300,
        borderRadius: 20,
        backgroundColor: COLOR.surface,
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        padding: '28px 24px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        opacity,
        transform: `scale(${scale}) rotate(${rotation + wobble}deg)`,
        transformOrigin: 'center center',
      }}
    >
      <div style={{ fontSize: 52 }}>{emoji}</div>
      <div style={{ fontFamily: FONT.display, fontSize: 30, fontWeight: 700, color: COLOR.text }}>{title}</div>
      <div style={{ fontFamily: FONT.body, fontSize: 26, fontWeight: 500, color: COLOR.textSub, lineHeight: 1.4 }}>{desc}</div>
    </div>
  );
};

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title [10-25f]
  const titleEnter = spring({ frame: Math.max(0, frame - 10), fps, config: SPR.snappy });
  const titleOpacity = interpolate(titleEnter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(titleEnter, [0, 1], [170, 200]);

  // Dashed connector lines [50-70f]
  const lineProgress = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pill labels [65-85f], staggered 7f
  // Bottom text [75-90f]
  const bottomOpacity = interpolate(frame, [75, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Title */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: titleY,
          textAlign: 'center',
          opacity: titleOpacity,
        }}
      >
        <span style={{ fontFamily: FONT.display, fontSize: 40, fontWeight: 700, color: COLOR.textSub }}>
          지금 사장님의 하루
        </span>
      </div>

      {/* Cards */}
      {CARDS.map((card) => (
        <ScatterCard key={card.title} {...card} frame={frame} fps={fps} />
      ))}

      {/* Connector SVG */}
      <svg
        style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, pointerEvents: 'none' }}
        viewBox="0 0 1080 1920"
      >
        {/* Line from card1 center to card2 center */}
        <line
          x1={210} y1={630}
          x2={520} y2={790}
          stroke={COLOR.error}
          strokeWidth={3}
          strokeDasharray="12 8"
          strokeDashoffset={interpolate(lineProgress, [0, 1], [100, 0])}
          opacity={lineProgress}
        />
        {/* Line from card2 center to card3 center */}
        <line
          x1={520} y1={790}
          x2={830} y2={630}
          stroke={COLOR.error}
          strokeWidth={3}
          strokeDasharray="12 8"
          strokeDashoffset={interpolate(lineProgress, [0, 1], [100, 0])}
          opacity={lineProgress}
        />
      </svg>

      {/* Pill Labels */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1040,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          alignItems: 'flex-start',
        }}
      >
        <PillLabel text="흩어진 데이터" bgColor={COLOR.error}   appearFrame={65} />
        <PillLabel text="느린 실행"      bgColor={COLOR.warning} appearFrame={72} textColor="#1D1D1F" />
        <PillLabel text="놓치는 타이밍" bgColor={COLOR.error}   appearFrame={79} />
      </div>

      {/* Bottom text */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1330,
          opacity: bottomOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT.body,
            fontSize: 36,
            fontWeight: 500,
            color: COLOR.text,
            lineHeight: 1.5,
          }}
        >
          데이터는 많은데, 결정은 항상 늦습니다
        </span>
      </div>
    </AbsoluteFill>
  );
};
