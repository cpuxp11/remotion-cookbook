import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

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

const CHANNELS = [
  {
    emoji: '📱',
    name: '카카오톡',
    stat: '오픈채팅 12,000명',
    tags: ['알림', 'Q&A', '이벤트'],
  },
  {
    emoji: '✈️',
    name: '텔레그램',
    stat: '채널 구독 8,500명',
    tags: ['AI뉴스', '프롬프트'],
  },
  {
    emoji: '🎥',
    name: '유튜브',
    stat: '구독자 45,000명',
    tags: ['강의', '튜토리얼', '리뷰'],
  },
  {
    emoji: '💬',
    name: '디스코드',
    stat: '서버 멤버 6,200명',
    tags: ['실시간질문', '스터디'],
  },
];

export const Scene6Channels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title fade
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);
  const titleY = interpolate(titleSpring, [0, 1], [20, 0]);

  // Subtitle
  const subOpacity = interpolate(frame, [15, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        fontFamily: F.ui,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Title section */}
      <div
        style={{
          paddingTop: 60,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: F.brand,
            fontSize: 38,
            color: C.white,
            fontWeight: 700,
          }}
        >
          지피터스와 함께, 어디서든
        </div>
      </div>

      <div
        style={{
          opacity: subOpacity,
          fontSize: 16,
          color: C.muted,
          marginTop: 12,
          textAlign: 'center',
        }}
      >
        강의 · 커뮤니티 · 이벤트 · 최신 AI 소식
      </div>

      {/* 2x2 Grid */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 20,
          marginTop: 40,
          justifyContent: 'center',
          maxWidth: 520,
        }}
      >
        {CHANNELS.map((ch, i) => {
          const delay = 20 + i * 10;
          const s = spring({
            frame: Math.max(0, frame - delay),
            fps,
            config: { damping: 15, stiffness: 130 },
          });
          const scale = interpolate(s, [0, 1], [0, 1]);
          const opacity = interpolate(s, [0, 1], [0, 1]);
          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `scale(${scale})`,
                width: 220,
                backgroundColor: C.surface,
                borderRadius: 16,
                padding: 20,
                border: `1px solid ${C.border}`,
              }}
            >
              {/* Top: emoji + name + orange dot */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 32 }}>{ch.emoji}</span>
                <div>
                  <div
                    style={{
                      fontSize: 16,
                      color: C.white,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    {ch.name}
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: C.orange,
                        display: 'inline-block',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Stat */}
              <div
                style={{
                  fontSize: 13,
                  color: C.muted,
                  marginBottom: 12,
                }}
              >
                {ch.stat}
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {ch.tags.map((tag, j) => (
                  <span
                    key={j}
                    style={{
                      backgroundColor: C.bg,
                      color: C.muted,
                      fontSize: 11,
                      padding: '3px 8px',
                      borderRadius: 10,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
