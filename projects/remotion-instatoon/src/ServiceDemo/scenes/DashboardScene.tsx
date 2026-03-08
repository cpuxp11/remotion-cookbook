import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';
import { MacWindow } from '../components/MacWindow';
import { DataCard } from '../components/DataCard';
import { Cursor } from '../components/Cursor';

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Window entrance [0-20f] (scene-local frame)
  const winEnter = spring({ frame, fps, config: SPR.snappy });
  const winScale = interpolate(winEnter, [0, 1], [0.8, 1.0]);
  const winOpacity = interpolate(winEnter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });

  // Greeting [20-40f]
  const greetOpacity = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const greetY = interpolate(frame, [20, 38], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line chart progress [80-100f]
  const chartProgress = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // AI badge [95-115f]
  const badgeEnter = spring({ frame: Math.max(0, frame - 95), fps, config: SPR.bouncy });
  const badgeOpacity = interpolate(badgeEnter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
  const badgeScale = interpolate(badgeEnter, [0, 1], [0.8, 1.0]);

  // Chart polyline points (right-trending)
  const points = [
    [0, 90], [60, 75], [120, 80], [180, 55], [240, 40], [300, 45], [360, 20], [420, 10],
  ];
  const totalLen = 420;
  const visibleLen = chartProgress * totalLen;

  // Cursor keyframes (scene-local: 200→900 absolute coords relative to window)
  // Window is at x=40, y=160 in absolute coords
  const cursorKeyframes = [
    { frame: 0,   x: 860, y: 1550 },
    { frame: 40,  x: 260, y: 440  }, // hover blue card
    { frame: 90,  x: 490, y: 960  }, // hover AI badge
  ];

  // Click at frame 0 in SolutionScene — not used here
  const WIN_X = 40;
  const WIN_Y = 160;
  const WIN_W = 1000;
  const WIN_H = 1300;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* macOS Window */}
      <div
        style={{
          position: 'absolute',
          left: WIN_X,
          top: WIN_Y,
          opacity: winOpacity,
          transform: `scale(${winScale})`,
          transformOrigin: 'top center',
        }}
      >
        <MacWindow
          x={0} y={0}
          width={WIN_W} height={WIN_H}
          title="비즈니스 대시보드"
        >
          {/* Greeting */}
          <div
            style={{
              padding: '28px 36px 0',
              opacity: greetOpacity,
              transform: `translateY(${greetY}px)`,
            }}
          >
            <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 600, color: COLOR.text }}>
              안녕하세요, 김사장님 👋
            </div>
            <div style={{ fontFamily: FONT.body, fontSize: 20, fontWeight: 500, color: COLOR.textSub, marginTop: 6 }}>
              오늘 08:32 기준
            </div>
          </div>

          {/* 2x2 Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 20,
              padding: '24px 36px',
            }}
          >
            {/* Card 1: 매출 — blue */}
            <DataCard
              label="이번 달 매출"
              value="₩12,847,000"
              numericEnd={12847000}
              numericPrefix="₩"
              change="▲ +8.3%"
              changePositive
              bgColor={COLOR.accent}
              textColor="#FFFFFF"
              appearFrame={35}
              width={430} height={220}
            />
            {/* Card 2: 주문 */}
            <DataCard
              label="오늘 주문"
              value="47건"
              numericEnd={47}
              numericSuffix="건"
              change="▲ +12건"
              changePositive
              bgColor={COLOR.surface}
              textColor={COLOR.text}
              appearFrame={45}
              width={430} height={220}
            />
            {/* Card 3: 미수금 */}
            <DataCard
              label="미수금"
              value="₩340,000"
              numericEnd={340000}
              numericPrefix="₩"
              change="주의"
              changePositive={false}
              bgColor="#FFF3F3"
              textColor={COLOR.error}
              appearFrame={55}
              width={430} height={220}
            />
            {/* Card 4: 재구매율 */}
            <DataCard
              label="재구매율"
              value="68.4%"
              numericEnd={684}
              numericSuffix="%"
              change="▲ 우수"
              changePositive
              bgColor={COLOR.surface}
              textColor={COLOR.text}
              appearFrame={65}
              width={430} height={220}
            />
          </div>

          {/* Line chart */}
          <div style={{ padding: '0 36px', marginTop: 8 }}>
            <div style={{ fontFamily: FONT.body, fontSize: 22, fontWeight: 600, color: COLOR.textSub, marginBottom: 10 }}>
              매출 추이
            </div>
            <svg width={928} height={120} viewBox="0 0 420 100">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={COLOR.accent} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={COLOR.accent} stopOpacity={1} />
                </linearGradient>
              </defs>
              {/* Area fill */}
              <polygon
                points={`0,100 ${points.map(([x, y]) => `${x},${y}`).join(' ')} 420,100`}
                fill={COLOR.accent}
                fillOpacity={0.08}
              />
              {/* Line */}
              <polyline
                points={points.map(([x, y]) => `${x},${y}`).join(' ')}
                fill="none"
                stroke={COLOR.accent}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={totalLen}
                strokeDashoffset={totalLen - visibleLen}
              />
            </svg>
          </div>

          {/* AI Badge */}
          <div
            style={{
              margin: '12px 36px 0',
              backgroundColor: COLOR.accent,
              borderRadius: 14,
              padding: '16px 24px',
              opacity: badgeOpacity,
              transform: `scale(${badgeScale})`,
              transformOrigin: 'left center',
            }}
          >
            <span style={{ fontFamily: FONT.body, fontSize: 24, fontWeight: 600, color: '#FFFFFF' }}>
              ✦ AI가 3개의 새 인사이트를 발견했습니다
            </span>
          </div>
        </MacWindow>
      </div>

      {/* Cursor */}
      <Cursor keyframes={cursorKeyframes} />
    </AbsoluteFill>
  );
};
