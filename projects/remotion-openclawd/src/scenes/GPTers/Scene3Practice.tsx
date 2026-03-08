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

const COURSES = [
  { label: '🔥 Claude 실전 활용법', active: true },
  { label: 'ChatGPT 업무 자동화', active: false },
  { label: '이미지 AI 마스터', active: false },
  { label: 'AI 비즈니스 적용', active: false },
  { label: '노코드 AI 앱 만들기', active: false },
];

const AI_RESPONSE = `Claude를 활용한 마케팅 자동화 3단계:

1️⃣ 프롬프트 템플릿 설계
   → 브랜드 톤앤매너를 시스템 프롬프트에 정의

2️⃣ 배치 처리 자동화
   → CSV 입력 → Claude API → 카피 대량 생성

3️⃣ 품질 검수 루프
   → 자동 A/B 테스트 + 성과 피드백 반영`;

const STEPS = [
  { label: '✓ 개념 학습', color: C.green, status: 'done' as const },
  { label: '✓ 프롬프트 실습', color: C.green, status: 'done' as const },
  { label: '⟳ 자동화 구현', color: C.orange, status: 'active' as const },
  { label: '○ 프로젝트 제출', color: C.dim, status: 'pending' as const },
];

const TOOLS = [
  { name: 'claude.api', color: C.green },
  { name: 'python.exec', color: C.green },
  { name: 'notion.create', color: C.green },
];

export const Scene3Practice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // User bubble fade-in
  const userBubbleOpacity = interpolate(frame, [20, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // AI response streaming (word by word)
  const words = AI_RESPONSE.split(/(\s+)/);
  const streamStart = 40;
  const wordsPerFrame = 1 / 3; // one word every 3 frames
  const visibleWordCount = Math.min(
    Math.floor((frame - streamStart) * wordsPerFrame),
    words.length,
  );
  const visibleText =
    frame >= streamStart ? words.slice(0, Math.max(0, visibleWordCount)).join('') : '';

  return (
    <AppWindow title="Claude 실전 마스터 — 지피터스">
      <div
        style={{
          display: 'flex',
          height: '100%',
          fontFamily: F.ui,
        }}
      >
        {/* Left: Course list */}
        <div
          style={{
            width: 220,
            borderRight: `1px solid ${C.border}`,
            padding: '12px 8px',
            flexShrink: 0,
          }}
        >
          {COURSES.map((course, i) => {
            const delay = i * 6;
            const s = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 20, stiffness: 150 },
            });
            const opacity = interpolate(s, [0, 1], [0, 1]);
            return (
              <div
                key={i}
                style={{
                  opacity,
                  padding: '10px 12px',
                  borderRadius: 8,
                  fontSize: 13,
                  color: course.active ? C.white : C.muted,
                  backgroundColor: course.active
                    ? C.orange
                    : 'transparent',
                  marginBottom: 2,
                  fontWeight: course.active ? 600 : 400,
                }}
              >
                {course.label}
              </div>
            );
          })}
        </div>

        {/* Center: Chat area */}
        <div
          style={{
            flex: 1,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          {/* User bubble */}
          <div
            style={{
              alignSelf: 'flex-end',
              backgroundColor: C.orange,
              color: C.white,
              padding: '10px 14px',
              borderRadius: '14px 14px 4px 14px',
              fontSize: 13,
              maxWidth: '80%',
              opacity: userBubbleOpacity,
              lineHeight: 1.5,
            }}
          >
            Claude로 마케팅 카피 자동화하는 법 알려줘
          </div>

          {/* AI response bubble */}
          {frame >= streamStart && (
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: C.surface,
                color: C.white,
                padding: '12px 14px',
                borderRadius: '14px 14px 14px 4px',
                fontSize: 12,
                maxWidth: '85%',
                lineHeight: 1.7,
                fontFamily: F.mono,
                whiteSpace: 'pre-wrap',
                border: `1px solid ${C.border}`,
              }}
            >
              {visibleText}
              <span
                style={{
                  color: C.orange,
                  opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0,
                }}
              >
                ▊
              </span>
            </div>
          )}
        </div>

        {/* Right: Progress panel */}
        <div
          style={{
            width: 200,
            borderLeft: `1px solid ${C.border}`,
            padding: '16px 14px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: C.muted,
              marginBottom: 16,
              fontWeight: 500,
            }}
          >
            학습 진도
          </div>

          {/* Steps */}
          {STEPS.map((step, i) => {
            const delay = 10 + i * 20;
            const stepOpacity = interpolate(
              frame,
              [delay, delay + 10],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            );
            const pulseOpacity =
              step.status === 'active'
                ? Math.sin(frame * 0.15) * 0.3 + 0.7
                : 1;
            return (
              <div
                key={i}
                style={{
                  opacity: stepOpacity * pulseOpacity,
                  color: step.color,
                  fontSize: 13,
                  padding: '6px 0',
                  fontWeight: step.status === 'active' ? 600 : 400,
                }}
              >
                {step.label}
              </div>
            );
          })}

          {/* Tool calls */}
          {frame >= 80 && (
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  fontSize: 11,
                  color: C.dim,
                  marginBottom: 8,
                  textTransform: 'uppercase' as const,
                  letterSpacing: 1,
                }}
              >
                Tool Calls
              </div>
              {TOOLS.map((tool, i) => {
                const toolOpacity = interpolate(
                  frame,
                  [80 + i * 8, 88 + i * 8],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                );
                return (
                  <div
                    key={i}
                    style={{
                      opacity: toolOpacity,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 12,
                      color: C.muted,
                      padding: '3px 0',
                      fontFamily: F.mono,
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: tool.color,
                      }}
                    />
                    {tool.name}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AppWindow>
  );
};
