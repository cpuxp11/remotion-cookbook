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

const FILTERS = [
  { label: '전체', active: true },
  { label: 'AI 활용사례', active: false },
  { label: '질문/답변', active: false },
  { label: '스터디', active: false },
  { label: '프로젝트', active: false },
];

interface PostCard {
  emoji: string;
  title: string;
  views: string;
  extra: string;
  badge?: { text: string; color: string };
}

const POSTS: PostCard[] = [
  {
    emoji: '📌',
    title: 'Claude로 월 매출 300% 올린 방법',
    views: '조회 4.2k',
    extra: '댓글 87',
  },
  {
    emoji: '💡',
    title: 'ChatGPT 프롬프트 100선 모음',
    views: '조회 8.1k',
    extra: '댓글 203',
  },
  {
    emoji: '🙋',
    title: '이미지 AI 초보 질문입니다',
    views: '조회 1.2k',
    extra: '',
    badge: { text: '답변완료', color: C.green },
  },
  {
    emoji: '🤝',
    title: 'Claude 실전 스터디 모집 (5기)',
    views: '조회 2.8k',
    extra: '',
    badge: { text: '모집중', color: C.orange },
  },
  {
    emoji: '🚀',
    title: 'AI로 만든 SaaS 런칭 후기',
    views: '조회 6.3k',
    extra: '댓글 156',
  },
  {
    emoji: '🛠️',
    title: '노코드 AI 앱 포트폴리오',
    views: '조회 3.7k',
    extra: '댓글 91',
  },
];

export const Scene5Community: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AppWindow title="지피터스 커뮤니티 — 24,000+ 게시글">
      <div
        style={{
          padding: '20px 24px',
          fontFamily: F.ui,
          height: '100%',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 16 }}>
          <span style={{ fontSize: 24, color: C.white, fontWeight: 700 }}>
            지피터스 커뮤니티
          </span>
          <span
            style={{
              fontSize: 16,
              color: C.orange,
              marginLeft: 12,
            }}
          >
            24,000+ 게시글
          </span>
        </div>

        {/* Filter pills */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 20,
          }}
        >
          {FILTERS.map((filter, i) => {
            const delay = 15 + i * 5;
            const s = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 20, stiffness: 180 },
            });
            const opacity = interpolate(s, [0, 1], [0, 1]);
            return (
              <div
                key={i}
                style={{
                  opacity,
                  paddingLeft: 14,
                  paddingRight: 14,
                  paddingTop: 6,
                  paddingBottom: 6,
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: 500,
                  backgroundColor: filter.active ? C.orange : C.surface,
                  color: filter.active ? C.white : C.muted,
                  border: filter.active
                    ? 'none'
                    : `1px solid ${C.border}`,
                }}
              >
                {filter.label}
              </div>
            );
          })}
        </div>

        {/* Post cards grid 2x3 */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {POSTS.map((post, i) => {
            const delay = 30 + i * 8;
            const s = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 18, stiffness: 150 },
            });
            const scale = interpolate(s, [0, 1], [0.9, 1]);
            const opacity = interpolate(s, [0, 1], [0, 1]);
            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `scale(${scale})`,
                  width: 'calc(50% - 6px)',
                  backgroundColor: C.surface,
                  borderRadius: 12,
                  padding: 14,
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    color: C.white,
                    fontWeight: 500,
                    marginBottom: 8,
                    lineHeight: 1.4,
                  }}
                >
                  {post.emoji} {post.title}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                    color: C.dim,
                  }}
                >
                  <span>{post.views}</span>
                  {post.extra && <span>· {post.extra}</span>}
                  {post.badge && (
                    <span
                      style={{
                        backgroundColor: `${post.badge.color}22`,
                        color: post.badge.color,
                        padding: '2px 8px',
                        borderRadius: 10,
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {post.badge.text}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppWindow>
  );
};
