import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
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

const CATEGORIES = [
  { emoji: '🟠', label: 'ChatGPT 활용', selected: true },
  { emoji: '🔵', label: 'Claude & Anthropic', selected: false },
  { emoji: '🟣', label: '이미지 AI', selected: false },
  { emoji: '🟢', label: '업무 자동화', selected: false },
  { emoji: '🔴', label: 'AI 비즈니스', selected: false },
  { emoji: '🟡', label: '노코드 개발', selected: false },
  { emoji: '⚪', label: '음성/영상 AI', selected: false },
  { emoji: '🩷', label: 'AI 글쓰기', selected: false },
];

const COURSES = [
  { name: 'Claude 실전 마스터', author: '눈오지', rating: '⭐4.9', level: '초급→중급' },
  { name: 'ChatGPT 업무혁신', author: 'GPT달인', rating: '⭐4.8', level: '입문' },
  { name: '이미지AI 완전정복', author: 'AI아티스트', rating: '⭐4.7', level: '중급' },
  { name: '자동화 with Zapier+AI', author: '자동화왕', rating: '⭐4.9', level: '실전' },
  { name: 'AI로 유튜브 채널 만들기', author: '크리에이터AI', rating: '⭐4.8', level: '' },
  { name: '프롬프트 엔지니어링', author: '프롬마스터', rating: '⭐5.0', level: '' },
  { name: 'AI 스타트업 전략', author: '대표GPT', rating: '⭐4.7', level: '' },
];

export const Scene4Catalog: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tagline at bottom
  const taglineOpacity = interpolate(frame, [90, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AppWindow title="강의 카탈로그 — 지피터스">
      <div
        style={{
          display: 'flex',
          gap: 16,
          padding: 20,
          height: '100%',
          fontFamily: F.ui,
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex', gap: 16, flex: 1 }}>
          {/* Left panel: Categories */}
          <div
            style={{
              backgroundColor: C.surface,
              borderRadius: 12,
              padding: 16,
              width: 220,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: C.muted,
                textTransform: 'uppercase' as const,
                letterSpacing: 1,
                marginBottom: 12,
              }}
            >
              카테고리
            </div>
            {CATEGORIES.map((cat, i) => {
              const delay = i * 5;
              const s = spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 20, stiffness: 180 },
              });
              const x = interpolate(s, [0, 1], [-20, 0]);
              const opacity = interpolate(s, [0, 1], [0, 1]);
              return (
                <div
                  key={i}
                  style={{
                    opacity,
                    transform: `translateX(${x}px)`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 12px',
                    borderRadius: 8,
                    fontSize: 14,
                    color: cat.selected ? C.white : C.muted,
                    backgroundColor: cat.selected
                      ? 'rgba(232,78,15,0.1)'
                      : 'transparent',
                    borderLeft: cat.selected
                      ? `3px solid ${C.orange}`
                      : '3px solid transparent',
                    fontWeight: cat.selected ? 600 : 400,
                  }}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.label}</span>
                </div>
              );
            })}
          </div>

          {/* Right panel: Popular courses */}
          <div
            style={{
              backgroundColor: C.surface,
              borderRadius: 12,
              padding: 16,
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: C.muted,
                textTransform: 'uppercase' as const,
                letterSpacing: 1,
                marginBottom: 12,
              }}
            >
              인기 강의
            </div>
            {COURSES.map((course, i) => {
              const delay = i * 4;
              const s = spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 20, stiffness: 180 },
              });
              const opacity = interpolate(s, [0, 1], [0, 1]);
              const secondLine = [course.author, course.rating, course.level]
                .filter(Boolean)
                .join(' · ');
              return (
                <div
                  key={i}
                  style={{
                    opacity,
                    paddingTop: 8,
                    paddingBottom: 8,
                    borderBottom:
                      i < COURSES.length - 1
                        ? `1px solid ${C.dim}33`
                        : 'none',
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      color: C.white,
                      fontWeight: 500,
                    }}
                  >
                    {course.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: C.muted,
                      marginTop: 2,
                    }}
                  >
                    {secondLine}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: taglineOpacity,
            textAlign: 'center',
            fontSize: 13,
            color: C.muted,
            paddingBottom: 4,
          }}
        >
          ChatGPT · Claude · 이미지AI · 자동화 — 실전 중심 커리큘럼
        </div>
      </div>
    </AppWindow>
  );
};
