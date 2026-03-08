import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

// ─────────────────────────────────────────────
// 씬 경계 (24fps 기준, 15초 = 360f)
// ─────────────────────────────────────────────
const S = {
  hook:  { start: 0,   end: 72 },   // 3초
  pain:  { start: 72,  end: 192 },  // 5초
  solve: { start: 192, end: 312 },  // 5초
  cta:   { start: 312, end: 360 },  // 2초
} as const;

// ─────────────────────────────────────────────
// 컬러
// ─────────────────────────────────────────────
const C = {
  bg:     '#0F0F1A',
  bgDark: '#080814',
  purple: '#7C3AED',
  amber:  '#F59E0B',
  red:    '#EF4444',
  green:  '#10B981',
  white:  '#F8FAFC',
  muted:  '#94A3B8',
} as const;

// ─────────────────────────────────────────────
// 한국어 폰트
// ─────────────────────────────────────────────
const FONT = "'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif";

// ─────────────────────────────────────────────
// 배경 별 (deterministic, Math.random 사용 금지)
// ─────────────────────────────────────────────
const STARS = Array.from({ length: 24 }, (_, i) => ({
  size: (i * 17 % 3) + 1.5,
  top: (i * 37 + 11) % 60,
  left: (i * 53 + 7) % 100,
  opacity: ((i * 31) % 5) * 0.1 + 0.2,
}));

// 에러 메시지 풀
const ERROR_MSGS = [
  "TypeError: Cannot read properties",
  "SyntaxError: Unexpected token '}'",
  "ReferenceError: x is not defined",
  "400 Bad Request",
  "Module not found: 'react'",
  "ENOENT: no such file or directory",
  "Uncaught (in promise) Error",
  "이게 왜 안 되는 거야...?",
  "Promise { <pending> }",
  "npm ERR! code ELIFECYCLE",
  "Failed to compile.",
  "Cannot find module",
];

// 에러 비 고정 포지션 (deterministic)
const ERROR_POSITIONS = ERROR_MSGS.map((_, i) => ({
  x: (i * 137 + 48) % 780 + 40,
  speed: 2.5 + (i % 3) * 0.8,
  startOffset: i * 14,
  isRed: i < 7,
}));

// ─────────────────────────────────────────────
// 자막 컴포넌트 (숏폼 안전 영역 배치)
// ─────────────────────────────────────────────
interface CaptionProps {
  text: string;
  from: number;
  duration?: number;
  emoji?: string;
}

const Caption: React.FC<CaptionProps> = ({ text, from, duration = 42, emoji }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitFrame = from + duration;
  if (frame < from || frame > exitFrame + 8) return null;

  const entry = spring({
    frame: frame - from,
    fps,
    config: { damping: 15, stiffness: 200 },
  });
  const scale = interpolate(entry, [0, 1], [0.88, 1]);
  const translateY = interpolate(entry, [0, 1], [20, 0]);

  const exitOpacity = interpolate(
    frame,
    [exitFrame, exitFrame + 7],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        backgroundColor: 'rgba(0,0,0,0.88)',
        borderRadius: 14,
        paddingLeft: 28,
        paddingRight: 28,
        paddingTop: 16,
        paddingBottom: 16,
        transform: `scale(${scale}) translateY(${translateY}px)`,
        opacity: exitOpacity,
        transformOrigin: 'center bottom',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {emoji && <span style={{ fontSize: 38 }}>{emoji}</span>}
      <span
        style={{
          color: C.white,
          fontWeight: 800,
          fontSize: 40,
          fontFamily: FONT,
          letterSpacing: -0.5,
          lineHeight: 1.2,
          textShadow: '0 2px 8px rgba(0,0,0,0.6)',
        }}
      >
        {text}
      </span>
    </div>
  );
};

// ─────────────────────────────────────────────
// Scene 1: Hook (0~72)
// "바이브코딩 해보라고?" 공감 훅
// ─────────────────────────────────────────────
const SceneHook: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleSpring = spring({ frame, fps, config: { damping: 12 } });
  const titleY = interpolate(titleSpring, [0, 1], [80, 0]);
  const titleOpacity = interpolate(titleSpring, [0, 0.4], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const emojiSpring = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 8 },
  });
  const emojiScale = interpolate(emojiSpring, [0, 1], [0, 1]);

  const badgeOpacity = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 이모지 float 애니메이션
  const floatY = Math.sin(frame * 0.08) * 8;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #0F0F1A 0%, #1a0a2e 60%, #0F0F1A 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 배경 별 */}
      {STARS.map((star, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.9)',
            top: `${star.top}%`,
            left: `${star.left}%`,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* 배경 글로우 */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.2) 0%, transparent 70%)',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      {/* 상단 뱃지 */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 48,
          opacity: badgeOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            backgroundColor: C.green,
            boxShadow: `0 0 12px ${C.green}`,
          }}
        />
        <span style={{ color: C.muted, fontSize: 30, fontFamily: FONT }}>
          AI 개발자 도전 중
        </span>
      </div>

      {/* 메인 타이틀 */}
      <div
        style={{
          position: 'absolute',
          top: '22%',
          left: 48,
          right: 180,
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            color: C.amber,
            fontSize: 36,
            fontWeight: 700,
            fontFamily: FONT,
            marginBottom: 20,
            letterSpacing: -0.5,
          }}
        >
          🤖 바이브코딩 해보라고?
        </div>
        <div
          style={{
            color: C.white,
            fontSize: 80,
            fontWeight: 900,
            fontFamily: FONT,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          AI로 코딩<br />시작하고<br />싶은데...
        </div>
      </div>

      {/* 이모지 캐릭터 - 화면 중하단 */}
      <div
        style={{
          position: 'absolute',
          bottom: '32%',
          right: 80,
          transform: `scale(${emojiScale}) translateY(${floatY}px)`,
          fontSize: 180,
          filter: 'drop-shadow(0 20px 60px rgba(124, 58, 237, 0.5))',
          lineHeight: 1,
        }}
      >
        🤔
      </div>

      {/* 숏폼 안전 영역 - 하단 자막 (bottom: 280px) */}
      <div
        style={{
          position: 'absolute',
          bottom: 290,
          left: 48,
          right: 180,
        }}
      >
        <Caption text="AI 코딩이 쉽다고 해서..." from={22} duration={48} emoji="👀" />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Scene 2: Pain (72~192)
// 에러 메시지가 비처럼 쏟아지는 혼란 씬
// ─────────────────────────────────────────────
const PAIN_CAPTIONS: CaptionProps[] = [
  { text: '근데 이게 뭐야?', from: 82, duration: 38, emoji: '😤' },
  { text: '이 에러는 뭔데', from: 124, duration: 38, emoji: '🤬' },
  { text: '포기하고 싶다...', from: 166, duration: 40, emoji: '😩' },
];

const ScenePain: React.FC<{ frame: number }> = ({ frame }) => {
  const localFrame = frame - S.pain.start;

  // 비네팅 강도 (시간 지날수록 강해짐)
  const vignetteIntensity = interpolate(
    localFrame,
    [0, 80, 120],
    [0.1, 0.2, 0.3],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: C.bgDark,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 에러 메시지 비 */}
      {ERROR_MSGS.map((msg, i) => {
        const pos = ERROR_POSITIONS[i];
        const rawY = (Math.max(0, localFrame - pos.startOffset)) * pos.speed;
        const yPos = rawY % 2100 - 80; // 2100: 1920 + 여백

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: pos.x,
              top: yPos,
              color: pos.isRed ? '#EF4444' : C.muted,
              fontSize: 24,
              fontFamily: 'monospace',
              opacity: 0.65,
              whiteSpace: 'nowrap',
              letterSpacing: -0.3,
              pointerEvents: 'none',
            }}
          >
            {msg}
          </div>
        );
      })}

      {/* 중앙 배경 어둠 (에러 텍스트와 이모지 분리) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 500px 600px at 50% 48%, rgba(8,8,20,0.85) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 캐릭터 이모지 */}
      <div
        style={{
          position: 'absolute',
          top: '42%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 180,
          filter: `drop-shadow(0 0 60px rgba(239, 68, 68, ${vignetteIntensity * 1.5}))`,
          zIndex: 5,
          lineHeight: 1,
        }}
      >
        😵‍💫
      </div>

      {/* 빨간 비네팅 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 35%, rgba(239,68,68,${vignetteIntensity}) 100%)`,
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* 하단 자막 */}
      <div
        style={{
          position: 'absolute',
          bottom: 290,
          left: 48,
          right: 180,
          zIndex: 10,
        }}
      >
        {PAIN_CAPTIONS.map((cap) => (
          <Caption key={cap.text} {...cap} />
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Scene 3: Solve (192~312)
// AI 코딩 3가지 팁 카드 등장
// ─────────────────────────────────────────────
const TIPS = [
  {
    emoji: '💬',
    text: 'AI한테 말하듯 물어봐',
    sub: '"이런 기능 만들고 싶어" 처럼',
    color: '#7C3AED',
  },
  {
    emoji: '📋',
    text: '에러 그냥 복붙해',
    sub: '설명 없어도 AI가 알아서 분석',
    color: '#F59E0B',
  },
  {
    emoji: '🔄',
    text: '될 때까지 반복해',
    sub: '첫 번에 완성 기대하지 말기',
    color: '#10B981',
  },
];

const SceneSolve: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = frame - S.solve.start;

  const headerOpacity = interpolate(localFrame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const headerY = interpolate(localFrame, [0, 16], [30, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #0a1628 0%, #0F0F1A 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 배경 배 - 별 재사용 */}
      {STARS.slice(0, 12).map((star, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.7)',
            top: `${star.top}%`,
            left: `${star.left}%`,
            opacity: star.opacity * 0.6,
          }}
        />
      ))}

      {/* 헤더 */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 48,
          right: 180,
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: C.green,
            borderRadius: 999,
            paddingLeft: 28,
            paddingRight: 28,
            paddingTop: 10,
            paddingBottom: 10,
            marginBottom: 24,
          }}
        >
          <span style={{ color: C.white, fontSize: 30, fontWeight: 700, fontFamily: FONT }}>
            💡 사실 이렇게 하면 됨
          </span>
        </div>
        <div
          style={{
            color: C.white,
            fontSize: 72,
            fontWeight: 900,
            fontFamily: FONT,
            lineHeight: 1.15,
            letterSpacing: -2,
          }}
        >
          AI 코딩<br />3가지만<br />기억해
        </div>
      </div>

      {/* 팁 카드 3개 */}
      <div
        style={{
          position: 'absolute',
          top: 620,
          left: 48,
          right: 180,
          bottom: 320,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-evenly',
        }}
      >
        {TIPS.map((tip, i) => {
          const cardStartOffset = 28 + i * 38;
          const cardSpring = spring({
            frame: Math.max(0, localFrame - cardStartOffset),
            fps,
            config: { damping: 14, stiffness: 160 },
          });
          const cardX = interpolate(cardSpring, [0, 1], [-140, 0]);
          const cardOpacity = interpolate(cardSpring, [0, 0.4], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });

          return (
            <div
              key={i}
              style={{
                transform: `translateX(${cardX}px)`,
                opacity: cardOpacity,
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  borderLeft: `5px solid ${tip.color}`,
                  borderRadius: 20,
                  padding: '22px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  backdropFilter: 'blur(4px)',
                  border: `1px solid rgba(255,255,255,0.08)`,
                  borderLeftColor: tip.color,
                  borderLeftWidth: 5,
                }}
              >
                <span style={{ fontSize: 56, lineHeight: 1 }}>{tip.emoji}</span>
                <div>
                  <div
                    style={{
                      color: C.white,
                      fontSize: 36,
                      fontWeight: 800,
                      fontFamily: FONT,
                      marginBottom: 6,
                      letterSpacing: -0.5,
                    }}
                  >
                    {tip.text}
                  </div>
                  <div
                    style={{
                      color: C.muted,
                      fontSize: 26,
                      fontFamily: FONT,
                    }}
                  >
                    {tip.sub}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 하단 자막 */}
      <div
        style={{
          position: 'absolute',
          bottom: 290,
          left: 48,
          right: 180,
        }}
      >
        <Caption text="어렵게 생각하지 마" from={270} duration={40} emoji="🎯" />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Scene 4: CTA (312~360)
// 저장/팔로우 유도
// ─────────────────────────────────────────────
const SceneCTA: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = frame - S.cta.start;

  const mainSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const mainScale = interpolate(mainSpring, [0, 1], [0.82, 1]);
  const mainOpacity = interpolate(mainSpring, [0, 0.4], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 부드러운 pulse
  const pulse = 1 + Math.sin(localFrame * 0.2) * 0.025;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #4C1D95 0%, #1e1b4b 50%, #0F0F1A 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* 글로우 서클 */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse, rgba(124,58,237,0.35) 0%, transparent 70%)',
          transform: `scale(${pulse})`,
        }}
      />

      {/* 메인 컨텐츠 */}
      <div
        style={{
          transform: `scale(${mainScale})`,
          opacity: mainOpacity,
          textAlign: 'center',
          zIndex: 10,
          paddingLeft: 48,
          paddingRight: 180,
        }}
      >
        <div
          style={{
            fontSize: 120,
            marginBottom: 24,
            lineHeight: 1,
            filter: 'drop-shadow(0 0 40px rgba(245,158,11,0.6))',
          }}
        >
          🚀
        </div>
        <div
          style={{
            color: C.amber,
            fontSize: 40,
            fontWeight: 700,
            fontFamily: FONT,
            marginBottom: 20,
            letterSpacing: -0.5,
          }}
        >
          AI 코딩, 생각보다 쉬움
        </div>
        <div
          style={{
            color: C.white,
            fontSize: 72,
            fontWeight: 900,
            fontFamily: FONT,
            lineHeight: 1.15,
            letterSpacing: -2,
          }}
        >
          저장해뒀다가<br />써봐 👆
        </div>
      </div>

      {/* 하단 자막 */}
      <div
        style={{
          position: 'absolute',
          bottom: 290,
          left: 48,
          right: 180,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Caption text="댓글로 질문해도 됨 ✍️" from={322} duration={36} />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// 메인 컴포넌트
// ─────────────────────────────────────────────
export const VibeCodingStruggle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inHook  = frame < S.pain.start;
  const inPain  = frame >= S.pain.start  && frame < S.solve.start;
  const inSolve = frame >= S.solve.start && frame < S.cta.start;
  const inCTA   = frame >= S.cta.start;

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: FONT,
        backgroundColor: C.bg,
      }}
    >
      {inHook  && <SceneHook  frame={frame} fps={fps} />}
      {inPain  && <ScenePain  frame={frame} />}
      {inSolve && <SceneSolve frame={frame} fps={fps} />}
      {inCTA   && <SceneCTA   frame={frame} fps={fps} />}
    </div>
  );
};
