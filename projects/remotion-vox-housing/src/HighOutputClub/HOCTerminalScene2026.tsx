import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

const CMD_TEXT = "$ join --hackathon 2026";

const TERMINAL_LINES: { text: string; type: "cmd" | "logo" | "divider" | "success" | "info" | "blank"; delay: number }[] = [
  { text: "⚡ HIGH OUTPUT CLUB", type: "logo", delay: 42 },
  { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", type: "divider", delay: 52 },
  { text: "참여자: 70+명  ██████████  LOADED", type: "success", delay: 65 },
  { text: "슬로건: 결국 해내는 사람들", type: "info", delay: 80 },
  { text: "날짜: 2026.02.21 FRI", type: "info", delay: 93 },
  { text: "상태: ✓ 접속 완료", type: "success", delay: 107 },
];

const LINE_COLORS = {
  cmd:     "#e2e8f0",
  logo:    "#FFE234",
  divider: "rgba(255,255,255,0.25)",
  success: "#4AC97E",
  info:    "rgba(255,255,255,0.70)",
  blank:   "transparent",
};

export const HOCTerminalScene2026: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 터미널 창 슬라이드인 (0~30f)
  const slideIn = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const perspectiveY = (1 - slideIn) * 260;
  const rotateX = (1 - slideIn) * 18;

  // 타이핑 (30~74f = 44frames = 22chars × 2f)
  const typingFrame = Math.max(0, frame - 30);
  const charCount = Math.floor(typingFrame / 2);
  const displayCmd = CMD_TEXT.slice(0, Math.min(charCount, CMD_TEXT.length));
  const typingDone = charCount >= CMD_TEXT.length;

  // 커서 깜빡임
  const cursorVisible = Math.floor(frame / 14) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* 배경 그리드 */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.06 }}>
        <defs>
          <pattern id="grid-term" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-term)" />
      </svg>

      {/* 터미널 윈도우 */}
      <div
        style={{
          width: 820,
          background: "#0D0D0D",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)",
          transform: `perspective(900px) rotateX(${rotateX}deg) translateY(${perspectiveY}px)`,
          opacity: Math.max(0, slideIn),
        }}
      >
        {/* Mac 크롬 헤더 */}
        <div
          style={{
            height: 44,
            background: "#1A1A1A",
            display: "flex",
            alignItems: "center",
            paddingLeft: 16,
            gap: 8,
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#FF5F57" }} />
          <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#FFBD2E" }} />
          <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#28CA41" }} />
          <span
            style={{
              marginLeft: "auto",
              marginRight: 20,
              fontSize: 13,
              color: "rgba(255,255,255,0.35)",
              fontFamily: "SF Mono, Menlo, monospace",
              letterSpacing: "0.05em",
            }}
          >
            high-output-club — bash
          </span>
        </div>

        {/* 터미널 본문 */}
        <div
          style={{
            padding: "20px 24px 28px",
            fontFamily: "SF Mono, Menlo, Consolas, monospace",
            fontSize: 22,
            lineHeight: 1.7,
            minHeight: 320,
          }}
        >
          {/* 입력 줄 */}
          <div style={{ color: LINE_COLORS.cmd }}>
            {displayCmd}
            {!typingDone && cursorVisible && (
              <span
                style={{
                  display: "inline-block",
                  width: 12,
                  height: "1.1em",
                  background: "#FFE234",
                  verticalAlign: "middle",
                  marginLeft: 2,
                }}
              />
            )}
          </div>

          {/* 출력 줄들 */}
          {TERMINAL_LINES.map((line, i) => {
            const appear = interpolate(frame, [line.delay, line.delay + 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            if (appear <= 0) return null;

            return (
              <div
                key={i}
                style={{
                  color: LINE_COLORS[line.type],
                  opacity: appear,
                  transform: `translateX(${(1 - appear) * 12}px)`,
                  fontWeight: line.type === "logo" ? 700 : 400,
                  fontSize: line.type === "logo" ? 26 : 22,
                  marginTop: line.type === "logo" ? 8 : 0,
                  letterSpacing: line.type === "logo" ? "0.12em" : "0.01em",
                }}
              >
                {line.text}
              </div>
            );
          })}
        </div>
      </div>

      {/* 하단 레이블 */}
      {(() => {
        const labelAppear = interpolate(frame, [110, 130], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            style={{
              position: "absolute",
              bottom: 48,
              opacity: labelAppear,
              fontSize: 20,
              color: "rgba(255,255,255,0.35)",
              fontFamily: "SF Mono, Menlo, monospace",
              letterSpacing: "0.1em",
            }}
          >
            highoutput.club · 2026
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};
