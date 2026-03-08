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
import { Server, Store } from "lucide-react";

// ── Design System (Monochrome + Orange Accent) ──────────────────

const THEME = {
  bg: "#FFFFFF",
  surface: "#F5F5F5",
  fg: "#1A1A1A",
  muted: "#888888",
  accent: "#FF6B35",
  success: "#22C55E",
};

const FONT = {
  family: '"Pretendard", "Apple SD Gothic Neo", sans-serif',
  mono: '"SF Mono", "Fira Code", "Consolas", monospace',
};

// ── Frame Timeline ──────────────────────────────────────────────

const SCENE1_START = 0;
const SCENE1_DURATION = 90; // 3s
const GAP1 = 5;
const SCENE2_START = SCENE1_DURATION + GAP1; // 95
const SCENE2_DURATION = 120; // 4s
const GAP2 = 5;
const SCENE3_START = SCENE2_START + SCENE2_DURATION + GAP2; // 220
const SCENE3_DURATION = 120; // 4s

export const CLAUDE_CODE_INFOGRAPHIC_DURATION =
  SCENE3_START + SCENE3_DURATION; // 340

export function calculateClaudeCodeInfoGraphicFrames(): number {
  return CLAUDE_CODE_INFOGRAPHIC_DURATION;
}

// ── Font Loader ─────────────────────────────────────────────────

const loadPretendard = async () => {
  const font = new FontFace(
    "Pretendard",
    `url(https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2)`,
    { weight: "700" }
  );
  await font.load();
  (document.fonts as any).add(font);

  const fontRegular = new FontFace(
    "Pretendard",
    `url(https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Regular.woff2)`,
    { weight: "400" }
  );
  await fontRegular.load();
  (document.fonts as any).add(fontRegular);
};

// ── Shared: Subtitle ────────────────────────────────────────────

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
        bottom: 180,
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

// ── Scene 1: Hook (Person + Text) ───────────────────────────────

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Character fade in
  const charOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });
  const charScale = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 120 } }),
    [0, 1],
    [0.9, 1]
  );

  // Text line 1: "코딩 배우다"
  const text1Spring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const text1Y = interpolate(text1Spring, [0, 1], [60, 0]);
  const text1Opacity = interpolate(frame, [12, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text line 2: "포기한 적 있으세요?"
  const text2Spring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const text2Y = interpolate(text2Spring, [0, 1], [60, 0]);
  const text2Opacity = interpolate(frame, [24, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* Open Peeps Character */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: "50%",
          transform: `translateX(-50%) scale(${charScale})`,
          opacity: charOpacity,
        }}
      >
        <Img
          src={staticFile("assets/peep-sitting-1.svg")}
          style={{ width: 420, height: "auto" }}
        />
      </div>

      {/* Main Text */}
      <div
        style={{
          position: "absolute",
          top: 950,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <h1
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 72,
            color: THEME.fg,
            margin: 0,
            opacity: text1Opacity,
            transform: `translateY(${text1Y}px)`,
          }}
        >
          코딩 배우다
        </h1>
        <h1
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 72,
            color: THEME.accent,
            margin: 0,
            opacity: text2Opacity,
            transform: `translateY(${text2Y}px)`,
          }}
        >
          포기한 적 있으세요?
        </h1>
      </div>

      {/* Subtitle */}
      <Subtitle text="바이브 코딩으로 해결하세요" delay={55} />
    </AbsoluteFill>
  );
};

// ── Scene 2: Metaphor Card (Server = 편의점) ────────────────────

const IconWithLabel: React.FC<{
  icon: React.ReactNode;
  label: string;
  startFrame: number;
}> = ({ icon, label, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relFrame = Math.max(0, frame - startFrame);

  if (frame < startFrame) return <div style={{ width: 200 }} />;

  const scale = interpolate(
    spring({ frame: relFrame, fps, config: { damping: 10, stiffness: 200 } }),
    [0, 1],
    [0.5, 1]
  );
  const labelOpacity = interpolate(relFrame, [10, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 200,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          width: 160,
          height: 160,
          borderRadius: 32,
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
          marginTop: 20,
          opacity: labelOpacity,
        }}
      >
        {label}
      </span>
    </div>
  );
};

const Scene2MetaphorCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "=" sign animation
  const eqShow = frame >= 55;
  const eqSpring = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 8, stiffness: 300, mass: 0.8 },
  });
  const eqScale = eqShow ? interpolate(eqSpring, [0, 1], [3.0, 1]) : 0;
  const eqOpacity = eqShow
    ? interpolate(frame - 55, [0, 8], [0, 1], { extrapolateRight: "clamp" })
    : 0;

  // Bottom explanation
  const explainOpacity = interpolate(frame, [80, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const explainY = interpolate(
    spring({
      frame: Math.max(0, frame - 80),
      fps,
      config: { damping: 14, stiffness: 180 },
    }),
    [0, 1],
    [30, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 320,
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
          개념 쉽게 이해하기
        </span>
      </div>

      {/* Icon Row */}
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
        }}
      >
        <IconWithLabel
          icon={
            <Server size={80} strokeWidth={2} color={THEME.fg} />
          }
          label="서버"
          startFrame={0}
        />

        {/* Equals sign */}
        <span
          style={{
            fontFamily: FONT.family,
            fontWeight: 900,
            fontSize: 100,
            color: THEME.accent,
            transform: `scale(${eqScale})`,
            opacity: eqOpacity,
          }}
        >
          =
        </span>

        <IconWithLabel
          icon={
            <Store size={80} strokeWidth={2} color={THEME.fg} />
          }
          label="편의점"
          startFrame={30}
        />
      </div>

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          top: 1100,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: explainOpacity,
          transform: `translateY(${explainY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT.family,
            fontWeight: 700,
            fontSize: 52,
            color: THEME.fg,
            lineHeight: 1.5,
          }}
        >
          24시간 켜져있는
          <br />
          컴퓨터예요
        </span>
      </div>

      {/* Subtitle */}
      <Subtitle text="손님이 오면 물건을 주는 것처럼" delay={90} />
    </AbsoluteFill>
  );
};

// ── Scene 3: Terminal Typing ────────────────────────────────────

const Scene3Terminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const COMMAND = "npm i -g @anthropic-ai/claude-code";
  const TYPE_START = 15;
  const TYPE_SPEED = 1; // chars per frame

  // Terminal window fade in
  const termOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const termScale = interpolate(
    spring({ frame, fps, config: { damping: 14, stiffness: 150 } }),
    [0, 1],
    [0.95, 1]
  );

  // Typing
  const charsVisible = Math.min(
    Math.max(0, Math.floor((frame - TYPE_START) * TYPE_SPEED)),
    COMMAND.length
  );
  const typedText = COMMAND.slice(0, charsVisible);
  const typingDone = charsVisible >= COMMAND.length;

  // Cursor blink
  const showCursor =
    frame >= TYPE_START && (typingDone ? Math.sin(frame * 0.4) > 0 : true);

  // Success message
  const SUCCESS_START = TYPE_START + COMMAND.length + 15;
  const showSuccess = frame >= SUCCESS_START;
  const successOpacity = showSuccess
    ? interpolate(frame - SUCCESS_START, [0, 10], [0, 1], {
        extrapolateRight: "clamp",
      })
    : 0;
  const successScale = showSuccess
    ? interpolate(
        spring({
          frame: frame - SUCCESS_START,
          fps,
          config: { damping: 12, stiffness: 200 },
        }),
        [0, 1],
        [0.8, 1]
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 320,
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
          설치는 한 줄이면 끝
        </span>
      </div>

      {/* Terminal Window */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 90,
          right: 90,
          opacity: termOpacity,
          transform: `scale(${termScale})`,
        }}
      >
        {/* Terminal chrome */}
        <div
          style={{
            backgroundColor: THEME.fg,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "18px 24px",
              gap: 10,
              backgroundColor: "#2A2A2A",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: "#666",
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: "#555",
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: "#444",
              }}
            />
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 18,
                color: "#666",
                marginLeft: 12,
              }}
            >
              Terminal
            </span>
          </div>

          {/* Terminal content */}
          <div
            style={{
              padding: "32px 32px 40px",
              minHeight: 200,
            }}
          >
            {/* Command line */}
            <div style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 32,
                  color: THEME.muted,
                }}
              >
                ${" "}
              </span>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 32,
                  color: THEME.accent,
                }}
              >
                {typedText}
              </span>
              {showCursor && (
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 32,
                    color: THEME.accent,
                    marginLeft: 2,
                  }}
                >
                  _
                </span>
              )}
            </div>

            {/* Success line */}
            {showSuccess && (
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity: successOpacity,
                  transform: `scale(${successScale})`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 30,
                    color: THEME.success,
                  }}
                >
                  ✓ installed successfully
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtitle */}
      <Subtitle text="이 명령어 하나면 설치 끝" delay={80} />
    </AbsoluteFill>
  );
};

// ── Main Composition ────────────────────────────────────────────

export const ClaudeCodeInfoGraphic: React.FC = () => {
  const [handle] = useState(() => delayRender());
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

      {/* Scene 2: Metaphor Card */}
      <Sequence from={SCENE2_START} durationInFrames={SCENE2_DURATION}>
        <Scene2MetaphorCard />
      </Sequence>

      {/* Scene 3: Terminal */}
      <Sequence from={SCENE3_START} durationInFrames={SCENE3_DURATION}>
        <Scene3Terminal />
      </Sequence>
    </AbsoluteFill>
  );
};
