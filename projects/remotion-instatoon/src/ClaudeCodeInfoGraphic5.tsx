import React, { useState, useEffect } from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
  delayRender,
  continueRender,
} from "remotion";
import { Terminal, Bot, Sparkles, Download } from "lucide-react";

// ── Design System (Monochrome + Orange Accent) ──────────────────

const THEME = {
  bg: "#FFFFFF",
  surface: "#F5F5F5",
  surfaceDark: "#ECECEC",
  fg: "#1A1A1A",
  muted: "#888888",
  accent: "#FF6B35",
  success: "#22C55E",
  info: "#3B82F6",
};

const FONT = {
  family: '"Pretendard", "Apple SD Gothic Neo", sans-serif',
  mono: '"SF Mono", "Fira Code", "Consolas", monospace',
};

// ── Frame Timeline ──────────────────────────────────────────────
//  5 scenes × ~110 frames, 4 gaps × 5 frames
//  총 560 frames ≈ 18.7초 (30fps)

const GAP = 5;

const SCENE1_START = 0;
const SCENE1_DURATION = 90; // 3s  — Hook

const SCENE2_START = SCENE1_START + SCENE1_DURATION + GAP; // 95
const SCENE2_DURATION = 110; // 3.7s — Concept (서버=편의점 스타일)

const SCENE3_START = SCENE2_START + SCENE2_DURATION + GAP; // 210
const SCENE3_DURATION = 110; // 3.7s — Installation

const SCENE4_START = SCENE3_START + SCENE3_DURATION + GAP; // 325
const SCENE4_DURATION = 120; // 4s   — First Use (claude 실행)

const SCENE5_START = SCENE4_START + SCENE4_DURATION + GAP; // 450
const SCENE5_DURATION = 110; // 3.7s — CTA

export const CLAUDE_CODE_5_DURATION = SCENE5_START + SCENE5_DURATION; // 560

// ── Font Loader ─────────────────────────────────────────────────

const loadPretendard = async () => {
  const [bold, regular] = [
    new FontFace(
      "Pretendard",
      `url(https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2)`,
      { weight: "700" }
    ),
    new FontFace(
      "Pretendard",
      `url(https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Regular.woff2)`,
      { weight: "400" }
    ),
  ];
  await Promise.all([bold.load(), regular.load()]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (document.fonts as any).add(bold);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (document.fonts as any).add(regular);
};

// ── Shared Components ────────────────────────────────────────────

const Subtitle: React.FC<{ text: string; delay?: number }> = ({
  text,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relFrame = frame - delay;
  if (relFrame < 0) return null;

  const fadeIn = interpolate(relFrame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(
    spring({ frame: relFrame, fps, config: { damping: 14, stiffness: 180 } }),
    [0, 1],
    [20, 0]
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 220,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn,
        transform: `translateY(${slideY}px)`,
      }}
    >
      <span
        style={{
          fontFamily: FONT.family,
          fontWeight: 400,
          fontSize: 38,
          color: THEME.muted,
          textAlign: "center",
          padding: "0 80px",
        }}
      >
        {text}
      </span>
    </div>
  );
};

// ── Scene 1: Hook ────────────────────────────────────────────────
// "AI 코딩 모르면 손해봐요"
// Open Peeps 캐릭터 + 임팩트 타이틀

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const charOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });
  const charScale = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 120 } }),
    [0, 1],
    [0.85, 1]
  );

  const badge = {
    opacity: interpolate(frame, [8, 22], [0, 1], { extrapolateRight: "clamp" }),
    y: interpolate(
      spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 200 } }),
      [0, 1], [20, 0]
    ),
  };

  const text1 = {
    opacity: interpolate(frame, [14, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    y: interpolate(
      spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 12, stiffness: 200 } }),
      [0, 1], [60, 0]
    ),
  };
  const text2 = {
    opacity: interpolate(frame, [26, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    y: interpolate(
      spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 12, stiffness: 200 } }),
      [0, 1], [60, 0]
    ),
  };

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* 상단 배지 */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: badge.opacity,
          transform: `translateY(${badge.y}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: THEME.accent + "18",
            borderRadius: 999,
            padding: "12px 36px",
            border: `2px solid ${THEME.accent}40`,
          }}
        >
          <Sparkles size={28} color={THEME.accent} />
          <span
            style={{
              fontFamily: FONT.family,
              fontWeight: 700,
              fontSize: 34,
              color: THEME.accent,
            }}
          >
            AI 개발 도구 입문
          </span>
        </div>
      </div>

      {/* Open Peeps 캐릭터 */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: "50%",
          transform: `translateX(-50%) scale(${charScale})`,
          opacity: charOpacity,
        }}
      >
        <Img
          src={staticFile("assets/peep-sitting-1.svg")}
          style={{ width: 380, height: "auto" }}
        />
      </div>

      {/* 메인 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 900,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          padding: "0 60px",
        }}
      >
        <h1
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 80,
            color: THEME.fg,
            margin: 0,
            textAlign: "center",
            opacity: text1.opacity,
            transform: `translateY(${text1.y}px)`,
          }}
        >
          AI 코딩 도구
        </h1>
        <h1
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 80,
            color: THEME.accent,
            margin: 0,
            textAlign: "center",
            opacity: text2.opacity,
            transform: `translateY(${text2.y}px)`,
          }}
        >
          아직 모르세요?
        </h1>
      </div>

      <Subtitle text="Claude Code로 5분 만에 시작" delay={58} />
    </AbsoluteFill>
  );
};

// ── Scene 2: Concept (Claude Code = 터미널 AI) ──────────────────

const ConceptItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  startFrame: number;
}> = ({ icon, label, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relFrame = Math.max(0, frame - startFrame);
  if (frame < startFrame) return <div style={{ width: 220 }} />;

  const scale = interpolate(
    spring({ frame: relFrame, fps, config: { damping: 10, stiffness: 200 } }),
    [0, 1], [0.5, 1]
  );
  const labelOpacity = interpolate(relFrame, [10, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 220,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          width: 170,
          height: 170,
          borderRadius: 36,
          backgroundColor: THEME.surface,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <span
        style={{
          fontFamily: FONT.family,
          fontWeight: 700,
          fontSize: 44,
          color: THEME.fg,
          marginTop: 22,
          opacity: labelOpacity,
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </div>
  );
};

const Scene2Concept: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eqShow = frame >= 50;
  const eqSpring = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 8, stiffness: 300, mass: 0.8 },
  });
  const eqScale = eqShow ? interpolate(eqSpring, [0, 1], [3.0, 1]) : 0;
  const eqOpacity = eqShow
    ? interpolate(frame - 50, [0, 8], [0, 1], { extrapolateRight: "clamp" })
    : 0;

  const explainOpacity = interpolate(frame, [75, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const explainY = interpolate(
    spring({ frame: Math.max(0, frame - 75), fps, config: { damping: 14, stiffness: 180 } }),
    [0, 1], [30, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 48,
            color: THEME.muted,
          }}
        >
          Claude Code 가 뭐냐면
        </span>
      </div>

      {/* 아이콘 비교 */}
      <div
        style={{
          position: "absolute",
          top: 570,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
        }}
      >
        <ConceptItem
          icon={<Terminal size={84} strokeWidth={2} color={THEME.fg} />}
          label="터미널"
          startFrame={0}
        />

        <span
          style={{
            fontFamily: FONT.family,
            fontWeight: 900,
            fontSize: 110,
            color: THEME.accent,
            transform: `scale(${eqScale})`,
            opacity: eqOpacity,
            lineHeight: 1,
          }}
        >
          +
        </span>

        <ConceptItem
          icon={<Bot size={84} strokeWidth={2} color={THEME.fg} />}
          label="AI"
          startFrame={28}
        />
      </div>

      {/* 설명 */}
      <div
        style={{
          position: "absolute",
          top: 1080,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: explainOpacity,
          transform: `translateY(${explainY}px)`,
          padding: "0 60px",
        }}
      >
        <span
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 56,
            color: THEME.fg,
            lineHeight: 1.4,
          }}
        >
          명령어 한 줄로<br />AI가 코드를 짜줘요
        </span>
      </div>

      <Subtitle text="말만 해도 앱이 만들어져요" delay={88} />
    </AbsoluteFill>
  );
};

// ── Scene 3: Installation ────────────────────────────────────────

const Scene3Install: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const COMMAND = "npm i -g @anthropic-ai/claude-code";
  const TYPE_START = 18;
  const TYPE_SPEED = 1;

  const termOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const termScale = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 150 } }),
    [0, 1], [0.95, 1]
  );

  const charsVisible = Math.min(
    Math.max(0, Math.floor((frame - TYPE_START) * TYPE_SPEED)),
    COMMAND.length
  );
  const typedText = COMMAND.slice(0, charsVisible);
  const typingDone = charsVisible >= COMMAND.length;
  const showCursor =
    frame >= TYPE_START && (typingDone ? Math.sin(frame * 0.4) > 0 : true);

  const SUCCESS_START = TYPE_START + COMMAND.length + 15;
  const showSuccess = frame >= SUCCESS_START;
  const successOpacity = showSuccess
    ? interpolate(frame - SUCCESS_START, [0, 10], [0, 1], {
        extrapolateRight: "clamp",
      })
    : 0;
  const successScale = showSuccess
    ? interpolate(
        spring({ frame: frame - SUCCESS_START, fps, config: { damping: 12, stiffness: 200 } }),
        [0, 1], [0.8, 1]
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
          <Download size={44} color={THEME.accent} strokeWidth={2.5} />
          <span
            style={{
              fontFamily: FONT.family,
              fontWeight: 700,
              fontSize: 48,
              color: THEME.muted,
            }}
          >
            설치는 한 줄이면 끝
          </span>
        </div>
      </div>

      {/* 터미널 */}
      <div
        style={{
          position: "absolute",
          top: 500,
          left: 80,
          right: 80,
          opacity: termOpacity,
          transform: `scale(${termScale})`,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.fg,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 24px 72px rgba(0,0,0,0.18)",
          }}
        >
          {/* 타이틀 바 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "18px 24px",
              gap: 10,
              backgroundColor: "#2A2A2A",
            }}
          >
            {["#666", "#555", "#444"].map((c, i) => (
              <div
                key={i}
                style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: c }}
              />
            ))}
            <span
              style={{ fontFamily: FONT.mono, fontSize: 18, color: "#666", marginLeft: 12 }}
            >
              Terminal
            </span>
          </div>

          {/* 터미널 콘텐츠 */}
          <div style={{ padding: "32px 32px 44px", minHeight: 200 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ fontFamily: FONT.mono, fontSize: 34, color: THEME.muted }}>
                ${" "}
              </span>
              <span style={{ fontFamily: FONT.mono, fontSize: 34, color: THEME.accent }}>
                {typedText}
              </span>
              {showCursor && (
                <span style={{ fontFamily: FONT.mono, fontSize: 34, color: THEME.accent, marginLeft: 2 }}>
                  _
                </span>
              )}
            </div>

            {showSuccess && (
              <div
                style={{
                  marginTop: 28,
                  opacity: successOpacity,
                  transform: `scale(${successScale})`,
                }}
              >
                <span style={{ fontFamily: FONT.mono, fontSize: 30, color: THEME.success }}>
                  ✓ installed successfully
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <Subtitle text="Node.js 설치 후 복붙하면 끝" delay={80} />
    </AbsoluteFill>
  );
};

// ── Scene 4: First Use (claude 실행 + AI 응답) ───────────────────

const Scene4FirstUse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const CMD1 = "claude";
  const CMD2 = '> "Todo 앱 만들어줘"';
  const AI_RESPONSE = "Creating TodoApp.tsx...";

  const PHASE1_START = 12;
  const PHASE2_START = PHASE1_START + CMD1.length + 20;
  const PHASE3_START = PHASE2_START + CMD2.length + 18;

  const cmd1Chars = Math.min(
    Math.max(0, frame - PHASE1_START),
    CMD1.length
  );
  const cmd2Chars = Math.min(
    Math.max(0, frame - PHASE2_START),
    CMD2.length
  );
  const aiChars = Math.min(
    Math.max(0, frame - PHASE3_START),
    AI_RESPONSE.length
  );

  const showAi = frame >= PHASE3_START;

  const termOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const termScale = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 150 } }),
    [0, 1], [0.95, 1]
  );

  const titleOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });

  // 성공 배지
  const SUCCESS_START = PHASE3_START + AI_RESPONSE.length + 10;
  const showBadge = frame >= SUCCESS_START;
  const badgeOpacity = showBadge
    ? interpolate(frame - SUCCESS_START, [0, 12], [0, 1], { extrapolateRight: "clamp" })
    : 0;
  const badgeScale = showBadge
    ? interpolate(
        spring({ frame: frame - SUCCESS_START, fps, config: { damping: 8, stiffness: 200 } }),
        [0, 1], [0.6, 1]
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <span
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 48,
            color: THEME.muted,
          }}
        >
          이렇게 쓰면 돼요
        </span>
      </div>

      {/* 터미널 */}
      <div
        style={{
          position: "absolute",
          top: 460,
          left: 80,
          right: 80,
          opacity: termOpacity,
          transform: `scale(${termScale})`,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.fg,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 24px 72px rgba(0,0,0,0.18)",
          }}
        >
          {/* 타이틀 바 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "18px 24px",
              gap: 10,
              backgroundColor: "#2A2A2A",
            }}
          >
            {["#666", "#555", "#444"].map((c, i) => (
              <div
                key={i}
                style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: c }}
              />
            ))}
            <span
              style={{ fontFamily: FONT.mono, fontSize: 18, color: "#666", marginLeft: 12 }}
            >
              Terminal
            </span>
          </div>

          {/* 콘텐츠 */}
          <div style={{ padding: "28px 32px 44px" }}>
            {/* $ claude */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontFamily: FONT.mono, fontSize: 34, color: THEME.muted }}>
                ${" "}
              </span>
              <span style={{ fontFamily: FONT.mono, fontSize: 34, color: THEME.accent }}>
                {CMD1.slice(0, cmd1Chars)}
              </span>
              {frame >= PHASE1_START && cmd1Chars < CMD1.length && (
                <span style={{ fontFamily: FONT.mono, fontSize: 34, color: THEME.accent }}>_</span>
              )}
            </div>

            {/* > "Todo 앱 만들어줘" */}
            {frame >= PHASE2_START - 4 && (
              <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontFamily: FONT.mono, fontSize: 30, color: THEME.info }}>
                  {CMD2.slice(0, cmd2Chars)}
                </span>
                {frame >= PHASE2_START && cmd2Chars < CMD2.length && (
                  <span style={{ fontFamily: FONT.mono, fontSize: 30, color: THEME.info }}>_</span>
                )}
              </div>
            )}

            {/* AI 응답 */}
            {showAi && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #333" }}>
                <span style={{ fontFamily: FONT.mono, fontSize: 30, color: THEME.success }}>
                  ● {AI_RESPONSE.slice(0, aiChars)}
                  {aiChars < AI_RESPONSE.length && (
                    <span style={{ opacity: 0.6 }}>_</span>
                  )}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 완료 배지 */}
      {showBadge && (
        <div
          style={{
            position: "absolute",
            top: 990,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: THEME.success + "18",
              border: `2px solid ${THEME.success}60`,
              borderRadius: 999,
              padding: "16px 48px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span style={{ fontSize: 36 }}>🎉</span>
            <span
              style={{
                fontFamily: FONT.family,
                fontWeight: 700,
                fontSize: 40,
                color: THEME.success,
              }}
            >
              앱 완성!
            </span>
          </div>
        </div>
      )}

      <Subtitle text="자연어로 말하면 AI가 코드를 짜줘요" delay={90} />
    </AbsoluteFill>
  );
};

// ── Scene 5: CTA ────────────────────────────────────────────────

const FEATURES = [
  { emoji: "🔧", text: "코드 자동 수정" },
  { emoji: "🌐", text: "웹 검색 + 분석" },
  { emoji: "📁", text: "파일 직접 생성" },
];

const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const titleScale = interpolate(titleSpring, [0, 1], [0.85, 1]);
  const titleOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });

  const pulse = 1 + Math.sin(frame * 0.18) * 0.02;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, #FFF5F1 0%, #FFFFFF 50%, #FFF8F5 100%)`,
      }}
    >
      {/* 배경 글로우 */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${THEME.accent}18 0%, transparent 70%)`,
          top: "20%",
          left: "50%",
          transform: `translateX(-50%) scale(${pulse})`,
        }}
      />

      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${titleScale})`,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 44,
            color: THEME.muted,
            marginBottom: 20,
          }}
        >
          Claude Code 핵심 기능
        </div>
        <div
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 96,
            color: THEME.fg,
            lineHeight: 1.1,
          }}
        >
          딱 3가지만<br />알면 돼요
        </div>
      </div>

      {/* 기능 카드 3개 */}
      <div
        style={{
          position: "absolute",
          top: 720,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {FEATURES.map((feat, i) => {
          const delay = 28 + i * 22;
          const cardSpring = spring({
            frame: Math.max(0, frame - delay),
            fps,
            config: { damping: 14, stiffness: 160 },
          });
          const cardX = interpolate(cardSpring, [0, 1], [-100, 0]);
          const cardOpacity = interpolate(cardSpring, [0, 0.4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                transform: `translateX(${cardX}px)`,
                opacity: cardOpacity,
                display: "flex",
                alignItems: "center",
                gap: 28,
                backgroundColor: THEME.surface,
                borderRadius: 24,
                padding: "24px 36px",
                borderLeft: `6px solid ${THEME.accent}`,
              }}
            >
              <span style={{ fontSize: 56, lineHeight: 1 }}>{feat.emoji}</span>
              <span
                style={{
                  fontFamily: FONT.family,
                  fontWeight: 700,
                  fontSize: 44,
                  color: THEME.fg,
                }}
              >
                {feat.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* CTA 버튼 */}
      {frame >= 78 && (
        <div
          style={{
            position: "absolute",
            bottom: 260,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: interpolate(frame - 78, [0, 16], [0, 1], { extrapolateRight: "clamp" }),
            transform: `scale(${interpolate(
              spring({ frame: Math.max(0, frame - 78), fps, config: { damping: 8 } }),
              [0, 1], [0.8, 1]
            )})`,
          }}
        >
          <div
            style={{
              backgroundColor: THEME.accent,
              borderRadius: 999,
              padding: "22px 72px",
            }}
          >
            <span
              style={{
                fontFamily: FONT.family,
                fontWeight: 700,
                fontSize: 44,
                color: "#FFFFFF",
              }}
            >
              저장하고 시작해봐요 👆
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ── Main Composition ─────────────────────────────────────────────

export const ClaudeCodeInfoGraphic5: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading Pretendard fonts"));
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    loadPretendard()
      .then(() => {
        setFontLoaded(true);
        continueRender(handle);
      })
      .catch(() => {
        continueRender(handle);
      });
  }, [handle]);

  if (!fontLoaded) {
    return <AbsoluteFill style={{ backgroundColor: THEME.bg }} />;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* Scene 1: Hook */}
      <Sequence from={SCENE1_START} durationInFrames={SCENE1_DURATION}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Concept */}
      <Sequence from={SCENE2_START} durationInFrames={SCENE2_DURATION}>
        <Scene2Concept />
      </Sequence>

      {/* Scene 3: Installation */}
      <Sequence from={SCENE3_START} durationInFrames={SCENE3_DURATION}>
        <Scene3Install />
      </Sequence>

      {/* Scene 4: First Use */}
      <Sequence from={SCENE4_START} durationInFrames={SCENE4_DURATION}>
        <Scene4FirstUse />
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence from={SCENE5_START} durationInFrames={SCENE5_DURATION}>
        <Scene5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
