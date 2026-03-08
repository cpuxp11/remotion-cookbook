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

const TABS = [
  { label: '📚 강의', active: true },
  { label: '💬 커뮤니티', active: false },
  { label: '🛠️ AI 도구', active: false },
];

const STATS = [
  { number: '12,000+', label: '멤버' },
  { number: '80+', label: '강의' },
  { number: '24,000+', label: '게시글' },
];

const springFadeIn = (
  frame: number,
  fps: number,
  delay: number,
): { opacity: number; translateY: number } => {
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  return {
    opacity: interpolate(s, [0, 1], [0, 1]),
    translateY: interpolate(s, [0, 1], [20, 0]),
  };
};

export const Scene2Home: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logo = springFadeIn(frame, fps, 0);
  const title = springFadeIn(frame, fps, 10);
  const subtitle = springFadeIn(frame, fps, 20);
  const tabs = springFadeIn(frame, fps, 30);
  const search = springFadeIn(frame, fps, 40);
  const stats = springFadeIn(frame, fps, 55);

  return (
    <AppWindow title="gpters.org — 대한민국 1위 AI 커뮤니티">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          paddingTop: 40,
          fontFamily: F.ui,
          height: '100%',
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: logo.opacity,
            transform: `translateY(${logo.translateY}px)`,
          }}
        >
          <img
            src={staticFile('지피터스.png')}
            alt="GPTers"
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Title */}
        <div
          style={{
            opacity: title.opacity,
            transform: `translateY(${title.translateY}px)`,
            fontFamily: F.brand,
            fontSize: 40,
            color: C.white,
            fontWeight: 700,
          }}
        >
          지피터스
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitle.opacity,
            transform: `translateY(${subtitle.translateY}px)`,
            fontSize: 18,
            color: C.muted,
            marginTop: -10,
          }}
        >
          AI를 배우고, 만들고, 나누는 커뮤니티
        </div>

        {/* Tabs */}
        <div
          style={{
            opacity: tabs.opacity,
            transform: `translateY(${tabs.translateY}px)`,
            display: 'flex',
            gap: 12,
          }}
        >
          {TABS.map((tab, i) => (
            <div
              key={i}
              style={{
                padding: '8px 18px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                backgroundColor: tab.active ? C.orange : C.surface,
                color: tab.active ? C.white : C.muted,
                border: tab.active ? 'none' : `1px solid ${C.border}`,
              }}
            >
              {tab.label}
            </div>
          ))}
        </div>

        {/* Search bar */}
        <div
          style={{
            opacity: search.opacity,
            transform: `translateY(${search.translateY}px)`,
            display: 'flex',
            alignItems: 'center',
            width: 400,
            height: 42,
            borderRadius: 21,
            backgroundColor: C.surface,
            border: `1px solid ${C.border}`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              flex: 1,
              paddingLeft: 18,
              fontSize: 14,
              color: C.dim,
            }}
          >
            AI 강의, 도구, 커뮤니티 검색...
          </div>
          <div
            style={{
              width: 70,
              height: '100%',
              backgroundColor: C.orange,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              color: C.white,
              fontWeight: 600,
            }}
          >
            검색
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            opacity: stats.opacity,
            transform: `translateY(${stats.translateY}px)`,
            display: 'flex',
            gap: 16,
            marginTop: 10,
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                backgroundColor: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: '16px 28px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: C.orange,
                  fontFamily: F.mono,
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: C.muted,
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppWindow>
  );
};
